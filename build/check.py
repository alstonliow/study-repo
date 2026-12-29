#!/usr/bin/env python3
"""Repository checks (meta/SPEC.md §11), on the model from build/model.py.

Errors make the script exit non-zero. Warnings are printed but do not fail.
Problems without a solution are counted per field; `--unsolved [ID]` lists them.
Read-only: never modifies files and never runs git write commands.
"""

from __future__ import annotations

import argparse
import contextlib
import dataclasses
import ast
import io
import re
import subprocess
import sys
from pathlib import Path
from typing import Callable

from kinds import ID_PREFIXES, LAYOUT_CLASSES, NO_ID_CLASSES
import readme_stats
import resources
from model import MATH, META, REF, ROOT, load, structure_problems

REQUIRED_YAML = ["title", "sources", "requires", "status"]
ALLOWED = {"status": {"draft", "done"}}
PY_FENCE = re.compile(r"^```\{?\.?python([^\n]*)\n(.*?)^```", re.M | re.S)
LEVELS = {"easy", "medium", "hard"}  # optional `level` on problem and example blocks
FORBIDDEN_SUFFIXES = {".pdf", ".aux", ".log", ".toc", ".out", ".fls",
                      ".fdb_latexmk", ".synctex.gz"}

errors: list[str] = []
warnings: list[str] = []
unsolved: list[tuple[str, bool, str]] = []   # (note id, is an empty stub, message)

# Rule registry: (id, description, function), run in this order. A new check is
# a function decorated with @rule; `check.py --list` shows them all.
RULES: list[tuple[str, str, Callable[[], None]]] = []


def rule(rid: str, desc: str):
    def register(fn: Callable[[], None]) -> Callable[[], None]:
        RULES.append((rid, desc, fn))
        return fn
    return register
REPO = load()


def rel(p: Path) -> str:
    return str(p.relative_to(ROOT))


