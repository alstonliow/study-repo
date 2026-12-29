#!/usr/bin/env python3
"""Generate the Quarto website sources under site/ from notes/.

- One page per knowledge point: note.md, then example.md, then the problems of
  exercise.md, each followed by its solution (collapsed).
- Cross-page @-references become links; same-page ones stay Quarto xrefs.
- Raw LaTeX drawings (```{=latex} blocks) are compiled to SVG and cached in
  site/tikz/ (keyed by content hash); files no page uses are then deleted.
- Course scope comes from meta/courses/*.yml through the model (SPEC §13):
  blocks outside a course's scope are wrapped so the course filter can fold them.
- Writes site/notes/**, site/courses/**, site/index.qmd, site/_nav.yml,
  site/sidebar.json, site/search/ (the search index, build/search_index.py), site/site-data.json,
  site/graph.json (per-note connection graph), site/sources.json (source hover cards), site/bundle/ and the two loaders
  site/_bundle-head.html and site/_bundle-body.html (all generated).

Read-only with respect to notes/. Never runs git.
"""

from __future__ import annotations

import html
import json
import re
import shutil
import sys
import textwrap
from concurrent.futures import ThreadPoolExecutor
from functools import partial

import yaml

import anim_data
import filters
import kinds
import outline
import search_index
import summaries
import tikz
import web
import model
from model import RAW, load
from web import OUT_COURSES, OUT_NOTES, OUT_PARTS, SITE, TIKZ, branch_page, build_page, contents_block, ctx, part_cards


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


# The page scripts in site/_assets/, in the order they run. They are served as
# files (site/bundle/), not inlined into every page: pages are smaller, and a
# change to a script does not mean rendering the pages again.
BUNDLE = ["site-data", "hash-hold", "bar", "sidebar", "toc", "search", "filter", "progress", "home", "activity", "summary", "export-builder", "pseudocode",
          "widgets", "runnable", "copy-tex", "doc-blocks", "review", "map", "note-graph", "hover-card", "practice", "checklist", "paper-reader", "library", "video", "anim", "quicklook", "print"]
BLOCK = re.compile(r"<!--.*?-->|<(script|style)\b([^>]*)>(.*?)</\1>", re.S)
BAR = ["Paths", "Practice", "Courses", "Library"]     # the bar's links; Map, Papers and PDF follow and show at the foot of the drawer (_assets/bar.html)
OFFSET = "document.querySelector('meta[name=\"quarto:offset\"]').content"


MARKED_BLOCKS = {"def", "thm", "prp", "lem", "cor", "exm", "cpt", "cmd", "ses"}   # kinds with a progress mark (progress.html)


def path_marks(paths: list) -> dict[str, list[str]]:
    """The marks only a learning path sets (SPEC §17.17.4), for the activity day list: id -> [title, group,
    page]. The other marks of a course stage or a theory line are a note's, a block's or an exercise's, which
    have their names already."""
    out: dict[str, list[str]] = {}
    for p in paths:
        for st in p.stages:
            page = f"paths/{p.slug}/{st.id}.html"
            for d in (d for _, rows in web.course_items([*st.study, *st.theory], "") for d in rows):
                if d["kind"] in model.METHOD_LANGS:                       # the block to write it from
                    out[d["marks"][0]] = [d["title"], web.KIND_LABEL[d["kind"]], d["url"]]
                elif d["kind"] == "project":                            # ticked on the stage page
                    out.update({m: [f"{d['title']}, question {k}", "Project", page] for k, m in enumerate(d["marks"], 1)})
                elif d.get("opt"):
                    out[d["marks"][0]] = [d["title"], "Homework", page]
    return out


