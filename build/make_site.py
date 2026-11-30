#!/usr/bin/env python3
"""Generate the Quarto website sources under site/ from notes/.

- One page per knowledge point: note.md, then example.md, then the problems of
  exercise.md, each followed by its solution (collapsed).
- Cross-page @-references become links; same-page ones stay Quarto xrefs.
- Raw LaTeX drawings (```{=latex} blocks) are compiled to SVG and cached in
  site/tikz/ (keyed by content hash).
- Course scope comes from meta/courses/*.yml through the model (SPEC §13):
  blocks outside a course's scope are wrapped so the course filter can fold them.
- Writes site/notes/**, site/courses/**, site/index.qmd, site/_nav.yml,
  site/sidebar.json and site/site-data.json (all generated).

Read-only with respect to notes/. Never runs git.
"""

from __future__ import annotations

import html
import re
import shutil
import sys
import textwrap
from concurrent.futures import ThreadPoolExecutor
from functools import partial

import yaml

import filters
import kinds
import outline
import summaries
import tikz
import web
from model import RAW, load
from web import OUT_COURSES, OUT_NOTES, SITE, TIKZ, branch_page, build_page, contents_block, ctx, part_cards


MATH = re.compile(r"\$([^$]+)\$")


def menu_html(title: str) -> str:
    """A sidebar title as Quarto shows it: escaped, curly apostrophes, $x$ as MathJax."""
    parts = MATH.split(title)
    return "".join(f'<span class="math inline">\\({html.escape(s)}\\)</span>' if i % 2
                   else html.escape(s, quote=False).replace("'", "’") for i, s in enumerate(parts))


def page_title(qmd: str) -> str:
    """The title in a generated page's front matter (the sidebar text Quarto would use)."""
    text = (SITE / qmd).read_text(encoding="utf-8")
    front = text.split("---", 2)[1] if text.startswith("---") else ""
    return str((yaml.safe_load(front) or {}).get("title", qmd))


def sidebar_tree(items: list) -> list:
    """The sidebar contents as compact JSON for _assets/sidebar.html: t = title
    (HTML), h = page (.html, site-relative), c = children of a section."""
    out = []
    for it in items:
        if isinstance(it, str):
            out.append({"t": menu_html(page_title(it)), "h": it[:-4] + ".html"})
            continue
        node: dict = {"t": menu_html(it["section"])}
        if it.get("href"):
            node["h"] = it["href"][:-4] + ".html"
        node["c"] = sidebar_tree(it.get("contents", []))
        out.append(node)
    return out