@rule("notes", "ids, YAML, blocks, problems and solutions, references")
def check_notes() -> None:
    ids = {n.id for n in REPO.all_notes}
    sec_labels = {n.sec_label for n in REPO.all_notes}

    block_ids: dict[str, str] = {}
    problems: dict[str, Path] = {}
    problem_note: dict[str, str] = {}
    solutions: dict[str, Path] = {}
    empty_solutions: set[str] = set()   # stubs holding only a TODO comment
    refs: list[tuple[Path, str]] = []
    requires: list[tuple[Path, str]] = []
    missing_ids: list[str] = []
    withheld: set[str] = set()          # problems whose source forbids published solutions (SPEC §6.2 item 6)

    for branch, rv in REPO.reviews.items():
        if branch not in REPO.branch_order:
            errors.append(f"{rv.id}: review folder is not directly under a branch in meta/taxonomy.yml")
        extra = sorted(set(rv.files) - {"exercise.md", "solution.md"})
        if extra:
            errors.append(f"{rv.id}: a review folder holds only exercise.md and solution.md (found {', '.join(extra)})")

    for note in REPO.all_notes + list(REPO.reviews.values()) + list(REPO.banks.values()):
        nid = note.id
        is_review = note in REPO.reviews.values() or note.bank
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*(?:/[a-z0-9]+(?:-[a-z0-9]+)*)*", nid):
            errors.append(f"{nid}: folder names must be lowercase words joined by hyphens")
        if is_review:
            pass
        elif not note.has_note:
            errors.append(f"{nid}: missing note.md")
        else:
            path = note.files["note.md"].path
            if note.front_error:
                errors.append(f"{rel(path)}: {note.front_error}")
            else:
                fm = note.front
                for key in REQUIRED_YAML:
                    if key not in fm:
                        errors.append(f"{rel(path)}: missing YAML field '{key}'")
                for key, allowed in ALLOWED.items():
                    if key in fm and fm[key] not in allowed:
                        errors.append(f"{rel(path)}: {key}={fm[key]!r} not in {sorted(a for a in allowed if a)}")
                for r in fm.get("requires") or []:
                    requires.append((path, r))

        for f in note.files.values():
            md = f.path
            for d in f.divs:
                classes, kv, bid = d.classes, d.attrs, d.id
                where = f"{rel(md)}:{d.line}"
                if bid:
                    if bid in block_ids:
                        errors.append(f"{where}: duplicate id '{bid}' (also {block_ids[bid]})")
                    else:
                        block_ids[bid] = where
                    if bid.split("-", 1)[0] not in ID_PREFIXES:
                        warnings.append(f"{where}: id '{bid}' has an unknown prefix")
                elif (f.name != "solution.md" and d.depth == 0 and classes
                      and not NO_ID_CLASSES & set(classes) and classes[0] not in LAYOUT_CLASSES):
                    missing_ids.append(where)
                if "problem" in classes:
                    if md.name != ("bank.md" if note.bank else "exercise.md"):
                        errors.append(f"{where}: problem block outside exercise.md")
                    if not bid:
                        errors.append(f"{where}: problem without id")
                    else:
                        problems[bid] = md
                        problem_note[bid] = nid
                    if not kv.get("origin"):
                        errors.append(f"{where}: problem missing origin")
                    elif "coding" in classes:          # SPEC §6.4 item 3: never external
                        if kv["origin"] not in {"self", "adapted"}:
                            errors.append(f"{where}: a coding exercise has origin self or adapted")
                        elif kv["origin"] == "adapted" and not kv.get("source"):
                            errors.append(f"{where}: origin=adapted needs the source of the handout")
                    elif kv["origin"] not in {"self", "external"}:
                        errors.append(f"{where}: origin must be self or external")
                    if "solution" in kv and kv["solution"] != "withheld":
                        errors.append(f"{where}: solution=\"{kv['solution']}\" is not allowed (only withheld)")
                    elif kv.get("solution") == "withheld" and bid:
                        withheld.add(bid)
                    if "source" not in kv:
                        errors.append(f"{where}: problem missing source")
                    elif not kv["source"] and kv.get("origin") != "self":   # an own problem has none
                        warnings.append(f"{where}: problem has empty source (TODO)")
                if "example" in classes and d.depth == 0 and (md.name == "code.md" or "origin" in kv):
                    origin = kv.get("origin")       # SPEC §5.9
                    if origin not in {"self", "external", "adapted"}:
                        errors.append(f"{where}: code example needs origin=\"self|external|adapted\"")
                    elif origin != "self" and not kv.get("source"):
                        errors.append(f"{where}: origin={origin} needs a source key")
                elif md.name == "code.md" and d.depth == 0 and classes:
                    errors.append(f"{where}: code.md holds only example blocks")
                if "difficulty" in kv:
                    errors.append(f"{where}: use level=\"easy|medium|hard\" instead of difficulty")
                if kv.get("level"):
                    if not ({"problem", "example"} & set(classes)):
                        errors.append(f"{where}: level is only for problem and example blocks")
                    elif kv["level"] not in LEVELS:
                        errors.append(f"{where}: level must be easy, medium or hard")
                if "solution" in classes:
                    target = kv.get("for")
                    if not target:
                        errors.append(f"{where}: solution missing 'for'")
                    elif kv.get("status", "draft") != "draft":
                        errors.append(f"{where}: solution status must be draft (or omitted once reviewed)")
                    else:
                        solutions[target] = md
                        if not d.body.strip():
                            empty_solutions.add(target)
            for m in re.finditer(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", f.raw):
                line = f.raw[:m.start()].count("\n") + 1
                errors.append(f"{rel(md)}:{line}: invisible control character {m.group(0)!r} (corrupted text?)")
            if f.name == "code.md":   # Python is parsed, never run (SPEC §5.9)
                for m in PY_FENCE.finditer(f.raw):
                    try:
                        ast.parse(m.group(2))
                    except SyntaxError as exc:
                        line = f.raw[:m.start(2)].count("\n") + (exc.lineno or 1)
                        errors.append(f"{rel(md)}:{line}: Python syntax error ({exc.msg})")
            if f.name in ("exercise.md", "bank.md", "solution.md"):
                # fenced code (a Python comment is not a heading) is blanked, line numbers kept
                text = CODE_FENCE.sub(lambda m: "\n" * m.group(0).count("\n"), f.masked)
                for m in re.finditer(r"^[ \t]*#{1,6} ", text, re.M):
                    line = text[:m.start()].count("\n") + 1
                    errors.append(f"{rel(md)}:{line}: no headings inside problems or solutions; use **bold** text")
            for m in REF.finditer(f.text):
                refs.append((md, m.group(1)))
            for m in MATH.finditer(f.masked):
                for r in REF.finditer(m.group(0)):
                    line = f.masked[:m.start()].count("\n") + 1
                    errors.append(f"{rel(md)}:{line}: @{r.group(1)} inside maths cannot be a link; move it out of the formula")

    for path, r in requires:
        if r in REPO.alias_of:
            errors.append(f"{rel(path)}: requires '{r}', an old id; use the current id '{REPO.alias_of[r]}' (SPEC §17.3)")
        elif r not in ids:
            errors.append(f"{rel(path)}: requires unknown id '{r}'")

    old_labels = {"sec-" + a.replace("/", "-"): cur for a, cur in REPO.alias_of.items()}
    legacy = 0
    for md, r in refs:
        if r.startswith("sec-legacy-"):
            legacy += 1
        elif r.startswith("sec-"):
            if r in old_labels:
                errors.append(f"{rel(md)}: @{r} points to an old id; use @sec-{old_labels[r].replace('/', '-')} (SPEC §17.3)")
            elif r not in sec_labels:
                errors.append(f"{rel(md)}: broken reference @{r}")
        elif r.split("-", 1)[0] in ("rmk", "clm", "rem"):
            errors.append(f"{rel(md)}: @{r}: remarks and claims are not cross-referenced (SPEC §5.1)")
        elif r not in block_ids and not (r.startswith(("res-", "prj-")) and r in REPO.entities):
            errors.append(f"{rel(md)}: broken reference @{r}")
    if legacy:
        warnings.append(f"{legacy} reference(s) to not-yet-migrated sections (@sec-legacy-*)")
    if missing_ids:
        warnings.append(f"{len(missing_ids)} block(s) without an id (SPEC §5.1), e.g. {missing_ids[0]}")

    for pid, md in problems.items():
        if pid in withheld:
            if pid in solutions:
                errors.append(f"{rel(solutions[pid])}: '{pid}' is solution=\"withheld\" and must have no solution")
        elif pid not in solutions:
            unsolved.append((problem_note[pid], False, f"{rel(md)}: problem '{pid}' has no solution"))
        elif pid in empty_solutions:
            unsolved.append((problem_note[pid], True, f"{rel(md)}: problem '{pid}' has an empty solution (TODO)"))
    # one line per field: a warning per problem would bury the other warnings
    for field in sorted({nid.split("/")[0] for nid, _, _ in unsolved}):
        stubs = [empty for nid, empty, _ in unsolved if nid.split("/")[0] == field]
        warnings.append(f"{field}: {len(stubs)} problem(s) without a solution"
                        + (f", {sum(stubs)} of them empty stubs" if any(stubs) else "")
                        + f" (list: python3 build/check.py --unsolved {field})")
    for pid, md in solutions.items():
        if pid not in problems:
            errors.append(f"{rel(md)}: solution for unknown problem '{pid}'")
        elif problems[pid].parent != md.parent:
            errors.append(f"{rel(md)}: solution '{pid}' not in the same folder as its problem")

    print(f"notes: {len(ids)} knowledge points, {len(block_ids)} labelled blocks, "
          f"{len(problems)} problems, {len(solutions) - len(empty_solutions)} solutions "
          f"({len(empty_solutions)} empty)")


@rule("structure", "comments, code fences, ::: blocks and maths are closed")
def check_structure() -> None:
    """Pandoc does not complain about an open fence or `$x $`: it swallows or prints the rest."""
    for f in (f for n in REPO.all_notes for f in n.files.values()):
        errors.extend(f"{rel(f.path)}:{line}: {msg}" for line, msg in structure_problems(f.raw))


@rule("coding", "coding exercises: form, packages; solutions pass the tests, starters fail them")
def check_coding() -> None:
    """Coding exercises (SPEC §6.4 item 8, §11 item 12): parse starter, tests and
    solution; run solution + tests (must pass) and starter + tests (must fail),
    each in a fresh CPython process with a time limit."""
    from concurrent.futures import ThreadPoolExecutor
    import coding
    jobs = []          # (where, pid, what, code, tests)
    count = 0
    for note in REPO.all_notes + list(REPO.reviews.values()):
        if not note.coding:
            continue
        ex = note.files["exercise.md"]
        line = {d.id: d.line for d in ex.divs if d.id}
        for pid, c in note.coding.items():
            count += 1
            where = f"{rel(ex.path)}:{line.get(pid, 0)}"
            for msg in c.problems:
                errors.append(f"{where}: coding exercise {msg}")
            for pkg in c.packages:
                if pkg not in coding.ALLOWED_PACKAGES:
                    errors.append(f"{where}: package '{pkg}' is not allowed (allowed: {', '.join(sorted(coding.ALLOWED_PACKAGES))})")
            sols = note.solution_code.get(pid)
            withheld = next(p for p in note.problems if p.id == pid).attrs.get("solution") == "withheld"
            if sols is not None and len(sols) != 1 and not withheld:
                errors.append(f"{rel(note.files['solution.md'].path)}: solution for '{pid}' needs exactly one "
                              f"{{.{c.lang}}} fence (found {len(sols)})")
            parts = [("starter", c.starter), ("tests", c.tests)] + ([("solution", sols[0])] if sols and len(sols) == 1 else [])
            ok = True
            for what, code in parts:
                if c.lang == "bash":         # SPEC §6.4 item 11: no network, privileges or outside paths
                    bad = coding.bash_disallowed(code)
                    if bad:
                        errors.append(f"{where}: {what} of '{pid}' uses {', '.join(sorted(bad))} "
                                      "(not allowed in a Bash exercise)")
                        ok = False
                    continue
                if c.lang == "c":            # SPEC §6.4 item 10: headers from a fixed list
                    bad = coding.c_disallowed(code)
                    if bad:
                        errors.append(f"{where}: {what} of '{pid}' includes {', '.join(sorted(bad))} "
                                      "(only the C standard library and the allowed POSIX headers)")
                        ok = False
                    continue
                try:
                    bad = coding.disallowed(code, c.packages)
                except SyntaxError as exc:
                    errors.append(f"{where}: {what} of '{pid}': Python syntax error ({exc.msg}, line {exc.lineno})")
                    ok = False
                    continue
                if bad:
                    errors.append(f"{where}: {what} of '{pid}' imports {', '.join(sorted(bad))} "
                                  "(only the standard library and declared, allowed packages)")
                    ok = False
            if c.lang == "bash" and not coding.bash_tests(c.tests):
                errors.append(f"{where}: the tests of '{pid}' define no test_* function (test_name() {{ ...; }})")
                ok = False
            if c.lang == "c" and not coding.c_tests(c.tests):
                errors.append(f"{where}: the tests of '{pid}' define no test_* function (void test_name(void))")
                ok = False
            if c.problems or not ok:
                continue
            if c.lang == "bash" and not coding.bash():
                errors.append(f"{where}: '{pid}' is a Bash exercise, but no bash was found")
                continue
            if c.lang == "c" and not coding.c_compiler():
                errors.append(f"{where}: '{pid}' is a C exercise, but no C compiler (cc, gcc, clang) was found")
                continue
            jobs.append((where, pid, "starter", c.starter, c.tests, c.lang))
            if sols and len(sols) == 1:
                jobs.append((where, pid, "solution", sols[0], c.tests, c.lang))
    # cache of finished runs, keyed by code, tests, language and coding.py itself; runs that
    # hit an error (time limit, crash) are never cached. STUDY_NO_CACHE=1 runs everything.
    import hashlib, json, os
    from model import ROOT
    cpath = ROOT / ".cache" / "coding.json"
    salt = hashlib.sha256(Path(coding.__file__).read_bytes()).hexdigest()
    cache = {} if os.environ.get("STUDY_NO_CACHE") == "1" or not cpath.exists() else json.loads(cpath.read_text())
    keys = [hashlib.sha256("\0".join([salt, j[5], j[3], j[4]]).encode()).hexdigest() for j in jobs]

    def one(k, j):
        if k in cache:
            return coding.Result(**cache[k])
        return coding.run(j[3], j[4], lang=j[5])
    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(lambda kj: one(*kj), zip(keys, jobs)))
    fresh = {k: dataclasses.asdict(r) for k, r in zip(keys, results) if not r.error}
    cpath.parent.mkdir(exist_ok=True)
    cpath.write_text(json.dumps(fresh))
    ran = 0
    for (where, pid, what, *_), r in zip(jobs, results):
        if what == "solution":
            ran += 1
            if not r.passed:
                errors.append(f"{where}: solution of '{pid}' does not pass its tests: {r.summary()}")
        elif r.passed:
            errors.append(f"{where}: the starter of '{pid}' passes its tests, so the tests test nothing")
        elif r.error:
            errors.append(f"{where}: starter of '{pid}' + tests: {r.error}")
    if count:
        print(f"coding: {count} exercises, {ran} solutions run against their tests")