def bundle_assets() -> None:
    """Split each _assets/<name>.html of BUNDLE into bundle/<name>[-k].js (inline
    scripts), bundle/site.css (all styles, in order) and bundle/print.css (the
    <style media="print"> of print.html, loaded last; SPEC §15.1), with the fonts of
    _assets/fonts/ beside them; write the loaders that _quarto.yml includes. The loaders use document.write, so the scripts still
    run in order while the page is parsed, as they did inline."""
    out = SITE / "bundle"
    if out.exists():
        shutil.rmtree(out)
    out.mkdir()
    css: list[str] = []
    paper: list[str] = []         # print rules
    tags: list[str] = []          # script tags, in order (src relative to the site root)
    for name in BUNDLE:
        src = SITE / "_assets" / f"{name}.html"
        if not src.exists():          # a site without page scripts (the test fixture)
            continue
        text = src.read_text(encoding="utf-8")
        inline = [m for m in BLOCK.finditer(text) if m.group(1) == "script" and "src=" not in m.group(2)]
        k = 0
        for m in BLOCK.finditer(text):
            if m.group(1) == "style":
                (paper if 'media="print"' in m.group(2) else css).append(f"/* {name} */\n{m.group(3).strip()}\n")
            elif m.group(1) == "script" and "src=" in m.group(2):
                tags.append(f"<script {' '.join(m.group(2).split())}></script>")
            elif m.group(1) == "script":
                k += 1
                file = f"{name}.js" if len(inline) == 1 else f"{name}-{k}.js"
                (out / file).write_text(m.group(3).strip() + "\n", encoding="utf-8")
                tags.append(f"bundle/{file}")
    if anim_data.PLAYER_CSS.exists():         # the animation player's styles (SPEC §18.5)
        css.append(f"/* anim player */\n{anim_data.PLAYER_CSS.read_text(encoding='utf-8').strip()}\n")
    (out / "site.css").write_text("\n".join(css), encoding="utf-8")
    for font in sorted((SITE / "_assets" / "fonts").glob("*.woff")):
        shutil.copy2(font, out / font.name)
    head = ("<!-- Generated by build/make_site.py: the page styles (site/bundle/site.css). -->\n"
            f"<script>document.write('<link rel=\"stylesheet\" href=\"' + {OFFSET} + 'bundle/site.css\">');</script>\n")
    lines = [f"document.write('<script src=\"' + o + '{s}\"><\\/script>');" if s.startswith("bundle/")
             else "document.write(" + json.dumps(s).replace("</", "<\\/") + ");" for s in tags]
    if paper:                                 # after the styles Quarto puts in the head
        (out / "print.css").write_text("\n".join(paper), encoding="utf-8")
        lines.append("document.write('<link rel=\"stylesheet\" media=\"print\" href=\"' + o + 'bundle/print.css\">');")
    body = ("<!-- Generated by build/make_site.py: the page scripts (site/bundle/), in order. -->\n"
            f"<script>(function () {{ const o = {OFFSET};\n" + "\n".join(lines) + "\n})();</script>\n")
    (SITE / "_bundle-head.html").write_text(head, encoding="utf-8")
    (SITE / "_bundle-body.html").write_text(body, encoding="utf-8")


def copy_animations() -> None:
    """The built animations (make anim) to site/anim/: the player, the shared
    runtime, the scene bundles, and the key frames as frames/<id>/ (SPEC §18.5).
    Nothing when they are not built; pages then leave the animations out."""
    out = SITE / "anim"
    if out.exists():
        shutil.rmtree(out)
    if not (anim_data.DIST / "player.js").exists():
        return
    shutil.copytree(anim_data.DIST, out)
    for man in sorted(anim_data.OUTPUT.glob("*/manifest.json")):
        if anim_data.key_frames(man.parent.name):
            shutil.copytree(man.parent, out / "frames" / man.parent.name)


def compile_drawings(notes: dict) -> dict[str, str | None]:
    """Compile every drawing of NOTES into site/tikz, then delete the files no page uses."""
    TIKZ.mkdir(parents=True, exist_ok=True)
    codes = sorted({textwrap.dedent(m.group(2)) for n in notes.values()
                    for t in (n.body, n.examples, n.code, n.exercises, n.solutions) for m in RAW.finditer(t)
                    if not tikz.is_algorithm(m.group(2))})
    with ThreadPoolExecutor(max_workers=6) as pool:
        svgs = dict(zip(codes, pool.map(partial(tikz.compile_svg, tikz_dir=TIKZ), codes)))
    web.SVGS.update(svgs)
    failed = sum(1 for v in svgs.values() if v is None)
    pruned = tikz.prune(TIKZ, {v for v in svgs.values() if v})
    print(f"drawings: {len(codes)} ({failed} failed, {pruned} unused files removed)")
    return svgs