def main() -> int:
    REPO = web.setup(load())
    notes = REPO.notes
    owner = REPO.owner
    BRANCHES = REPO.parts
    for n in notes.values():
        n.courses = REPO.note_courses(n)

    # compile drawings
    TIKZ.mkdir(parents=True, exist_ok=True)
    codes = sorted({textwrap.dedent(m.group(2)) for n in notes.values()
                    for t in (n.body, n.examples, n.code, n.exercises, n.solutions) for m in RAW.finditer(t)
                    if not tikz.is_algorithm(m.group(2))})
    with ThreadPoolExecutor(max_workers=6) as pool:
        svgs = dict(zip(codes, pool.map(partial(tikz.compile_svg, tikz_dir=TIKZ), codes)))
    web.SVGS.update(svgs)
    failed = sum(1 for v in svgs.values() if v is None)
    print(f"drawings: {len(codes)} ({failed} failed)")

    branch_num = REPO.number_notes()

    # pages
    if OUT_NOTES.exists():
        shutil.rmtree(OUT_NOTES)
    for n in notes.values():
        path = OUT_NOTES / f"{n.id}.qmd"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(build_page(n, notes, owner, svgs), encoding="utf-8")

    # branch pages, sidebar, home
    known = {b for _, bs in BRANCHES for b, _ in bs}
    stray = sorted({n.branch for n in notes.values()} - known)
    if stray:
        print(f"warning: branches not in BRANCHES: {stray}", file=sys.stderr)
    sidebar: list[dict] = []
    branch_items = {}
    summary_courses: dict[str, list[str]] = {}
    home: list[str] = []                 # body; the header with totals is added at the end
    part_secs = {}
    part_rows: dict[str, list] = {}      # part -> its branch rows, for the home page
    for part, branches in BRANCHES:
        sec = {"section": part, "contents": []}
        rows = []
        for bid, btitle in branches:
            members = REPO.branch_members(bid)
            if not members:
                continue
            branch_items[bid] = [n.id for n in members]
            index = OUT_NOTES / bid / "index.qmd"
            index.parent.mkdir(parents=True, exist_ok=True)
            index.write_text(branch_page(bid, btitle, members, branch_num[bid]), encoding="utf-8")
            review = [REPO.reviews[bid]] if bid in REPO.reviews else []
            (OUT_NOTES / bid / "summary.qmd").write_text(summaries.page(
                f"{branch_num[bid]} {btitle}: Summary",
                f"Definitions, results and exercises of {btitle}, with synthesis problems at the end. "
                "Use the filters to choose what to see; print this page for a review sheet.",
                members, review, ctx(), f"notes/{bid}/summary.html"), encoding="utf-8")
            summary_courses[f"notes/{bid}/summary.html"] = sorted({c for n in members for c in n.courses})
            sec["contents"].append({"section": f"{branch_num[bid]} {btitle}", "href": f"notes/{bid}/index.qmd",
                                    "contents": [f"notes/{n.id}.qmd" for n in members]
                                    + [f"notes/{bid}/summary.qmd"]})
            rows.append((f"notes/{bid}/index.html", btitle, REPO.branch_desc.get(bid, ""), branch_num[bid],
                         f"{len(members)} note{'s' if len(members) != 1 else ''}", len(members)))
        if rows:
            part_rows[part] = rows
        part_secs[part] = sec
    # home: one card per part, grouped by field; a card opens to its branches
    for f in REPO.field_order() + [""]:
        cards = [(p, part_rows[p]) for p, _ in BRANCHES if p in part_rows and (REPO.part_field.get(p) or "") == f]
        if cards:
            home += part_cards(f or ("Topics" if REPO.field_order() else "Contents"), cards)
    for f, parts in REPO.fields:          # optional field level above the parts (SPEC §2.5)
        secs = [part_secs[p] for p in parts if p in part_secs]
        sidebar += [{"section": f, "contents": secs}] if f else secs
    # course pages: knowledge points in course order, grouped by the course's chapters
    if OUT_COURSES.exists():
        shutil.rmtree(OUT_COURSES)
    OUT_COURSES.mkdir(parents=True)
    page_courses = {}
    course_rows: dict[str, list] = {}   # field -> home page rows (SPEC §13 item 6)
    course_order: dict[str, list] = {}  # course id -> [{"title": chapter heading, "num", "pages": [note html paths]}]
    for c in REPO.courses:
        label = c.code + (f" – {c.name}" if c.name else "")
        lines = ["---", yaml.safe_dump({"title": label}, allow_unicode=True).strip(), "---", "",
                 f"Knowledge points used by {c.code}, in course order. "
                 "The course filter at the bottom of the sidebar shows only this course's content.", ""]
        if c.coursework_url:                        # SPEC §13 item 7
            lines += [f"Coursework code: [{c.coursework_url}]({c.coursework_url}){{.coursework-repo}}", ""]
        points_of: dict[str, list[str]] = {}
        for p in c.points:
            for ref in p.covers:
                nid = ref if ref in notes else REPO.owner.get(ref)
                if nid and p.id not in points_of.setdefault(nid, []):
                    points_of[nid].append(p.id)
        course_order[c.id] = []
        co = outline.course(REPO, c)
        banks = {int(k): v for k, v in REPO.bank_chapters(c).items()}   # private build only (SPEC §17.15.10)
        for chap in co.chapters:
            heading = f"Chapter {chap.num}" + (f" · {chap.title}" if chap.title else "")
            summary = f"courses/{c.id}/chapter-{chap.num}"
            lines += ["", f"## {heading}", "", f"[Chapter summary →](/{summary}.qmd){{.chapter-summary-link}}", ""]
            nbank = sum(len(b.problems) for b in banks.get(int(chap.num), []))
            if nbank:
                lines += [f"[题库 ({nbank}) →]({web.bank_url(c.id, chap.num)}){{.chapter-summary-link}}", ""]
            course_order[c.id].append({"title": heading, "num": int(chap.num),
                                       "pages": [f"notes/{n.id}.html" for n in chap.notes],
                                       "summary": summary + ".html"})
            for n in chap.notes:
                nprob = sum(1 for pr in n.problems if c.id in REPO.block_courses(n, pr.id))
                extra = f" ({nprob} exercise{'s' if nprob != 1 else ''})" if nprob else ""
                pts = ", ".join("§" + x for x in points_of.get(n.id, []))
                lines.append(f"- [{n.display_title}](/notes/{n.id}.qmd){extra} [{pts}]{{.note-keys}}")
        prows = web.project_rows(p for p in REPO.projects.values() if p.course == c.id)
        if prows:                                   # SPEC §17.13.5
            lines += ["", "## Projects", ""] + prows
        (OUT_COURSES / f"{c.id}.qmd").write_text("\n".join(lines) + "\n", encoding="utf-8")
        # chapter summaries: in-scope content only (outline.course puts each
        # branch's synthesis problems in the last chapter that uses the branch)
        (OUT_COURSES / c.id).mkdir(exist_ok=True)
        for cdict in (ch for ch in c.chapters if int(ch["num"]) in banks):
            num = int(cdict["num"])
            (OUT_COURSES / c.id / f"bank-{num}.qmd").write_text(web.bank_page(c, cdict, banks[num]), encoding="utf-8")
            page_courses[f"courses/{c.id}/bank-{num}.html"] = [c.id]
        for chap in co.chapters:
            page = f"courses/{c.id}/chapter-{chap.num}.html"
            (OUT_COURSES / c.id / f"chapter-{chap.num}.qmd").write_text(summaries.page(
                f"{c.code} Chapter {chap.num} · {chap.title}: Summary",
                f"Everything {c.code} needs from this chapter: definitions, results and exercises in course "
                "order, with synthesis problems at the end. Use the filters; print for a review sheet.",
                chap.notes, chap.reviews, ctx(), page, course=c,
                in_scope=filters.Filter(REPO, course=c, omit_extra=True).in_scope), encoding="utf-8")
            summary_courses[page] = [c.id]
        ncn = sum(len(ch.notes) for ch in co.chapters)
        course_rows.setdefault(c.field, []).append(
            (c.code, (f"courses/{c.id}.html", c.code, c.name or "Knowledge points in course order", "",
                      f"{ncn} note{'s' if ncn != 1 else ''}")))
        page_courses[f"courses/{c.id}.html"] = [c.id]
    if list(course_rows) == [""]:          # no fields in the taxonomy: one flat list
        home += contents_block("Courses", [r for _, r in course_rows[""]])
    elif course_rows:                      # grouped by field, taxonomy order, by code inside
        home += ["## Courses", ""]
        for f in REPO.field_order() + [""]:
            if course_rows.get(f):
                home += contents_block(f or "Other", [r for _, r in sorted(course_rows[f], key=lambda x: x[0])], 3)
    for n in notes.values():
        page_courses[f"notes/{n.id}.html"] = n.courses
    page_courses.update(summary_courses)

    # one data file for the page scripts (site/_assets/site-data.html): courses, scope,
    # course order, and the topics and exercises used by progress tracking
    import json
    (SITE / "site-data.json").write_text(json.dumps({
        "courses": [{"id": c.id, "code": c.code, "name": c.name, "status": c.status, "field": c.field,
                     "group": c.group} for c in REPO.courses],
        "fields": REPO.field_order(), "course_groups": REPO.group_order(),
        "pages": page_courses, "order": course_order,
        "branches": branch_items,
        "notes": {n.id: [pr.id for pr in n.problems] for n in notes.values()},
        "aliases": REPO.alias_of,
        **kinds.as_data(),               # block kinds and filter groups (kinds.py)
        # section numbers per outline (numbering.py): topic, and one map per course
        "numbers": {"topic": web.NUMBERING.as_data(),
                    **{c.id: outline.course(REPO, c).numbers() for c in REPO.courses}},
        # for the PDF page (export.qmd)
        "titles": {n.id: n.display_title for n in notes.values()},
        "branchTitles": {bid: f"{branch_num[bid]} {t}" for _, bs in REPO.parts for bid, t in bs if bid in branch_num},
        "parts": [{"title": pt, "field": REPO.part_field.get(pt) or "", "branches": [bid for bid, _ in bs if bid in branch_num]}
                  for pt, bs in REPO.parts if any(bid in branch_num for bid, _ in bs)],
        "reviews": sorted(REPO.reviews),
        "repoUrl": ((yaml.safe_load((SITE / "_quarto.yml").read_text(encoding="utf-8")) or {})
                    .get("website", {}).get("repo-url", "") if (SITE / "_quarto.yml").exists() else ""),
    }, ensure_ascii=False, indent=1), encoding="utf-8")
    for stale in ("courses.json", "progress.json", "downloads.qmd"):
        if (SITE / stale).exists():
            (SITE / stale).unlink()
    if (SITE / "pdf").exists():                   # ready-made PDFs, no longer offered
        shutil.rmtree(SITE / "pdf")

    nprob = sum(len(n.problems) for n in notes.values())
    (SITE / "index.qmd").write_text("\n".join(web.home_header(
        [(len(notes), "note", "notes"), (len(branch_items), "branch", "branches"),
         (len(REPO.courses), "course", "courses"), (nprob, "exercise", "exercises")],
        [f or ("Topics" if REPO.field_order() else "Contents") for f in REPO.field_order() + [""]
         if any((REPO.part_field.get(p) or "") == f for p in part_rows)] + (["Courses"] if course_rows else []))
        + home) + "\n", encoding="utf-8")
    for pg in web.PAGES:                          # generated pages outside the notes
        (SITE / pg.file).write_text(pg.render(), encoding="utf-8")
    navbar = [{"href": pg.file, "text": pg.nav} for pg in web.PAGES if pg.nav]   # the title links home
    # The full sidebar tree goes to sidebar.json and is built in the browser
    # (_assets/sidebar.html). Quarto gets a one-item placeholder: a full sidebar
    # in every page made each page about 4x slower to render and 500 KB larger.
    (SITE / "sidebar.json").write_text(json.dumps(sidebar_tree(sidebar), ensure_ascii=False,
                                                  separators=(",", ":")), encoding="utf-8")
    (SITE / "_nav.yml").write_text(
        "# Generated by build/make_site.py\n" +
        yaml.safe_dump({"website": {"navbar": {"left": navbar},
                                    "sidebar": {"style": "docked", "collapse-level": 2,
                                                "contents": [{"href": "index.qmd", "text": "Contents"}]}}},
                       allow_unicode=True, sort_keys=False),
        encoding="utf-8")
    # the Library: one page per resource (SPEC §17.12.7)
    lib = SITE / "library"
    if lib.exists():
        shutil.rmtree(lib)
    lib.mkdir(parents=True)
    for res in REPO.resources.values():
        (lib / f"{res.slug}.qmd").write_text(web.resource_page(res), encoding="utf-8")
    # one page per project, with the files beside project.md (figures), SPEC §17.13.5
    prj_dir = SITE / "projects"
    if prj_dir.exists():
        shutil.rmtree(prj_dir)
    for prj in REPO.projects.values():
        dest = prj_dir / prj.slug
        shutil.copytree(prj.path.parent, dest, ignore=shutil.ignore_patterns("project.md"))
        (dest / "index.qmd").write_text(web.project_page(prj), encoding="utf-8")
    old = SITE / "_sidebar.yml"
    if old.exists():
        old.unlink()
    print(f"pages: {len(notes)} notes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