@rule("resources", "resource files: ids, nodes, editions, locators")
def check_resources() -> None:
    """Resource files (SPEC §17.12): valid ids, unique node ids and locators,
    editions listed, no id shared with another entity."""
    others = {n.id for n in REPO.all_notes} | set(REPO.owner)
    seen: dict[str, str] = {}
    for r in REPO.resources.values():
        where = rel(r.path)
        for msg in r.problems:
            errors.append(f"{where}: {msg}")
        for eid in [r.id] + list(r.nodes):
            if eid in others:
                errors.append(f"{where}: '{eid}' is also the id of a note or block")
            elif eid in seen and seen[eid] != where:
                errors.append(f"{where}: '{eid}' is also an id in {seen[eid]}")
            seen[eid] = where
    used = {resources.frame_name(n.id, sec) for r in REPO.resources.values() if r.visibility == "public"
            for n in r.nodes.values() if isinstance(n.extra.get("frames"), dict) for sec in n.extra["frames"].values()}
    there = {f.name for f in (ROOT / "resources" / "frames").glob("*.jpg")}
    errors.extend(f"resources/frames/{f} is missing (python3 build/videos.py frames)" for f in sorted(used - there))
    errors.extend(f"resources/frames/{f} belongs to no `frames` entry" for f in sorted(there - used))
    nodes = sum(len(r.nodes) for r in REPO.resources.values())
    print(f"resources: {len(REPO.resources)} ({nodes} nodes)")