def main(argv: list[str]) -> int:
    """With --drawings, only compile the drawings (CI builds them in a job of its own)."""
    if "--drawings" not in argv:
        bundle_assets()
        copy_animations()
    REPO = web.setup(load())
    notes = REPO.notes
    if "--drawings" in argv:
        compile_drawings(notes)
        return 0
    owner = REPO.owner
    BRANCHES = REPO.parts
    for n in notes.values():
        n.courses = REPO.note_courses(n)
    svgs = compile_drawings(notes)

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
    if OUT_PARTS.exists():
        shutil.rmtree(OUT_PARTS)
    OUT_PARTS.mkdir(parents=True)
    for part, branches in BRANCHES:
        sec = {"section": part, "contents": []}
        rows = []
        in_part = []                     # (branch id, title, members) for the part page
        for bid, btitle in branches:
            members = REPO.branch_members(bid)
            if not members:
                continue
            branch_items[bid] = [n.id for n in members]
            in_part.append((bid, btitle, members))
            index = OUT_NOTES / bid / "index.qmd"
            index.parent.mkdir(parents=True, exist_ok=True)
            index.write_text(branch_page(bid, btitle, members, branch_num[bid]), encoding="utf-8")
            review = [REPO.reviews[bid]] if bid in REPO.reviews else []
            (OUT_NOTES / bid / "summary.qmd").write_text(summaries.page(
                f"{branch_num[bid]} {btitle}: Summary",
                members, review, ctx(), f"notes/{bid}/summary.html"), encoding="utf-8")
            summary_courses[f"notes/{bid}/summary.html"] = sorted({c for n in members for c in n.courses})
            sec["contents"].append({"section": f"{branch_num[bid]} {btitle}", "href": f"notes/{bid}/index.qmd",
                                    "contents": [f"notes/{n.id}.qmd" for n in members]
                                    + [f"notes/{bid}/summary.qmd"]})
            rows.append((f"notes/{bid}/index.html", btitle, REPO.branch_desc.get(bid, ""), branch_num[bid],
                         f"{len(members)} note{'s' if len(members) != 1 else ''}", len(members)))
        if rows:
            part_rows[part] = rows
            page = web.part_url(part)
            (SITE / page[:-5]).with_suffix(".qmd").write_text(web.part_page(part, in_part, branch_num), encoding="utf-8")
            sec["href"] = page[:-5] + ".qmd"
        part_secs[part] = sec
    # home: one card per part, grouped by field; a card opens to its branches
    for f in REPO.field_order() + [""]:
        cards = [(p, part_rows[p], web.part_url(p)) for p, _ in BRANCHES if p in part_rows and (REPO.part_field.get(p) or "") == f]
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
        lines = ["---", yaml.safe_dump({"title": label}, allow_unicode=True).strip(), "---", ""]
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
        lines = lines[:4] + web.course_head(c) + lines[4:]      # the button, chips and resources (SPEC §13 item 5)
        banks = {int(k): v for k, v in REPO.bank_chapters(c).items()}   # private build only (SPEC §17.15.10)
        if c.reading:                               # SPEC §17.16.10 item 5.1
            done = {str(ch.num) for ch in co.chapters}
            lines += web.reading_course_body(
                c, co, lambda num: f"courses/{c.id}/chapter-{num}" if str(num) in done else "")
        strips = web.lecture_strips(c)              # SPEC §17.12.7 item 7
        for chap in co.chapters:
            heading = f"Chapter {chap.num}" + (f" · {chap.title}" if chap.title else "")
            summary = f"courses/{c.id}/chapter-{chap.num}"
            course_order[c.id].append({"title": heading, "num": int(chap.num),
                                       "pages": [f"notes/{n.id}.html" for n in chap.notes],
                                       "summary": summary + ".html"})
            if c.reading:
                continue
            lines += ["", f"## {heading}", ""] + ([strips[int(chap.num)], ""] if int(chap.num) in strips else [])
            lines += ["::: {.branch-toc}"] + web.list_rows(
                chap.notes, exercises=lambda n: sum(1 for pr in n.problems if c.id in REPO.block_courses(n, pr.id)),
                keys=lambda n: ", ".join("§" + x for x in points_of.get(n.id, [])))
            lines.append(web.summary_row(f"/{summary}.html"))
            nbank = sum(len(b.problems) for b in banks.get(int(chap.num), []))
            if nbank:
                lines.append(web.summary_row(web.bank_url(c.id, chap.num), f"题库 ({nbank})", "collection"))
            lines += [":::", ""]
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
            if c.reading:                           # SPEC §17.16.10 item 5.2
                (OUT_COURSES / c.id / f"chapter-{chap.num}.qmd").write_text(web.reading_summary(
                    c, chap, page, filters.Filter(REPO, course=c, omit_extra=True).in_scope), encoding="utf-8")
                summary_courses[page] = [c.id]
                continue
            (OUT_COURSES / c.id / f"chapter-{chap.num}.qmd").write_text(summaries.page(
                f"{c.code} Chapter {chap.num} · {chap.title}: Summary",
                chap.notes, chap.reviews, ctx(), page, course=c,
                in_scope=filters.Filter(REPO, course=c, omit_extra=True).in_scope), encoding="utf-8")
            summary_courses[page] = [c.id]
        ncn = sum(len(ch.notes) for ch in co.chapters)
        course_rows.setdefault(c.field, []).append(
            (c.code, (f"courses/{c.id}.html", c.code, c.name or "Knowledge points in course order", "",
                      (f"{sum(1 for p in c.points if p.paper)} papers, " if c.reading else "")
                      + f"{ncn} note{'s' if ncn != 1 else ''}")))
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
    (SITE / "site-data.json").write_text(json.dumps({
        "courses": [{"id": c.id, "code": c.code, "name": c.name, "status": c.status, "field": c.field,
                     "group": c.group} for c in REPO.courses],
        "fields": REPO.field_order(), "course_groups": REPO.group_order(),
        "pages": page_courses, "order": course_order,
        "branches": branch_items,
        "notes": {n.id: [pr.id for pr in n.problems] for n in notes.values()},
        # exercise labels in topic numbering (numbering.py), for the activity day list
        "exercises": {pr.id: f"{web.NUMBERING.exercise_word(n)} {web.NUMBERING.exercise(n, pr.id, on_page=False)}"
                      for n in notes.values() for pr in n.problems if pr.id},
        # online practice problems, for the activity day list: id -> [title, judge, number, section]; the
        # card's anchor on practice.html is the id itself
        "practice": {n.id: [n.title, res.title, res.locator(n.id) or "",
                            res.nodes[n.parent].title if n.parent in res.nodes and res.nodes[n.parent].kind == "section" else ""]
                     for res, n in web.practice_nodes()},
        **({"pathMarks": marks} if (marks := path_marks(REPO.paths)) else {}),   # names of the marks only a path sets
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

    (SITE / "index.qmd").write_text("\n".join(web.home_header(
        [f or ("Topics" if REPO.field_order() else "Contents") for f in REPO.field_order() + [""]
         if any((REPO.part_field.get(p) or "") == f for p in part_rows)] + (["Courses"] if course_rows else []))
        + home) + "\n", encoding="utf-8")
    for lp in REPO.paths:                               # no page of a stage that is gone (SPEC §17.17)
        shutil.rmtree(SITE / "paths" / lp.slug, ignore_errors=True)
        (SITE / "paths" / f"{lp.slug}.qmd").unlink(missing_ok=True)      # the old one-page checklist
    for pg in web.all_pages():                          # generated pages outside the notes
        (SITE / pg.file).parent.mkdir(parents=True, exist_ok=True)       # paths/ (SPEC §17.17)
        (SITE / pg.file).write_text(pg.render(), encoding="utf-8")
    navbar = [{"href": pg.file.replace(".qmd", ".html"), "text": pg.nav} for pg in web.all_pages() if pg.nav]   # the title links home
    if course_rows:
        navbar.append({"href": "index.html#courses", "text": "Courses"})
    navbar.sort(key=lambda x: BAR.index(x["text"]) if x["text"] in BAR else len(BAR))
    # The full sidebar tree goes to sidebar.json and is built in the browser
    # (_assets/sidebar.html). Quarto gets a one-item placeholder: a full sidebar
    # in every page made each page about 4x slower to render and 500 KB larger.
    (SITE / "sidebar.json").write_text(json.dumps(sidebar_tree(sidebar), ensure_ascii=False,
                                                  separators=(",", ":")), encoding="utf-8")
    # the search index (_assets/search.html): a manifest and one table per source
    search_index.write(SITE / "search", REPO, notes, branch_num,
                       [(page_title(pg.file), pg.file[:-4] + ".html") for pg in web.all_pages() if pg.nav])
    # the per-note connection graph (_assets/note-graph.html), fetched only when opened
    (SITE / "graph.json").write_text(json.dumps(web.note_graph(list(notes)), ensure_ascii=False,
                                                separators=(",", ":")), encoding="utf-8")
    # the markable blocks of each note, for the review list and the activity heatmap (_assets/site-data.html items), fetched on the home page:
    # {note id: [[block id, label, name], ...]} in document order
    (SITE / "blocks.json").write_text(json.dumps({
        n.id: [[bid, web.NUMBERING.label(bid, n), name] for bid, name in n.blocks.items() if bid.split("-", 1)[0] in MARKED_BLOCKS]
        for n in notes.values() if any(b.split("-", 1)[0] in MARKED_BLOCKS for b in n.blocks)},
        ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    # the hover cards of cited sources (_assets/hover-card.html), fetched when first needed
    keys = [k for n in notes.values() for k in (n.front.get("sources") or [])] \
        + [k for n in notes.values() for k in n.problem_sources if k]
    (SITE / "sources.json").write_text(json.dumps(web.source_cards(keys), ensure_ascii=False,
                                                  separators=(",", ":")), encoding="utf-8")
    (SITE / "_nav.yml").write_text(
        "# Generated by build/make_site.py\n" +
        yaml.safe_dump({"website": {"navbar": {"left": navbar},
                                    "sidebar": {"style": "docked", "collapse-level": 2,
                                                "contents": [{"href": "index.html", "text": "Contents"}]}}},
                       allow_unicode=True, sort_keys=False),
        encoding="utf-8")
    # the Library: one page per resource (SPEC §17.12.7)
    lib = SITE / "library"
    if lib.exists():
        shutil.rmtree(lib)
    lib.mkdir(parents=True)
    for res in REPO.resources.values():
        (lib / f"{res.slug}.qmd").write_text(web.resource_page(res), encoding="utf-8")
    # the blackboard pictures of the previews at the top of notes (SPEC §17.12.7 item 7)
    frames = SITE / "frames"
    if frames.exists():
        shutil.rmtree(frames)
    if (model.ROOT / "resources" / "frames").is_dir():
        shutil.copytree(model.ROOT / "resources" / "frames", frames, ignore=lambda _, names: [n for n in names if not n.endswith(".jpg")])
    # one page per project, with the files beside project.md (figures), SPEC §17.13.5
    prj_dir = SITE / "projects"
    if prj_dir.exists():
        shutil.rmtree(prj_dir)
    for prj in (REPO.projects.values() if web.SHOW_PROJECTS else ()):
        dest = prj_dir / prj.slug
        shutil.copytree(prj.path.parent, dest, ignore=shutil.ignore_patterns("project.md"))
        (dest / "index.qmd").write_text(web.project_page(prj), encoding="utf-8")
    # one page per paper note, with the files beside paper.md (figures), SPEC §17.16.6
    pap_dir = SITE / "papers"
    if pap_dir.exists():
        shutil.rmtree(pap_dir)
    for pap in REPO.papers.values():
        dest = pap_dir / pap.slug
        shutil.copytree(pap.path.parent, dest, ignore=shutil.ignore_patterns("paper.md"))
        (dest / "index.qmd").write_text(web.paper_page(pap), encoding="utf-8")
    # and one per paper with a reader but no paper note (SPEC §17.16.11 item 4)
    for res in REPO.resources.values():
        if web.has_paper_page(res) and web.paper_of(res.id) is None:
            dest = pap_dir / res.slug
            dest.mkdir(parents=True, exist_ok=True)
            (dest / "index.qmd").write_text(web.paper_page(res=res), encoding="utf-8")
    old = SITE / "_sidebar.yml"
    if old.exists():
        old.unlink()
    # Quarto silently skips an include file that is missing, leaving pages without
    # their scripts; fail here instead (SITE/_quarto.yml exists in the real site)
    if (SITE / "_quarto.yml").exists():
        html_fmt = ((yaml.safe_load((SITE / "_quarto.yml").read_text(encoding="utf-8")) or {})
                    .get("format", {}).get("html", {}))
        missing = [f for key in ("include-in-header", "include-after-body") for f in html_fmt.get(key) or []
                   if isinstance(f, str) and not (SITE / f).exists()]
        if missing:
            print(f"error: _quarto.yml includes missing file(s): {', '.join(missing)}", file=sys.stderr)
            return 1
    print(f"pages: {len(notes)} notes")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
