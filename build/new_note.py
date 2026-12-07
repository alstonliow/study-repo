"""Create a new note in one step (CLAUDE.md "Structure"; SPEC §2–§4).

    python3 build/new_note.py ID --title TITLE [--after SLUG] [--requires ID,ID]
                              [--sources KEY,KEY] [--course COURSE --point N.M] [--dry-run]

ID is the note id (the path under notes/, e.g. math/discrete/sets/power-set). The script
  1. checks the id: lowercase English words with hyphens, its branch in the taxonomy,
     no note or alias with that id, every --requires id an existing note, every
     --sources key resolving to a resource;
  2. writes notes/ID/note.md: front matter (status: draft; a TODO comment when there is
     no source);
  3. adds the slug to its branch's `notes:` list in the taxonomy file that holds the
     branch (after --after, else at the end);
  4. with --course and --point, adds the id to that point's `covers:` in
     meta/courses/COURSE.yml (private/meta/courses/ for a private course).
New branches, block content and figures are not its job. Then run: make check.
Never writes outside notes/, meta/taxonomy/ and meta/courses/ (and their private twins).
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

import yaml

from model import META, NOTES, ROOT, load, taxonomy_file_of
from taxonomy import insert_in_branch

SLUG = re.compile(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*")


def split_list(s: str | None) -> list[str]:
    return [x.strip() for x in (s or "").split(",") if x.strip()]


def front_matter(title: str, sources: list[str], requires: list[str]) -> str:
    def flow(xs: list[str]) -> str:
        return "[" + ", ".join(xs) + "]"
    t = yaml.safe_dump(title, default_style='"', width=1000).strip().removesuffix("...").strip()
    out = f"---\ntitle: {t}\nsources: {flow(sources)}\nrequires: {flow(requires)}\nstatus: draft\n---\n\n"
    if not sources:
        out += "<!-- TODO: source -->\n\n"
    return out


def add_to_point(text: str, point: str, nid: str) -> str:
    """Add nid to the covers: list of point `point` in a course file, as text (style kept)."""
    m = re.search(r"^(\s*)- id: ['\"]?" + re.escape(point) + r"['\"]?\s*$", text, re.M)
    if not m:
        raise SystemExit(f"error: point '{point}' not found in the course file")
    ind = m.group(1) + "  "
    nxt = re.compile(r"^\s*- (id|num): ", re.M).search(text, m.end())
    end = nxt.start() if nxt else len(text)
    seg = text[m.end():end]
    c = re.search(r"^" + re.escape(ind) + r"covers: \[(.*?)\]", seg, re.M | re.S)
    if c:
        items = [x.strip() for x in c.group(1).replace("\n", " ").split(",") if x.strip()]
        if nid in items:
            return text
        new = seg[:c.end() - 1].rstrip() + (", " if items else "") + nid + "]" + seg[c.end():]
    else:
        if re.search(r"^" + re.escape(ind) + r"covers:", seg, re.M):
            raise SystemExit(f"error: point '{point}' has a block-style covers: list; add {nid} by hand")
        lines = seg.split("\n")
        k = 1                                                      # after the point's own lines
        while k < len(lines) and lines[k].startswith(ind) and not lines[k].startswith(ind + " "):
            k += 1
        lines.insert(k, f"{ind}covers: [{nid}]")
        new = "\n".join(lines)
    return text[:m.end()] + new + text[end:]


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("id")
    ap.add_argument("--title", required=True)
    ap.add_argument("--after", help="slug in the same branch to place the note after")
    ap.add_argument("--requires", help="comma-separated note ids (direct prerequisites only)")
    ap.add_argument("--sources", help="comma-separated source keys")
    ap.add_argument("--course", help="course id whose point should cover the note")
    ap.add_argument("--point", help="point id in that course, e.g. 2.3")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args(argv)

    nid = a.id.strip().strip("/").removeprefix("notes/")
    if "/" not in nid or not all(SLUG.fullmatch(p) for p in nid.split("/")):
        raise SystemExit(f"error: '{nid}' is not an id of lowercase English words with hyphens")
    branch, slug = nid.rsplit("/", 1)
    if bool(a.course) != bool(a.point):
        raise SystemExit("error: --course and --point go together")

    repo = load()
    errors = []
    if nid in repo.notes or nid in repo.alias_of or (NOTES / nid).exists():
        errors.append(f"{nid} already exists (as a note, an alias or a folder)")
    if branch not in repo.branch_order:
        errors.append(f"branch '{branch}' is not in the taxonomy; a new branch needs the owner's decision")
    requires = split_list(a.requires)
    order = repo.branch_order.get(branch, [])
    for r in requires:
        if r not in repo.notes:
            errors.append(f"--requires {r}: no such note")
    sources = split_list(a.sources)
    for s in sources:
        if repo.sources.resolve(s) is None:
            errors.append(f"--sources {s}: resolves to no resource (never invent a source)")
    if a.after and a.after not in order:
        errors.append(f"--after {a.after}: not a note of branch {branch}")
    private = branch in repo.private_branches
    tax_meta = ROOT / "private" / "meta" if private else META
    tax_file = taxonomy_file_of(tax_meta, branch)
    if branch in repo.branch_order and tax_file is None:
        errors.append(f"branch '{branch}' not found in the taxonomy files under {tax_meta.relative_to(ROOT)}")
    cfile = None
    if a.course:
        for d in (META / "courses", ROOT / "private" / "meta" / "courses"):
            if (d / f"{a.course}.yml").exists():
                cfile = d / f"{a.course}.yml"
        if cfile is None:
            errors.append(f"--course {a.course}: no meta/courses/{a.course}.yml")
        elif (ROOT / "private") in cfile.parents and not private:
            pass                                                  # a private course may cover public notes
        elif private and (ROOT / "private") not in cfile.parents:
            errors.append("a public course must not cover a private note")
    if errors:
        for e in errors:
            print("error:", e)
        return 1

    # requires that come later in topic order (a warning in make check too)
    pos = order.index(a.after) + 1 if a.after else len(order)
    for r in requires:
        rb, rs = r.rsplit("/", 1)
        if rb == branch and rs in order and order.index(rs) >= pos:
            print(f"warning: --requires {r} comes later in topic order")

    base = (ROOT / "private" / "notes") if private else NOTES
    path = base / nid / "note.md"
    changes: dict[Path, str] = {
        path: front_matter(a.title, sources, requires),
    }
    assert tax_file is not None
    changes[tax_file] = insert_in_branch(tax_file.read_text(encoding="utf-8"), branch, slug, a.after)
    if cfile:
        changes[cfile] = add_to_point(cfile.read_text(encoding="utf-8"), a.point, nid)

    for p, text in changes.items():
        print(("would write " if a.dry_run else "write ") + str(p.relative_to(ROOT)))
        if a.dry_run:
            continue
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")
    if not a.dry_run:
        print("Now write the note, then run: make check")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