@rule("projects", "project files: schema, course, assignment, block ids, references")
def check_projects() -> None:
    """Project files (SPEC §17.13): the schema, a known course, an assignment that
    is a resource node, ids unique across the repository, @-references that
    resolve. `applies` targets are checked with the other relationships."""
    others = {n.id for n in REPO.all_notes} | set(REPO.owner) | {e for e in REPO.entities
                                                                 if not e.startswith("prj-")}
    courses = {c.id for c in REPO.courses}
    seen: dict[str, str] = {}
    for p in REPO.projects.values():
        where = rel(p.path)
        for msg in p.problems:
            errors.append(f"{where}: {msg}")
        if p.id in others:
            errors.append(f"{where}: '{p.id}' is also the id of another entity")
        if p.course and p.course not in courses:
            errors.append(f"{where}: course '{p.course}' is not a course in meta/courses/")
        if p.assignment:
            e = REPO.entities.get(p.assignment)
            if e is None:
                errors.append(f"{where}: assignment unknown id '{p.assignment}'")
            elif e.type != "resource-node":
                errors.append(f"{where}: assignment '{p.assignment}' must be a resource node, not a {e.type}")
            elif e.visibility != "public" and p.visibility == "public":
                errors.append(f"{where}: public project points to private '{p.assignment}' (SPEC §17.9.3)")
        for bid in REPO.project_blocks.get(p.id, []):
            if bid in others or bid in REPO.entities:
                errors.append(f"{where}: duplicate id '{bid}' (also a note, block or entity)")
            elif bid in seen:
                errors.append(f"{where}: duplicate id '{bid}' (also {seen[bid]})")
            seen[bid] = where
        text = MATH.sub("", re.sub(r"<!--.*?-->", "", p.body, flags=re.S))
        for m in REF.finditer(text):
            r = m.group(1)
            ok = (r in REPO.entities or r in seen) if not r.startswith("sec-") else \
                r[4:] in {n.id.replace("/", "-") for n in REPO.notes.values()}
            if not ok:
                errors.append(f"{where}: broken reference @{r}")
    print(f"projects: {len(REPO.projects)}")


@rule("papers", "paper notes: schema, about, sections, block ids, references; introduces and builds-on")
def check_papers() -> None:
    """Paper notes (SPEC §17.16): the schema and sections, an `about` that is a
    paper resource, one paper note per resource, no knowledge blocks, problems
    or solutions, ids unique across the repository, @-references that resolve.
    Also the paper relationships of resource files (SPEC §17.16.5): only from
    papers, and builds-on never pointing to a later year. Targets, privacy and
    cycles are checked with the other relationships."""
    from model import divs_in
    others = {n.id for n in REPO.all_notes} | set(REPO.owner) | {e for e in REPO.entities
                                                                 if not e.startswith("pap-")}
    import papers as papers_mod
    import reader
    from model import META
    hosts = reader.hosts(META)
    seen: dict[str, str] = {}
    about_of: dict[str, str] = {}
    for p in REPO.papers.values():
        where = rel(p.path)
        for msg in p.problems:
            errors.append(f"{where}: {msg}")
        if p.id in others:
            errors.append(f"{where}: '{p.id}' is also the id of another entity")
        if p.about:
            res = REPO.resources.get(p.about)
            if res is None:
                errors.append(f"{where}: about unknown resource '{p.about}'")
            elif res.kind != "paper":
                errors.append(f"{where}: about '{p.about}' must be a resource of kind paper, not '{res.kind}'")
            elif res.visibility != "public" and p.visibility == "public":
                errors.append(f"{where}: public paper note is about private '{p.about}' (SPEC §17.9.3)")
            if p.about in about_of:
                errors.append(f"{where}: '{p.about}' already has a paper note ({about_of[p.about]})")
            about_of.setdefault(p.about, where)
        if p.status == "draft":
            warnings.append(f"{where}: paper note is still draft")
        res = REPO.resources.get(p.about)
        last = -1
        for nid, _ in papers_mod.guide(p.body):           # Reading guide (SPEC §17.16.11 item 3)
            if res is None or nid not in res.nodes:
                errors.append(f"{where}: Reading guide: '@{nid}' is not a node of {p.about}")
                continue
            k = list(res.nodes).index(nid)
            if k < last:
                errors.append(f"{where}: Reading guide: '@{nid}' is out of node order")
            last = max(last, k)
        for d in divs_in(p.body, str(p.path)):
            prefix = d.id.split("-", 1)[0] if d.id else ""
            if d.has("problem") or d.has("solution") or prefix == "prob":
                errors.append(f"{where}: no problems or solutions in a paper note (SPEC §17.16.4)")
            elif d.id and prefix not in ("fig", "rmk"):
                errors.append(f"{where}: '{d.id}': only figures and remarks in a paper note; "
                              "knowledge goes in a note (SPEC §17.16.2)")
        for bid in REPO.paper_blocks.get(p.id, []):
            if bid in others or bid in REPO.entities:
                errors.append(f"{where}: duplicate id '{bid}' (also a note, block or entity)")
            elif bid in seen:
                errors.append(f"{where}: duplicate id '{bid}' (also {seen[bid]})")
            seen[bid] = where
        text = MATH.sub("", re.sub(r"<!--.*?-->", "", p.body, flags=re.S))
        for m in REF.finditer(text):
            r = m.group(1)
            ok = (r in REPO.entities or r in seen) if not r.startswith("sec-") else \
                r[4:] in {n.id.replace("/", "-") for n in REPO.notes.values()}
            if not ok:
                errors.append(f"{where}: broken reference @{r}")
    for res in REPO.resources.values():
        where = rel(res.path)
        for rtype in ("introduces", "builds-on"):
            targets = res.meta.get(rtype)
            if not targets:
                continue
            if res.kind != "paper":
                errors.append(f"{where}: {rtype} is only on resources of kind paper, not '{res.kind}'")
                continue
            if rtype != "builds-on":
                continue
            for t in targets if isinstance(targets, list) else [targets]:
                other = REPO.resources.get(str(t))
                if other is None:
                    continue                      # reported with the other relationships
                if other.kind != "paper":
                    errors.append(f"{where}: builds-on '{t}' must be a resource of kind paper, not '{other.kind}'")
                elif str(other.meta.get("year", "")) > str(res.meta.get("year", "")) and res.meta.get("year"):
                    warnings.append(f"{where}: builds-on '{t}' ({other.meta.get('year')}) is later than "
                                    f"{res.id} ({res.meta.get('year')})")
        for level, msg in reader.problems(res, hosts):     # paper reader (SPEC §17.16.11)
            (errors if level == "error" else warnings).append(f"{where}: {msg}")
        for n in res.nodes.values():
            for rtype in ("introduces", "builds-on"):
                if rtype in n.extra:
                    errors.append(f"{where}: {n.id}: {rtype} goes on the resource, not on a node (SPEC §17.16.5)")
    print(f"papers: {len(REPO.papers)}, {sum(1 for r in REPO.resources.values() if reader.has_reader(r))} with a reader")


@rule("sources", "source keys resolve to a resource node (legacy keys)")
def check_sources() -> None:
    """Every source key resolves to an explicit resource, edition and node (SPEC §17.12.6)."""
    keys = [(n.files["note.md"].path, str(k)) for n in REPO.notes.values() for k in n.front.get("sources") or []]
    keys += [(n.files["exercise.md"].path, p.attrs.get("source", ""))
             for n in list(REPO.notes.values()) + list(REPO.reviews.values()) for p in n.problems]
    keys += [(b.files["bank.md"].path, p.attrs.get("source", ""))
             for b in REPO.banks.values() if "bank.md" in b.files for p in b.problems]
    keys += [(n.files[name].path, d.attrs.get("source", "")) for n in REPO.notes.values()
             for name in ("note.md", "example.md", "code.md") if name in n.files
             for d in n.files[name].divs if "example" in d.classes]
    for path, key in keys:
        if key:
            msg = REPO.sources.problems(key)
            if msg:
                errors.append(f"{rel(path)}: {msg}")


@rule("requires", "prerequisites: no cycles, nothing implied or later")
def check_requires() -> None:
    """requires = direct prerequisites only: no cycles, nothing implied, nothing later."""
    for level, msg in REPO.requires_problems():
        (errors if level == "error" else warnings).append(msg)


@rule("aliases", "old ids of moved notes are unique")
def check_aliases() -> None:
    """Old ids kept after a move (SPEC §2.6) must not be reused or repeated."""
    seen: dict[str, str] = {}
    for n in REPO.notes.values():
        for a in n.aliases:
            if a in REPO.notes:
                errors.append(f"{n.id}: alias '{a}' is the id of an existing note")
            elif a in seen:
                errors.append(f"{n.id}: alias '{a}' is also an alias of {seen[a]}")
            seen[a] = n.id


@rule("relations", "typed relationships: known types and ids, allowed ends, no cycles")
def check_relations() -> None:
    """Relationships (SPEC §17.5): types from meta/relations.yml, current ids,
    ends the type allows, no cycles in acyclic types, no duplicates."""
    import relations
    g = relations.Graph(REPO)
    for level, msg in g.check():
        (errors if level == "error" else warnings).append(msg)
    typed = sum(1 for r in g.relations if r.type != "requires")
    print(f"relationships: {typed} typed, {len(g.references)} references between pages")


@rule("private", "privacy boundary: no public file points into the private store")
def check_private() -> None:
    """The privacy boundary (SPEC §17.9.3, §17.14). Only a private build
    (STUDY_PRIVATE=1, make check-private) reads private/, so only then can a
    public file pointing at a private id be named."""
    if REPO.private_missing:
        warnings.append("STUDY_PRIVATE=1 but private/ is missing: checked the public part only")
    if not REPO.private:
        return
    import relations
    errors.extend(REPO.clashes)
    ents = REPO.entities
    private_notes = [n for n in REPO.notes.values() if n.visibility == "private"]
    # placement: private notes only in private branches, public notes never in one
    for n in REPO.notes.values():
        in_private = n.branch in REPO.private_branches
        if n.visibility == "private" and not in_private:
            errors.append(f"{n.dir}: a private note must be in a branch of private/meta/taxonomy.yml")
        elif n.visibility == "public" and in_private:
            errors.append(f"{n.dir}: a public note is in the private branch '{n.branch}'")
    for b in sorted(REPO.private_branches & REPO.public_branches):
        errors.append(f"private/meta/taxonomy.yml: branch '{b}' is also a public branch")
    # source keys of public notes and problems never name a private resource
    for n in [n for n in list(REPO.notes.values()) + list(REPO.reviews.values()) if n.visibility == "public"]:
        keys = [str(k) for k in n.front.get("sources") or []] + [p.attrs.get("source", "") for p in n.problems]
        for k in keys:
            res = (REPO.sources.node_of.get(k) or REPO.sources.find(k)) if k else None
            if res is not None and res.visibility != "public":
                errors.append(f"{n.dir}: public source key '{k}' belongs to private '{res.id}' (SPEC §17.9.3)")
    # references and prerequisites from public notes
    for ref in relations.Graph(REPO).references:
        if ents[ref.holder].visibility == "public" and ents[ref.target].visibility != "public":
            errors.append(f"{ref.where}: public page references private '{ref.target}' (SPEC §17.9.3)")
    for n in REPO.notes.values():
        if n.visibility == "public":
            for r in REPO.requires(n.id):
                if ents[r].visibility != "public":
                    errors.append(f"{n.dir}/note.md: public note requires private '{r}' (SPEC §17.9.3)")
    # public courses never cover or exclude private ids
    for c in REPO.courses:
        if c.visibility != "public":
            continue
        for x in [x for p in c.points for x in p.covers] + [p.paper for p in c.points if p.paper] + c.exclude:
            e = ents.get(REPO.owner.get(x, x)) or ents.get(x)
            if e is not None and e.visibility != "public":
                errors.append(f"{rel(c.path)}: public course points to private '{x}' (SPEC §17.9.3)")
    print(f"private store: {len(private_notes)} notes, "
          f"{sum(1 for c in REPO.courses if c.visibility == 'private')} courses, "
          f"{sum(1 for r in REPO.resources.values() if r.visibility == 'private')} resources")


@rule("bank", "question bank and problem types (private build only)")
def check_bank() -> None:
    """The question bank and problem types (SPEC §17.15.10–11). Problems,
    solutions and references in bank folders are checked with the notes;
    `practises` targets with the other relationships."""
    if not REPO.private:
        return
    nodes = {nid for r in REPO.resources.values() for nid in r.nodes}
    others = set(REPO.entities) - set(REPO.problem_types)
    for t in REPO.problem_types.values():
        errors.extend(f"private/meta/problem-types.yml: {m}" for m in t.problems)
        if t.id in others:
            errors.append(f"private/meta/problem-types.yml: '{t.id}' is also the id of another entity")
        if t.note and t.note not in REPO.notes:
            errors.append(f"private/meta/problem-types.yml: {t.id}: unknown note '{t.note}'")
    for b in REPO.banks.values():
        slug = b.id.split("/", 1)[1]
        if "res-" + slug not in nodes:
            errors.append(f"{b.dir}: a bank folder is named after a resource node; 'res-{slug}' is none")
        if "bank.md" not in b.files:
            errors.append(f"{b.dir}: missing bank.md")
        extra = sorted({p.name for p in b.folder.iterdir()} - {"bank.md", "solution.md"})
        if extra:
            errors.append(f"{b.dir}: a bank folder holds only bank.md and solution.md (found {', '.join(extra)})")
        found = REPO.bank_node(b)
        for pr in b.problems:
            where = f"{b.dir}/bank.md: {pr.id}"
            res = REPO.sources.resolve(pr.attrs.get("source", "")) if pr.attrs.get("source") else None
            if found and res and res.node:                     # the source lies in the folder's node
                r, node = found
                n = r.nodes.get(res.node)
                while n is not None and n.id != node.id:
                    n = r.nodes.get(n.parent)
                if n is None:
                    errors.append(f"{where}: source '{pr.attrs['source']}' is not inside {node.id}")
            practises = str(pr.attrs.get("practises", "")).split()
            if not practises:
                errors.append(f"{where}: a bank problem needs practises=\"<note id> ...\"")
            ptype = pr.attrs.get("type", "")
            if ptype:
                pt = REPO.problem_types.get(ptype)
                if pt is None:
                    errors.append(f"{where}: unknown problem type '{ptype}'")
                elif pt.note and pt.note not in practises:
                    errors.append(f"{where}: type {ptype} belongs to {pt.note}, which is not in practises")
    for n in list(REPO.notes.values()) + list(REPO.reviews.values()):
        for pr in n.problems if n.visibility == "public" else []:
            if str(pr.attrs.get("type", "")).startswith("pt-"):
                errors.append(f"{n.dir}/exercise.md: {pr.id}: problem types are private (SPEC §17.15.11)")
    nprob = sum(len(b.problems) for b in REPO.banks.values())
    print(f"question bank: {len(REPO.banks)} folders, {nprob} problems, {len(REPO.problem_types)} problem types")


@rule("paths", "learning paths name existing notes and blocks")
def check_paths() -> None:
    """The quoted ids in the JSON of site/paths/*.qmd, and the path and stage files of meta/paths/."""
    fields = "|".join(sorted({n.id.split("/")[0] for n in REPO.notes.values()}))
    known = set(REPO.notes) | {d.id for n in REPO.all_notes for f in n.files.values() for d in f.divs if d.id}
    quoted = re.compile(rf'"((?:{fields})/[a-z0-9/-]+|(?:{"|".join(ID_PREFIXES)})-[A-Za-z0-9-]+)"')
    for path in sorted((ROOT / "site" / "paths").glob("*.qmd")):
        for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            errors.extend(f"{rel(path)}:{i}: unknown id {x}" for x in quoted.findall(line) if x not in known)
    for p in REPO.paths:                                    # meta/paths/ (SPEC §17.17.6)
        for level, file, msg in REPO.path_problems(p):
            (errors if level == "error" else warnings).append(f"{rel(file)}: {msg}")
    slugs = {p.slug for p in REPO.paths}
    errors.extend(f"{rel(d)}: no path file {d.name}.yml" for d in sorted((META / "paths").glob("*"))
                  if d.is_dir() and d.name not in slugs)


@rule("taxonomy", "every note listed in meta/taxonomy.yml")
def check_taxonomy() -> None:
    for msg in REPO.taxonomy_problems():
        errors.append(f"meta/taxonomy.yml: {msg}")


@rule("courses", "course files resolve; provenance without scope")
def check_courses() -> None:
    """Course files (SPEC §13): references resolve; provenance without scope is reported."""
    if not REPO.courses:
        warnings.append("no course files in meta/courses/")
    for c in REPO.courses:
        where = rel(c.path)
        for level, msg in c.problems:
            (errors if level == "error" else warnings).append(f"{where}: {msg}")
        if c.status not in ("draft", "confirmed"):
            errors.append(f"{where}: status must be draft or confirmed")
        if c.coursework_repo is not None:           # §13 item 7: optional {url: https://...}
            r = c.coursework_repo
            if not isinstance(r, dict) or set(r) != {"url"}:
                errors.append(f"{where}: coursework_repo must be a mapping with only 'url'")
            elif not str(r["url"] or "").startswith("https://"):
                errors.append(f"{where}: coursework_repo.url must be an https URL")
        if c.field_set is not None and not (isinstance(c.field_set, str) and c.field_set):
            errors.append(f"{where}: field must be a non-empty text")
        if not c.field and REPO.field_order():
            warnings.append(f"{where}: no field of knowledge (its covers reach no note in a field)")
        outside = [n.id for n in REPO.notes.values()
                   if c.source_prefix and any(str(k).startswith(c.source_prefix) for k in n.front.get("sources") or [])
                   and not REPO.in_scope(c, n.id)]
        scoped = sum(1 for n in REPO.notes if REPO.in_scope(c, n))
        print(f"course {c.id}: {len(c.points)} outline points, {scoped} notes in scope, "
              f"{len(c.exclude)} excluded blocks ({c.status})")
        for nid in outside:
            print(f"info: {nid}: drawn from {c.code} material but outside its scope")


CODE_FENCE = re.compile(r"^([ \t]*)(`{3,}|~{3,})[^\n]*\n.*?^\1\2[ \t]*$", re.S | re.M)
RAW_LATEX = re.compile(r"^[ \t]*```\{=latex\}\n(.*?)\n[ \t]*```", re.S | re.M)
HARD_CODED = re.compile(
    r"\b(?:defc|thmc|exc|notec|black|gray|red|blue|green)!\d+"      # colour mixes
    r"|\b(?:defc|thmc|exc|notec|gray|red|blue|green)\b"             # raw colour names
    r"|line width=[\d.]+|\b(?:very |ultra )?(?:thick|thin)\b"      # line widths
    r"|font=\\(?:tiny|scriptsize|footnotesize|small|normalsize|large|Large|LARGE|huge|Huge)"
    r"|minimum (?:size|width|height)=|inner sep=|fill opacity=|rounded corners=")


@rule("figures", "figures use the shared styles")
def check_figures() -> None:
    """Figures use the shared styles (meta/SPEC.md §5), not raw colours and sizes."""
    for f in (f for n in REPO.all_notes for f in n.files.values()):
        md, text = f.path, f.masked
        for m in RAW_LATEX.finditer(text):
            code = m.group(1)
            if "\\begin{algorithmic}" in code or "circuitikz" in code:
                continue
            found = sorted(set(HARD_CODED.findall(code)))
            if found:
                line = text[:m.start()].count("\n") + 1
                warnings.append(f"{rel(md)}:{line}: figure hard-codes {', '.join(found)}; use the shared styles")


# What the website's algorithm parser (pseudocode.js 2.4) rejects: the whole block then stays hidden.
INLINE_MATHS = re.compile(r"(?<!\\)\$.*?(?<!\\)\$")
NO_ALGORITHM = re.compile(r"\\q?quad\b|\\ |\\(?:END)?LOOP\b"
                          r"|\\(?:IF|ELSIF|FOR|FORALL|WHILE)\{.*\\COMMENT\{.*\}\s*\}")


@rule("algorithms", "algorithms use only what the website can show")
def check_algorithms() -> None:
    """Text-mode spacing, a LOOP and a comment inside a condition would hide the block (meta/SPEC.md §5)."""
    for f in (f for n in REPO.all_notes for f in n.files.values()):
        for m in RAW_LATEX.finditer(f.masked):
            if "\\begin{algorithmic}" not in m.group(1):
                continue
            first = f.masked[:m.start(1)].count("\n") + 1
            for k, line in enumerate(m.group(1).split("\n")):
                hit = NO_ALGORITHM.search(INLINE_MATHS.sub("$$", line))
                if hit:
                    errors.append(f"{rel(f.path)}:{first + k}: the website cannot show this algorithm: "
                                  f"{hit.group(0).strip()[:30]}")


@rule("widgets", "interactive widgets are attached to existing figures")
def check_widgets() -> None:
    """Every widget in site/_assets/widgets.html names a figure that exists (meta/SPEC.md §5)."""
    path = ROOT / "site" / "_assets" / "widgets.html"
    if not path.exists():
        return
    figs = {d.id for n in REPO.all_notes for f in n.files.values() for d in f.divs if d.id}
    for m in WIDGET_KEY.finditer(path.read_text(encoding="utf-8")):
        if m.group(1) not in figs:
            line = path.read_text(encoding="utf-8")[:m.start()].count("\n") + 1
            errors.append(f"{rel(path)}:{line}: widget for unknown figure {m.group(1)}")


@rule("animations", "animation blocks, their scenes and algorithms; coverage")
def check_animations() -> None:
    """Every `.animation` block has a scene and every scene a block, its algorithm
    resolves, no widget doubles it, anim/exempt.yml resolves (meta/SPEC.md §18.7
    item 2). Algorithms without an animation are counted, not errors."""
    import anim_data
    path = ROOT / "site" / "_assets" / "widgets.html"
    widgets = set(WIDGET_KEY.findall(path.read_text(encoding="utf-8"))) if path.exists() else set()
    errors.extend(anim_data.problems(REPO, widgets))
    warnings.extend(anim_data.stale(REPO))
    cov = anim_data.coverage(REPO)
    done, free, total = (sum(v[i] for v in cov.values()) for i in range(3))
    if total:
        print(f"animations: {done + free}/{total} algorithms" + (f" ({free} exempt)" if free else "")
              + " (per branch: python3 build/anim_data.py --coverage)")


@rule("tokens", "files generated from the design tokens are up to date")
def check_tokens() -> None:
    """The marked regions of the themes, styles.css, figures.tex and the animation
    theme match site/_assets/tokens.json (meta/SPEC.md §18.4)."""
    import tokens
    if not tokens.SRC.exists():          # a repository without tokens (the test fixture)
        return
    for path in tokens.stale():
        errors.append(f"{path}: out of date with site/_assets/tokens.json; run make tokens")
    errors.extend(f"site/_assets/tokens.json: {p}" for p in tokens.anim_contrast(tokens.load()))


HEX_LITERAL = re.compile(r"#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![\w-])")
RGB_LITERAL = re.compile(r"\brgba?\(\s*\d")
# a grey with transparency (shadows, hover washes) reads the same in both themes
NEUTRAL = re.compile(r"\brgba?\(\s*(\d+)[\s,]+\1[\s,]+\1\s*[,/][^)]*\)")


@rule("colours", "site assets take colours from the tokens, not hex or rgb literals")
def check_colours() -> None:
    """Every colour of the site comes from site/_assets/tokens.json (meta/SPEC.md §18.4).
    Outside the generated regions a hex or rgb() literal is an error, unless its line
    says `tokens:allow <reason>` (print styles, masks). Greys with transparency
    (rgb(127 127 127 / 15%), shadows) are allowed."""
    import tokens
    if not tokens.SRC.exists():
        return
    assets = ROOT / "site" / "_assets"
    for path in sorted([*assets.glob("*.html"), *assets.glob("*.css"), *assets.glob("*.scss")]):
        inside = False
        for n, line in enumerate(path.read_text(encoding="utf-8").split("\n"), 1):
            mark = line.strip()
            if re.fullmatch(r"/\* tokens:[\w-]+ \*/", mark):
                inside = True
                continue
            if re.fullmatch(r"/\* /tokens:[\w-]+ \*/", mark):
                inside = False
                continue
            if inside or "tokens:allow" in line:
                continue
            code = NEUTRAL.sub("", line)
            if HEX_LITERAL.search(code) or RGB_LITERAL.search(code):
                errors.append(f"{path.relative_to(ROOT)}:{n}: colour literal; add a token to site/_assets/tokens.json")


PRINT_ELSEWHERE = {"print.html", "export-builder.html"}   # the second: its own #export-output rules


@rule("print", "print rules of the site are in site/_assets/print.html only")
def check_print() -> None:
    """The site prints by one set of rules (meta/SPEC.md §15.1): no other asset has @media print,
    a print style sheet or a beforeprint handler, so they cannot contradict each other."""
    assets = ROOT / "site" / "_assets"
    for path in sorted([*assets.glob("*.html"), *assets.glob("*.css"), *assets.glob("*.scss")]):
        if path.name in PRINT_ELSEWHERE:
            continue
        for n, line in enumerate(path.read_text(encoding="utf-8").split("\n"), 1):
            if re.search(r"@media[^{]*\bprint\b|media=[\"']print[\"']|beforeprint", line):
                errors.append(f"{path.relative_to(ROOT)}:{n}: print rule; put it in site/_assets/print.html (SPEC §15.1)")


WIDGET_KEY = re.compile(r'^\s*"(fig-[\w-]+)":\s*\{', re.M)


@rule("readme", "README.md statistics are up to date")
def check_readme() -> None:
    if REPO.private:   # the block counts public notes only; make check covers it
        return
    if readme_stats.stale(REPO, ROOT / "README.md"):
        warnings.append("README.md: statistics are out of date; run make readme")


@rule("files", "nothing from raw/, no PDFs or build artefacts")
def check_forbidden_files() -> None:
    """Files that would be committed (tracked or untracked, not ignored)."""
    try:
        out = subprocess.run(
            ["git", "ls-files", "--cached", "--others", "--exclude-standard"],
            cwd=ROOT, capture_output=True, text=True, check=True,
        ).stdout.splitlines()
    except (OSError, subprocess.CalledProcessError) as exc:
        warnings.append(f"could not list files with git ({exc}); skipped forbidden-file check")
        return
    for f in out:
        p = Path(f)
        if p.parts and p.parts[0] in {"raw", "out", "_site"}:
            errors.append(f"{f}: must not be committed")
        elif any(f.endswith(s) for s in FORBIDDEN_SUFFIXES):
            errors.append(f"{f}: build artefact or PDF must not be committed")


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description="Repository checks (meta/SPEC.md §11).")
    ap.add_argument("--list", action="store_true", help="list the rules and exit")
    ap.add_argument("--only", default="", help="comma-separated rule ids to run")
    ap.add_argument("--skip", default="", help="comma-separated rule ids to skip")
    ap.add_argument("--unsolved", nargs="?", const="", metavar="ID",
                    help="only list the problems without a solution, optionally below one id (ai, cs/sorting)")
    a = ap.parse_args(argv)
    if a.unsolved is not None:
        with contextlib.redirect_stdout(io.StringIO()):   # without the statistics lines
            check_notes()
        top = a.unsolved.strip("/")
        found = [msg for nid, _, msg in unsolved if not top or f"{nid}/".startswith(f"{top}/")]
        print("\n".join([*found, f"{len(found)} problem(s) without a solution"]))
        return 0
    if a.list:
        for rid, desc, _ in RULES:
            print(f"{rid:10} {desc}")
        return 0
    only = {x for x in a.only.split(",") if x}
    skip = {x for x in a.skip.split(",") if x}
    unknown = (only | skip) - {rid for rid, _, _ in RULES}
    if unknown:
        print(f"unknown rule(s): {', '.join(sorted(unknown))}; see --list")
        return 2
    for rid, _, fn in RULES:
        if (not only or rid in only) and rid not in skip:
            fn()
    for w in warnings:
        print(f"warning: {w}")
    for e in errors:
        print(f"error: {e}")
    print(f"{len(errors)} error(s), {len(warnings)} warning(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
