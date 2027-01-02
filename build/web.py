"""Website page rendering: note pages, exercises, scope folds, branch pages,
prerequisite graphs and the PDF page. make_site.py calls setup() once,
then these page functions; shared logic lives in the model and its helpers
(outline, refs, filters, transforms, summaries, tikz)."""

from __future__ import annotations

import functools
import os
import re
import html
import json
import math
import textwrap
from pathlib import Path

import yaml
from dataclasses import dataclass
from types import SimpleNamespace
from typing import Callable

import anim_data
import graphs
import papers as papers_mod
import reader
import summaries
import kinds
import numbering
import outline
import tikz
import refs
import relations
import resources
from transforms import (add_example_levels, caption_figures, fix_claims, show_animations, level_badge, title_blocks,
                        wrap_plain_ids)
from model import (MATH, RAW, REF, ROOT, Coding, LearningPath, Note, Repo, divs_in, fence_for, top_level_divs)

SITE = Path(os.environ.get("STUDY_SITE") or ROOT / "site").resolve()   # tests write elsewhere
OUT_NOTES = SITE / "notes"
OUT_COURSES = SITE / "courses"
OUT_PARTS = SITE / "parts"
TIKZ = SITE / "tikz"

REPO: Repo
RESOLVER: refs.Resolver
NUMBERING: numbering.Numbering
GRAPH: relations.Graph
SVGS: dict[str, str | None] = {}   # drawing source -> compiled SVG file name


def setup(repo: Repo) -> Repo:
    """Prepare the page functions for one build."""
    global REPO, RESOLVER, NUMBERING, GRAPH
    REPO = repo
    RESOLVER = refs.Resolver(repo)
    NUMBERING = numbering.build(repo)
    GRAPH = relations.Graph(repo)
    SVGS.clear()
    BANK_LINKS.clear()
    for c in repo.courses:
        for num, banks in repo.bank_chapters(c).items():
            count: dict[str, int] = {}
            for b in banks:
                for p in b.problems:
                    for t in set(str(p.attrs.get("practises", "")).split()):
                        count[t] = count.get(t, 0) + 1
            for t, k in count.items():
                BANK_LINKS.setdefault(t, []).append((c.id, c.code, num, k))
    return repo


BANK_LINKS: dict[str, list[tuple[str, str, int, int]]] = {}   # note id -> (course, code, chapter, count)


def page_url(nid: str) -> str:
    """Links are written as .html, not .qmd: Quarto converts a .qmd link only when
    it renders the target too, and the CI renders only the pages that changed."""
    return f"/notes/{nid}.html"


def library_url(rid: str) -> str:
    """A resource's page in the Library (SPEC §17.12.7)."""
    return f"/library/{rid[len('res-'):]}.html"


def project_url(pid: str) -> str:
    """A project's page (SPEC §17.13.5)."""
    return f"/projects/{pid[len('prj-'):]}/index.html"


def paper_url(pid: str) -> str:
    """A paper note's page (SPEC §17.16.6)."""
    return f"/papers/{pid[len('pap-'):]}/index.html"


def paper_page_url(res, node: str = "") -> str:
    """A paper's page (paper note and/or reader, SPEC §17.16.11 item 4), at a
    node's Sections view when `node` is given."""
    return f"/papers/{res.slug}/index.html" + (f"#sections/{node}" if node else "")


def has_paper_page(res) -> bool:
    """A paper gets a page when it has a paper note or a reader (§17.16.11 item 4)."""
    return res.kind == "paper" and (reader.has_reader(res) or any(p.about == res.id for p in REPO.papers.values()))


# ---------------------------------------------------------------- TikZ -> SVG
def num(number: str, nid: str) -> str:
    """A number on the website, marked with its note so the course filter can
    show the course's number instead (site/_assets/filter.html)."""
    return f'[{number}]{{.num data-note="{nid}"}}'


def anchor(block_id: str) -> str:
    return f'<span id="{block_id}" class="anchor"></span>'


def doc_title(d) -> str:
    """Title of a documentation-style block (kinds.Kind.doc), SPEC §5, on a line
    of its own: the name, set as code for a command."""
    k = kinds.of(d.id)
    name = d.name or (k.word if k else "")
    if k and k.prefix == "cmd":
        return f"[`{name}`]{{.doc-title}}\n\n"
    return f"[{name}]{{.doc-title}}\n\n"


def block_title(d, holder) -> str:
    """'Theorem 8.1.2 (Name)' in Quarto's title style."""
    k = kinds.of(d.id)
    if k and k.doc:
        return doc_title(d)
    n = NUMBERING.block(d.id)
    inner = f"{k.word if k else ''} {num(n, holder.id)}" if n else (k.word if k else "")
    if d.name:
        inner += f" ({d.name})"
    return f"[**{inner}**]{{.theorem-title}}"


def figure_label(d, holder) -> str:
    """'Figure 4.22.1:' in front of a caption, a link to the figure itself."""
    n = NUMBERING.block(d.id)
    return f"[**Figure {num(n, holder.id)}:**](#{d.id}){{.fig-label}} " if n else ""


def link_for(ref: str, here) -> str:
    """An @-reference as a link with its numbered label (numbering.label);
    unknown targets stay as written (check.py reports them)."""
    rr = RESOLVER.resource_of(ref)
    if rr:                                   # resources and their nodes live in the Library
        res, _ = rr
        if ref == res.id and has_paper_page(res):          # papers on their own page (§17.16.11 item 5)
            return f"[{res.label(ref)}]({paper_page_url(res)})"
        if ref != res.id and reader.has_reader(res):
            return f"[{res.label(ref)}]({paper_page_url(res, ref)})"
        return f"[{res.label(ref)}]({library_url(res.id)}{'' if ref == res.id else '#' + ref})"
    prj = REPO.projects.get(ref)
    if prj:                                  # projects are unnumbered, shown by title (SPEC §17.13.5)
        return f"[{prj.title}]({project_url(prj.id)})" if SHOW_PROJECTS else prj.title
    pap = REPO.papers.get(ref)
    if pap:                                  # paper notes too (SPEC §17.16.6)
        return f"[{pap.title}]({paper_url(pap.id)})"
    if ref in REPO.notes:                    # a whole note, by its title (e.g. a node's covers)
        return f"[{REPO.notes[ref].display_title}]({page_url(ref)})"
    t = RESOLVER.find(ref)
    if t is None:
        return "@" + ref
    if t.is_note:
        return f"[{RESOLVER.describe(t)}]({page_url(t.note.id)})"
    label = NUMBERING.label(ref, t.note, here, num) if NUMBERING.block(ref) or (t.kind and t.kind.prefix == "prob") \
        else RESOLVER.describe(t)
    if ref in here.blocks:
        return f"[{label}](#{ref})"
    # synthesis problems have no page of their own; they are on the branch summary
    url = page_url(t.note.id) if t.note.id in REPO.notes else f"/notes/{t.note.branch}/summary.html"
    return f"[{label}]({url}#{ref})"


DIV_LINE = re.compile(r"^[ \t]*:{3,}[ \t]*\{.*$", re.M)


def link_refs(text: str, here) -> str:
    """Turn @-references into links, except inside maths, where a Markdown link
    would show as raw text: there the reference becomes its plain title
    (check.py reports such references as errors). In the opening line of a div
    (name="Proof of @thm-x") the quotes of the link are escaped: they would end
    the attribute, and the div would show as text."""
    heads = [m.span() for m in DIV_LINE.finditer(text)]

    def links(start: int, end: int) -> str:
        def link(r: re.Match) -> str:
            s = link_for(r.group(1), here)
            at = start + r.start()
            return s.replace('"', '\\"') if any(a <= at < b for a, b in heads) else s
        return REF.sub(link, text[start:end])

    out, last = [], 0
    for m in MATH.finditer(text):
        out.append(links(last, m.start()))
        out.append(REF.sub(lambda r: RESOLVER.title(r.group(1)), m.group(0)))
        last = m.end()
    out.append(links(last, len(text)))
    return "".join(out)


def editable(note: Note) -> bool:
    """A public note of this repository: the online review may change its status
    and its solutions (SPEC §6.2 item 7); private and bank notes never."""
    return note.visibility == "public" and not note.bank and note.dir.startswith("notes/")


def render_problems(note: Note, courses_of=None, keep=None, table: bool = False) -> str:
    """Exercises of a note (or review folder) with collapsed solutions.
    courses_of(pid) -> course ids (default: the note's scope); keep(pid) -> bool
    drops problems (used by course summaries). Exercises are numbered 1, 2, 3 on the
    page; synthesis problems are Review 8.1, 8.2 (numbering.py). table=True puts a
    problem table above the cards when there are at least three (note pages)."""
    courses_of = courses_of or (lambda pid: REPO.block_courses(note, pid))
    sols = {a.get("for"): body for a, body in top_level_divs(note.solutions) if "solution" in a["classes"]}
    draft = {a.get("for") for a, _ in top_level_divs(note.solutions)
             if "solution" in a["classes"] and a.get("status") == "draft"}
    out = []
    rows = []
    num = 0
    for a, body in top_level_divs(note.exercises):
        if "problem" not in a["classes"]:
            continue
        pid = a["id"]
        num += 1                      # exercises are numbered 1, 2, 3, ... on each page
        if keep and not keep(pid):
            continue
        src = a.get("source", "")
        src_label = REPO.sources.label(src) if src else ""
        if REPO.sources.url(src):        # a handout cited by its node id links to the handout (SPEC §6.4)
            src_label = f"[{src_label}]({REPO.sources.url(src)})"
        f = fence_for(body)
        badge = level_badge(a.get("level"))
        is_review = note in REPO.reviews.values()
        word = NUMBERING.exercise_word(note)
        shown = NUMBERING.exercise(note, pid, on_page=True) if is_review else str(num)
        if src_label:                 # a hover card shows the cited node (hover-card.html, sources.json)
            src_label = f'[{src_label}]{{.src-key data-src="{src}"}}'
        side = src_label
        coding = note.coding.get(pid)
        if coding:                    # statement, starter, tests (SPEC §6.4); runnable.html adds the editor
            badge += "[Code]{.code-badge}"
            body = coding_body(coding)
        name, body = lead_in(body)    # the bold lead-in of a statement is its name, shown in the title strip
        named = f"[{name}]{{.problem-name}}" if name else ""
        group = [f"{f} {{#{pid} .problem}}\n[{word} {shown}]{{.problem-title}}{named}"
                 f"[{side}]{{.problem-source}}{badge}\n\n{body.strip()}\n{f}\n"]
        if a.get("solution") == "withheld":
            state = "withheld"
            group.append('[[]{.bi .bi-lock}Solution]{.sol-none .sol-withheld}\n')
        elif sols.get(pid, "").strip():   # empty TODO stubs are not shown
            state = "draft" if pid in draft else "solved"
            sb = sols[pid]
            f2 = fence_for(sb)
            cls = " .sol-draft" if state == "draft" else ""
            group.append(f'{f2} {{.callout-tip .sol-toggle{cls} collapse="true" appearance="simple" title="Solution"}}\n'
                         f"{sb.strip()}\n{f2}\n")
        else:
            state = "none"
            group.append("[Solution]{.sol-none}\n")
        rows.append((pid, f"{word} {shown}", name, src, REPO.sources.label(src) if src else "",
                     "code" if coding else "written", state))
        inner = "\n".join(group)
        fo = fence_for(inner)
        cs = " ".join(courses_of(pid))
        lv = a.get("level", "")
        kind = ('data-kind="code"' + (f' data-lang="{coding.lang}"' if coding.lang != "python" else "")
                + f' data-packages="{",".join(coding.packages)}"' if coding else 'data-kind="written"')
        res = REPO.sources.resolve(src) if src else None     # the exercise filter groups by resource
        rid = res.resource if res else ""
        rlabel = REPO.resources[rid].title.replace('"', "'") if rid in REPO.resources else "Other"
        year = REPO.resources[rid].year_of(res.node) if res and rid in REPO.resources else ""
        ydata = f' data-year="{year}"' if year else ""          # Year facet (SPEC §17.15.7)
        if note.bank:                                            # bank facets (SPEC §17.15.10)
            ydata += bank_data(a, res)
        if editable(note):                                       # online review (review.html, SPEC §6.2)
            ydata += f' data-file="{note.dir}/solution.md"'
        out.append(f'{fo} {{.problem-group data-courses="{cs}" data-item="{pid}" data-level="{lv}" {kind} '
                   f'data-source="{rid}" data-source-label="{rlabel}"{ydata}}}\n'
                   f'{inner}\n{fo}\n')
    if table and len(rows) >= 3:
        out.insert(0, problem_table(rows))
    return "\n".join(out)


LEAD_IN = re.compile(r"\A\s*\*\*([^*\n]{1,90}?)\*\*([.:])?[ \t]*\n?")


def lead_in(body: str) -> tuple[str, str]:
    """The bold lead-in of a problem statement (**Twin Primes.** ...) as its name,
    and the statement without it. Part labels such as **(a)** are not names."""
    m = LEAD_IN.match(body)
    if not m or m.group(1).lstrip().startswith("("):
        return "", body
    return m.group(1).strip().rstrip(".:").strip(), body[m.end():]


SOL_CELL = {"draft": "[Draft]{.sol-pill .sol-pill-draft}", "solved": "[Solution]{.sol-pill .sol-pill-done}",
            "withheld": "[]{.bi .bi-lock .sol-pill-none}", "none": "[–]{.sol-pill-none}"}


def problem_table(rows: list) -> str:
    """The problem table above the exercise cards of a note page, after the USACO
    Guide's problem tables: progress dot, source, name, kind, solution state. A row
    links to its card (doc-blocks.html makes the whole row a target)."""
    def cell(x: str) -> str:
        return x.replace("|", "\\|")
    lines = ["| | Source | Problem | Kind | Solution |", "|:-|:-|:-|:-|:-|"]
    for pid, shown, name, src, label, kind, state in rows:
        source = f'[{cell(label)}]{{.src-key data-src="{src}"}}' if label else ""
        lines.append(f'| []{{.pg-dot data-item="{pid}"}} | {source} | [{cell(name or shown)}](#{pid}) '
                     f'| [{kind.capitalize()}]{{.kind-pill .kind-{kind}}} | {SOL_CELL[state]} |')
    return "::: {.problem-table}\n" + "\n".join(lines) + "\n:::\n"


def bank_data(a: dict, res) -> str:
    """Data attributes of a bank problem for the 题库 page filters: problem type,
    set (the kind of its source node: exercises, review, paper) and the notes it
    practises, with their labels."""
    def q(x: str) -> str:
        return x.replace('"', "'").replace("|", "/")
    out = ""
    pt = REPO.problem_types.get(a.get("type", ""))
    if pt:
        out += f' data-ptype="{pt.id}" data-ptype-label="{q(pt.title_zh)} ({q(pt.title)})"'
    r = REPO.resources.get(res.resource) if res else None
    node = r.nodes.get(res.node) if r and res else None
    if node and node.kind:
        out += f' data-set="{node.kind}"'
    topics = [t for t in str(a.get("practises", "")).split() if t in REPO.notes]
    if topics:
        out += (f' data-topics="{" ".join(topics)}"'
                f' data-topic-labels="{"|".join(q(REPO.notes[t].display_title) for t in topics)}"')
    return out


def bank_page(c, chap, banks: list) -> str:
    """One course chapter's 题库 page (SPEC §17.15.10): its bank folders in
    textbook order, one section each, with the exercise filter bar."""
    title = f"题库 · {c.code} Chapter {chap['num']}" + (f" · {chap['title']}" if chap["title"] else "")
    lines = ["---", yaml.safe_dump({"title": title}, allow_unicode=True).strip(), "---", "",
             "[Textbook exercises, review exercises and past papers for this chapter, for choosing "
             "problems for handouts. Private build only.]{.note-meta}", ""]
    for b in banks:
        found = REPO.bank_node(b)
        heading = found[0].label(found[1].id) if found else b.id
        lines += [f"## {heading}", "", transform(render_problems(b, courses_of=lambda pid: []), b), ""]
    return "\n".join(lines) + "\n"


def bank_url(cid: str, num) -> str:
    return f"/courses/{cid}/bank-{num}.html"


def coding_body(c: Coding) -> str:
    """A coding exercise on the website: the statement, then the starter and the
    tests in marked divs that site/_assets/runnable.html turns into an editor
    (Python) or a read-only view with the tests folded (C and Bash, SPEC §6.4 items 10, 11)."""
    starter = f"```{c.lang}\n{c.starter}\n```"
    tests = f"```{c.lang}\n{c.tests}\n```"
    return (f"{c.statement}\n\n::: {{.coding-starter}}\n{starter}\n:::\n\n"
            f"::: {{.coding-tests}}\n{tests}\n:::\n")


def wrap_scope(text: str, note: Note) -> str:
    """Wrap each top-level block (with the proof after it) whose course scope
    differs from its note's, so the course filter can fold it (SPEC §13.5).
    data-courses lists the courses whose scope includes the block."""
    page = REPO.note_courses(note)
    if not page:
        return text
    lines = text.split("\n")
    units: list[list] = []   # [scope id, first line, last line, label]
    for d in divs_in(text):
        if d.depth:
            continue
        if d.has("proof") and not d.has("remark") and units:
            units[-1][2] = d.end - 1
            continue
        word = kinds.word(d.id)
        label = f"{word}: {d.name}" if word and d.name else word
        units.append([d.id, d.line - 1, d.end - 1, label])
    for bid, i, j, label in reversed(units):
        if bid is None:
            continue
        cs = REPO.block_courses(note, bid)
        if cs == page:
            continue
        inner = "\n".join(lines[i:j + 1])
        f = fence_for(inner)
        lab = label.replace('"', "&quot;")
        kind = bid.split("-", 1)[0]
        lines[i:j + 1] = [f'{f} {{.scope-block data-courses="{" ".join(cs)}" data-kind="{kind}" data-label="{lab}"}}'] + \
            lines[i:j + 1] + [f]
    return "\n".join(lines)




def transform(body: str, here) -> str:
    """Turn note Markdown into page Markdown: drawings, plain ids, claims,
    example levels and @-references. `here` is the page's note (or any object
    with `blocks`, for pages that own no blocks)."""
    def raw_sub(m):
        ind = m.group(1)
        if tikz.is_algorithm(m.group(2)):
            # algorithms are typeset in the browser by pseudocode.js (site/_assets/pseudocode.html)
            src = html.escape(textwrap.dedent(m.group(2)), quote=False)
            return "\n".join(ind + l for l in ["```{=html}", f'<pre class="pseudocode">{src}</pre>', "```"])
        code = textwrap.dedent(m.group(2))
        name = SVGS.get(code)
        if name:   # day and night SVGs; styles.css shows the one for the theme
            w, h = tikz.svg_size(name, TIKZ)
            size = f'width={w}px height={h}px loading="lazy"'
            inner = (f'![](/tikz/{name}){{.tikz-day {size}}}'
                     f'![](/tikz/{tikz.dark_name(name)}){{.tikz-night {size}}}')
        else:
            inner = "*(Figure available in the PDF version.)*"
        # the LaTeX source, for copy-with-TeX (site/_assets/copy-tex.html)
        src = html.escape(code, quote=True).replace("\n", "&#10;")
        return "\n".join(ind + l for l in ["::: {.tikz-figure}", inner, "",
                                           "```{=html}", f'<span class="tikz-src" hidden data-tex="{src}"></span>', "```",
                                           ":::"])
    body = add_example_levels(show_animations(body, anim_player))
    if getattr(here, "id", None) in REPO.notes:          # numbered titles and captions (numbering.py)
        body = title_blocks(body, lambda d: block_title(d, here), anchor)
        body = caption_figures(body, lambda d: figure_label(d, here), anchor, top=True)
    body = RAW.sub(raw_sub, body)
    body = wrap_plain_ids(body)
    body = fix_claims(body)
    return link_refs(body, here)


def anim_player(block_id: str) -> list[str] | None:
    """The player of a built animation (SPEC §18.5): poster and key frames in
    both themes, the markup anim/src/player/player.ts mounts on. Image paths are
    relative to site/anim/frames/<id>/; site/_assets/anim.html resolves them and
    loads the player when it scrolls into view."""
    figs = anim_data.key_frames(block_id)
    if not figs:
        return None
    esc = lambda s: html.escape(s, quote=True)
    wh = anim_data.frame_size(block_id, figs[0]["file"])
    size = f' width="{wh[0]}" height="{wh[1]}"' if wh else ""
    imgs = lambda cls, f: "".join(f'<img class="{cls}k-{t}" data-src="{t}/{f}"{size} alt="">'
                                  for t in ("light", "dark"))
    keys = "".join(f'<li><button data-frame="{f["frame"]}"><span class="anim-k-p">{imgs("", f["file"])}</span><span class="anim-k-t">{esc(f["title"])}</span>'
                   f'<span class="anim-k-c">{esc(f["caption"])}</span></button></li>' for f in figs)
    # the canvas is cropped to the drawing: the scene's title, narration and pseudocode column are HTML (player.css)
    sp = anim_data.split(block_id)
    attrs = f' class="anim anim-cropped" style="--split:{sp}"' if sp else ' class="anim"'
    pair = anim_data.partner(block_id)
    if pair:
        attrs += f' data-compare="{esc(pair[0])}" data-compare-by="{esc(pair[1])}"'
    return ["```{=html}",
            f'<div{attrs} data-anim="{esc(block_id)}" tabindex="0"><div class="anim-stage"><div class="anim-view">'
            f'<div class="anim-screen">{imgs("anim-poster ", figs[0]["file"])}</div><p class="anim-say"></p><div class="anim-code"></div></div>'
            f'<div class="anim-bar"></div></div>'
            f'<ol class="anim-keys">{keys}</ol></div>',
            "```"]


def at(eid: str) -> str:
    """An @-reference to any entity: blocks by id, notes by their sec- label."""
    n = REPO.notes.get(eid)
    return "@" + (n.sec_label if n else eid)


def note_relations(note: Note) -> list[tuple[str, list[str]]]:
    """Typed relationships written at the note itself (not requires, shown as
    Prerequisites), grouped by type in registry order."""
    out = []
    links = [l for l in GRAPH.outgoing(note.id) if l.name != "requires"]
    for name in GRAPH.types:
        targets = [l.other for l in links if l.name == name]
        if targets:
            out.append((name, targets))
    return out


def source_chips(note: Note) -> list[str]:
    """The note's sources as one line of links to their Library pages, each named as
    the exercises name it ("18.06 L22"); a key that resolves to no public resource stays as written."""
    out = []
    for key in note.front.get("sources") or []:
        hit = REPO.sources.resolve(key)
        page = f"{library_url(hit.resource)}#{hit.node}" if hit and hit.resource in REPO.resources else ""
        name = f"[{REPO.sources.label(key)}]({page})" if page else f"[`{key}`]"
        out.append(f'{name}{{.src-key data-src="{key}"}}')
    return [" ".join(out)] if out else []


def connections(note: Note) -> str:
    """The page's closing "Connections" section (SPEC §17.6): the notes this one
    leads to, relationships of the note and its blocks (both directions),
    references from other pages, and the note's sources. Derived from
    relations.Graph; written as @-references, so labels follow numbering and the
    course filter."""
    def label(eid: str) -> str:
        return "This topic" if eid == note.id else at(eid)
    rel_rows, ref_rows, applied_rows, introduced_rows = [], [], [], []
    seen_above = {r.node.id for r in recordings(note)}          # the lectures in the preview at the top
    for word, targets in note_relations(note):
        rel_rows.append(f"- {label(note.id)} *{word}* " + ", ".join(at(x) for x in targets))
    for eid in relations.page_entities(note):
        if eid != note.id:                                     # the note's own are above, one line per type
            for l in GRAPH.outgoing(eid):
                rel_rows.append(f"- {label(eid)} *{GRAPH.word(l, True)}* {at(l.other)}")
        for l in GRAPH.incoming(eid):
            if l.name == "requires":                           # shown as "Leads to"
                continue
            if l.name == "practises":                          # a count link under the title instead
                continue
            if l.name == "applies":                            # its own group (SPEC §17.13.4)
                applied_rows.append(f"- {label(eid)} ← {at(l.other)}")
                continue
            if l.name == "introduces":                         # its own group (SPEC §17.16.6 item 4)
                introduced_rows.append(f"- {label(eid)} ← {at(l.other)}")
                continue
            if l.name == "covers" and eid == note.id and l.other in seen_above:
                continue
            rel_rows.append(f"- {label(eid)} *{GRAPH.word(l, False)}* {at(l.other)}")
        sources: list[str] = []
        for l in GRAPH.referenced_by.get(eid, []):
            src = l.other if l.other in REPO.entities else l.holder
            if l.holder.startswith("bank/"):                   # bank pages are not linked from notes
                continue
            if src not in sources:
                sources.append(src)
        if sources:
            ref_rows.append(f"- {label(eid)} ← " + ", ".join(at(s) for s in sources))
    leads = [f"[{REPO.notes[r].display_title}]({page_url(r)}){{.nm-note}}" for r in REPO.dependents(note.id)]
    groups = [("Leads to", [" ".join(leads)] if leads else []), ("Relationships", rel_rows), ("Introduced in", introduced_rows),
              ("Applied in", applied_rows), ("Referenced by", ref_rows), ("Sources", source_chips(note))]
    if not any(rows for _, rows in groups):
        return ""
    out = ["## Connections", "", "::: {.connections}"]
    for word, rows in groups:
        if rows:
            out += ["::: {.cn-group}", f"**{word}**", ""] + rows + [":::", ""]
    return "\n".join(out + [":::"])


# ---------- recordings of lectures (SPEC §17.12.7 item 7) ----------

def watch_url(video: dict, second: int = 0) -> str:
    """Where a recording is watched: YouTube at the second, else the lecture's own page."""
    if video.get("youtube"):
        return f"https://www.youtube.com/watch?v={video['youtube']}" + (f"&t={second}s" if second else "")
    return str(video.get("page", ""))


def lecture_page(video: dict) -> str:
    """The lecture's own page, else YouTube."""
    return str(video.get("page") or watch_url(video))


def recordings(note: Note) -> list[SimpleNamespace]:
    """The recorded lectures that teach this note, one entry per lecture: those that cover the note
    first, then those that cover only some of its blocks (the earliest one is taken)."""
    of_node: dict[str, SimpleNamespace] = {}
    for eid in relations.page_entities(note):                 # the note, then its blocks
        for l in GRAPH.incoming(eid):
            res = REPO.resources.get(getattr(REPO.entities.get(l.other), "holder", ""))
            node = res.nodes.get(l.other) if res else None
            if l.name != "covers" or res is None or node is None or not node.extra.get("video"):
                continue
            start = (node.extra.get("starts") or {}).get(eid, 0)
            frame = (node.extra.get("frames") or {}).get(eid)
            old = of_node.get(node.id)
            if old and (old.eid == note.id or old.start <= start):
                continue
            of_node[node.id] = SimpleNamespace(res=res, node=node, eid=eid, start=start, frame=frame, video=node.extra["video"],
                                               label=res.short(res.locator(node.id)), title=node.title)
    return sorted(of_node.values(), key=lambda r: (r.eid != note.id, r.frame is None))


def note_video(note: Note) -> str:
    """The preview at the top of a note (site/_assets/video.html): the blackboard at the moment the lecture
    teaches it. A click on the picture plays the recording there; the lecture's name opens YouTube. A recording
    without a picture is only its name. Without scripts everything is a plain link."""
    e = html.escape
    page = f"notes/{note.id}.html"
    items = recordings(note)
    if not items:
        return ""

    def link(r, k: int) -> str:
        at_time = f", from {r.start // 60}:{r.start % 60:02d}" if r.start else ""
        name = note.blocks.get(r.eid)
        what = f" · {name}" if name and "$" not in name else ""     # a tooltip shows no formulas
        src = (f' data-src="{e(rel_href(page, "frames/" + resources.frame_name(r.node.id, r.frame)))}"' if r.frame is not None else "")
        yt = f' data-yt="{e(r.video["youtube"])}" data-t="{r.start}"' if r.video.get("youtube") else ""
        return (f'<a class="nv-name" href="{e(watch_url(r.video, r.start))}" target="_blank" rel="noopener"{yt}{src}'
                f' title="{e(r.title + what + at_time)}"{" aria-current=" + chr(34) + "true" + chr(34) if k == 0 and src else ""}>'
                + ("" if src else '<i class="bi bi-play-btn" aria-hidden="true"></i>') + f"{e(r.label)}</a>")

    first = items[0]
    screen = ""
    if first.frame is not None:
        img = rel_href(page, "frames/" + resources.frame_name(first.node.id, first.frame))
        screen = (f'<a class="nv-screen" href="{e(watch_url(first.video, first.start))}" target="_blank" rel="noopener" '
                  f'aria-label="{e(f"Play {first.label}: {first.title}")}"><img src="{e(img)}" alt="" width="640" height="360">'
                  '<i class="bi bi-play-fill" aria-hidden="true"></i></a>')
    names = "".join(link(r, k) for k, r in enumerate(items))
    return f'```{{=html}}\n<figure class="note-video{"" if screen else " nv-plain"}">{screen}<figcaption>{names}</figcaption></figure>\n```\n\n'


def lecture_strips(c) -> dict[int, str]:
    """For a course whose chapters are its lectures: chapter number -> the links to their recordings. A
    lecture without a chapter on the page (its notes stand elsewhere) goes with the chapter before it."""
    for res in REPO.resources.values():
        lectures = {res.locator(n.id): n for n in res.nodes.values() if n.kind == "lecture"}
        if (c.id in (res.meta.get("courses") or []) and res.legacy and res.legacy.prefix.rstrip("-") == c.source_prefix.rstrip("-")
                and all(str(ch["num"]) in lectures for ch in c.chapters) and any(n.extra.get("video") for n in lectures.values())):
            break
    else:
        return {}
    shown = [int(ch.num) for ch in outline.course(REPO, c).chapters]
    links: dict[int, list[str]] = {}
    for loc, n in lectures.items():
        if n.extra.get("video") and shown:
            chapter = max((x for x in shown if x <= int(loc)), default=shown[0])
            links.setdefault(chapter, []).append(f"[{ico('play-btn')} {res.short(loc)}]({lecture_page(n.extra['video'])})"
                                                 f'{{.lec-video target="_blank" rel="noopener" title="{html.escape(n.title)}"}}')
    return {ch: "[" + " ".join(ls) + "]{.lec-videos}" for ch, ls in links.items()}


# ---------- online practice problems (SPEC §17.12.7 item 6) ----------

def practice_nodes(target: str | None = None) -> list:
    """Online practice problems (resource nodes of kind `problem`) as
    (resource, node), all of them or those that practise `target`, easiest
    first, then by number."""
    out = []
    for res in REPO.resources.values():
        for n in res.nodes.values():
            if n.kind != "problem":
                continue
            if target is not None and not any(l.name == "practises" and l.other == target
                                              for l in GRAPH.outgoing(n.id)):
                continue
            out.append((res, n))
    rank = {d: i for i, d in enumerate(("easy", "medium", "hard"))}
    def key(rn):
        loc = rn[0].locator(rn[1].id)
        r = rn[1].extra.get("rating")
        if r is None:
            r = rn[1].extra.get("cf_rating")      # Codeforces: sorted by its rating, after the three-level judges
        if rn[0].meta.get("unrated"):      # by section, then the judge's own order (file order)
            return (9, 99, list(rn[0].nodes).index(rn[1].id), rn[1].title)
        return (rank.get(str(rn[1].extra.get("difficulty")), 9), r if isinstance(r, int) else 99,
                int(loc) if loc.isdigit() else 10**9, rn[1].title)
    return sorted(out, key=key)


CF_BANDS = ((1199, "le1199", "≤1199"),) + tuple(
    (hi, f"{hi - 199}-{hi}", f"{hi - 199}–{hi}") for hi in range(1399, 3000, 200)) + (
    (10**9, "3000-plus", "3000+"),)                  # Codeforces rating bands, 200 points each
RATING_BANDS = ((3, "0-3", "0–3"), (6, "4-6", "4–6"), (10, "7-10", "7–10"))   # a course's 0–10 rating (POJ)


def practice_facets(res, n) -> list[tuple[str, str, str]]:
    """The filter values of one practice problem as (group, value, chip label):
    difficulty, judge, named lists, the judge's section (USACO division, CSES
    section) and the Codeforces rating band. Cards carry them as `group:value`."""
    out = []
    d = n.extra.get("difficulty")
    if d:
        out.append(("diff", str(d), str(d).capitalize()))     # the judge's own label: only LeetCode has one
    slug = res.id.removeprefix("res-")
    out.append(("judge", slug, res.title))
    labels = {str(x["id"]): str(x["label"]) for x in res.meta.get("lists") or []}
    out += [("list", str(x), labels.get(str(x), str(x))) for x in n.extra.get("lists") or []]
    sec = res.nodes.get(n.parent) if n.parent else None
    if sec is not None and sec.kind == "section":
        out.append(("sec-" + slug, sec.id.removeprefix(res.id + "-"), sec.title))
    r = n.extra.get("cf_rating")
    if isinstance(r, int):
        out.append(next(("cf", v, lab) for top, v, lab in CF_BANDS if r <= top))
    r = n.extra.get("rating")
    if isinstance(r, int):
        out.append(next(("rating-" + slug, v, lab) for top, v, lab in RATING_BANDS if r <= top))
    return out


# the states of a problem in the words of the learning paths (checklist.html)
PRACTICE_MARKS = (("new", "New"), ("reviewing", "With help"), ("learned", "Alone"), ("mastered", "Mastered"))


def practice_cards(items: list, filter_bar: bool = False, grid: bool = True) -> str:
    """Cards linking out to online practice problems: number, official title,
    the site's difficulty; the whole card opens the problem in a new tab."""
    e = html.escape
    counts = {d: sum(1 for _, n in items if n.extra.get("difficulty") == d) for d in ("easy", "medium", "hard")}
    words = {"easy": "Easy", "medium": "Medium", "hard": "Hard"}
    dist = "".join(f'<span class="lc-dot lc-{d}">{counts[d]} {words[d]}</span>' for d in counts if counts[d])
    head = (f'<div class="lc-head"><span class="lc-total">{len(items)} problem{"s" if len(items) != 1 else ""}</span>'
            f'{dist}<span class="lc-progress"></span></div>')
    if filter_bar:                    # the Practice page: rows of words by group that filter every grid below
        groups: dict[str, dict[str, list]] = {}          # group -> value -> [label, count], in first-seen order
        names: dict[str, str] = {"diff": "Difficulty", "judge": "Judge", "list": "List", "cf": "Codeforces rating"}
        owners: dict[str, list[str]] = {}                # a judge's own scale -> the judges that use it
        for res, n in items:
            for g, v, lab in practice_facets(res, n):
                groups.setdefault(g, {}).setdefault(v, [lab, 0])[1] += 1
                if g not in ("judge", "list") and res.id.removeprefix("res-") not in owners.setdefault(g, []):
                    owners[g].append(res.id.removeprefix("res-"))
                if g.startswith("rating-"):
                    names.setdefault(g, f"{res.title} rating, 0–10 ({res.meta.get('rating_from')})")
                else:
                    names.setdefault(g, res.title)       # section rows are named after their judge
        order = {"diff": ("easy", "medium", "hard"), "cf": tuple(v for _, v, _ in CF_BANDS)}
        for g in groups:
            if g.startswith("rating-"):
                order[g] = tuple(v for _, v, _ in RATING_BANDS)
        def row(g: str, lead: str = "") -> str:
            vals = groups.get(g, {})
            keys = (sorted(vals, key=order[g].index) if g in order
                    else sorted(vals, key=lambda v: vals[v][0].lower()) if g == "judge" else list(vals))
            chips = "".join(f'<button type="button" class="lc-chip" data-g="{e(g)}" data-v="{e(v)}">{e(vals[v][0])} <b>{vals[v][1]}</b></button>' for v in keys)
            own = f' data-judges="{e(" ".join(owners[g]))}" hidden' if g in owners else ""      # shown with its judge
            return (f'<div class="lc-row" role="group" aria-label="{e(names[g])}"{own}>'
                    f'<span class="lc-row-label">{e(names[g])}</span><span class="lc-chips">{lead}{chips}</span></div>')
        sections = [g for g in groups if g not in ("diff", "judge", "list", "cf")]
        sections = [g for g in sections if g.startswith("rating-")] + [g for g in sections if not g.startswith("rating-")]
        marks = "".join(f'<button type="button" class="lc-chip" data-g="state" data-v="{s}"><i class="mk-i {s}" aria-hidden="true"></i>'
                        f'{lab} <b></b></button>' for s, lab in PRACTICE_MARKS)          # counted in the browser
        head = ('<div class="lc-filter">'
                + row("judge", f'<button type="button" class="lc-chip active" data-g="all">All <b>{len(items)}</b></button>')
                + f'<div class="lc-row lc-row-state" role="group" aria-label="Progress"><span class="lc-chips">{marks}</span></div>'
                + '</div><div class="lc-filter lc-filter-more">'
                + "".join(row(g) for g in ("list", "diff", *sections, "cf") if g in groups)
                + "</div>")
    if not grid:
        return "```{=html}\n" + head + "\n```"
    cards = []
    for res, n in items:
        d = str(n.extra.get("difficulty", ""))
        loc = res.locator(n.id)
        labels = {str(x["id"]): str(x["label"]) for x in res.meta.get("lists") or []}
        lids = [str(x) for x in n.extra.get("lists") or []]
        tags = "".join(f'<span class="lc-tag">{e(labels.get(x, x))}</span>' for x in lids)
        cards.append(                 # the title link covers the card; the progress mark sits above it
            f'<div class="lc-card lc-{d}" data-f="{e(" ".join(g + ":" + v for g, v, _ in practice_facets(res, n)))}" '
            f'data-item="{e(n.id)}" id="{e(n.id)}">'
            f'<span class="lc-top"><span class="lc-num">{"#" + e(loc) if loc else e(res.title)}</span>{tags}'
            + (f'<span class="lc-diff" title="{e(res.title)} difficulty">{words.get(d, d)}</span>' if d else "")
            + (f'<span class="lc-section">{e(res.nodes[n.parent].title)}</span>'
               if res.meta.get("unrated") and n.parent in res.nodes else "")
            + (f'<span class="lc-rating" title="Rating by {e(str(res.meta.get("rating_from", "")))}, 0 (easiest) to 10">'
               f'{n.extra["rating"]}/10</span>' if isinstance(n.extra.get("rating"), int) else "")
            + (f'<span class="lc-rating" title="Official Codeforces problem rating">{n.extra["cf_rating"]}</span>'
               if isinstance(n.extra.get("cf_rating"), int) else "")
            + '</span>'
            f'<a class="lc-title" href="{e(str(n.extra.get("url", "")))}" target="_blank" rel="noopener" '
            f'title="Open on {e(res.title)}">{e(n.title)}</a>'
            f'<span class="lc-foot"><span class="lc-mark-slot"></span><span class="lc-site">{e(res.title)}'
            f'<svg class="lc-ext" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3L5.5 10.5M11 9.5V13H3V5h3.5" '
            f'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            f'</span></span></div>')
    return ("```{=html}\n" + head + '<div class="lc-grid">' + "".join(cards) + "</div>\n```")


def build_page(note: Note, notes: dict[str, Note], owner: dict[str, str], svgs: dict[str, str | None]) -> str:
    body_text = wrap_scope(note.body.strip(), note)     # headings inside a note are not numbered
    parts = [body_text]
    if note.examples.strip():
        parts.append("## Examples\n\n" + wrap_scope(note.examples.strip(), note))
    if note.code.strip():
        parts.append("## Code\n\n" + wrap_scope(note.code.strip(), note))
    if note.exercises.strip():
        parts.append("## Exercises\n\n" + render_problems(note, table=True))
    practice = practice_nodes(note.id)
    if practice:
        parts.append("## Practice\n\n" + practice_cards(practice))
    conn = connections(note)
    if conn:
        parts.append(conn)
    body = transform("\n\n".join(parts), note)

    # what to know first, under the title: the direct prerequisites (progress.html adds their state). What
    # the note leads to and its sources close the page (connections); the status shows in the online review only
    meta = []
    reqs = [r for r in note.front.get("requires") or [] if r in notes]
    if reqs:
        meta += ["[Prerequisites]{.nm-label}"] + [f"[{notes[r].display_title}]({page_url(r)}){{.nm-note}}" for r in reqs]
    bank = BANK_LINKS.get(note.id)
    if bank:                                    # private build: count of bank problems (SPEC §17.15.10)
        meta += ["[题库]{.nm-label}"] + [f"[{code} Ch {num}: {k}]({bank_url(cid, num)}?topic={note.id}){{.nm-note}}"
                                       for cid, code, num, k in bank]
    front: dict[str, object] = {"title": note.display_title}
    if note.aliases:   # redirect pages at the old addresses of a moved note
        front["aliases"] = [f"/notes/{a}.html" for a in note.aliases]
    head = "---\n" + yaml.safe_dump(front, allow_unicode=True) + "---\n\n"
    review = (f' data-file="{note.dir}/note.md" data-status="{note.front.get("status", "")}"'
              if editable(note) else "")              # online review (review.html, SPEC §6.2)
    if meta or review:
        head += "[" + " ".join(meta) + "]{.note-meta" + review + "}\n\n"
    return head + note_video(note) + body + "\n"


def list_rows(members: list, exercises=None, desc=None, keys=None) -> list[str]:
    """The rows of a list of notes, the same on branch, part and course pages: number, title,
    exercise count (exercises(note), else all of the note's), then the course's own section
    numbers (keys(note)); desc(note) goes under the title. progress.html adds the state."""
    rows = []
    for n in members:
        nex = exercises(n) if exercises else len(n.problem_sources)
        rows.append(f"- [{n.num}]{{.toc-num}} [{n.title}]({page_url(n.id)})"
                    + (f' [{ico("pencil-square")} {nex}]{{.note-ex title="{nex} exercise{"s" if nex != 1 else ""}"}}' if nex else "")
                    + (f" [{keys(n)}]{{.note-keys}}" if keys and keys(n) else "")
                    + (f" [{desc(n)}]{{.toc-desc}}" if desc and desc(n) else ""))
    return rows


def summary_row(url: str, title: str = "Summary", icon: str = "card-checklist") -> str:
    """The closing row of such a list: the summary page of the branch or chapter."""
    return f"- [{ico(icon)}]{{.toc-num}} [{title}]({url}){{.toc-sum}}"


LIST_HEAD = ["::: {.list-head}", ":::", ""]     # progress.html: the next note to read and the progress over the page's lists


def list_front(title: str, toc: bool = True) -> list[str]:
    """The front matter of a page that is a list (a part, a branch, a course, Courses, Practice, Library,
    Papers): one wide column, laid out by site/_assets/lists.html; its contents open from the bar."""
    front = {"title": title, "body-classes": "lists", **({} if toc else {"toc": False})}
    return ["---", yaml.safe_dump(front, allow_unicode=True, sort_keys=False).strip(), "---", ""]


FIGURE_BOX = (420, 300)          # px: a drawing up to this size stays readable beside a list


def chapter_figure(members: list) -> list[str]:
    """The picture beside a chapter's list: the first drawing of its notes that is small enough and neither a
    strip nor a column. A link to the note it is from."""
    for n in members:
        for m in RAW.finditer(n.body + "\n" + n.examples):
            name = None if tikz.is_algorithm(m.group(2)) else SVGS.get(textwrap.dedent(m.group(2)))
            if not name:
                continue
            w, h = tikz.svg_size(name, TIKZ)
            if w <= FIGURE_BOX[0] and h <= FIGURE_BOX[1] and 0.5 <= w / h <= 3.2:
                size = f'width={w}px height={h}px loading="lazy"'
                return [f'[![](/tikz/{name}){{.tikz-day {size}}}![](/tikz/{tikz.dark_name(name)}){{.tikz-night {size}}}]'
                        f'({page_url(n.id)}){{.chap-fig aria-label="{plain(n.display_title).replace(chr(34), "")}"}}', ""]
    return []


def branch_page(bid: str, btitle: str, members: list, bnum: int) -> str:
    """The contents of one branch: at the left what it is about, with a drawing, at the right its notes."""
    desc = REPO.branch_desc.get(bid, "")
    def items(n) -> str:
        return " · ".join(n.key_items[:6]) + (" · …" if len(n.key_items) > 6 else "")
    side = ([f"[{desc}]{{.chap-desc}}", ""] if desc else []) + chapter_figure(members)
    lines = list_front(f"{bnum} {btitle}") + LIST_HEAD + ["::: {.chap}", *side, "::: {.branch-toc}", *list_rows(members, desc=items),
                                                          summary_row("summary.html"), ":::", "", ":::", ""]
    graph = dep_graph([n.id for n in members], f"notes/{bid}/index.html")
    if graph:
        lines += ["## Prerequisites", "", graph, ""]
    return "\n".join(lines)


def part_slug(title: str) -> str:
    """The slug of a part, from its title: its page is parts/<slug>.html and its
    node on the map is p-<slug>."""
    return "".join(c if c.isalnum() else "-" for c in title.lower())


def part_url(title: str) -> str:
    return f"parts/{part_slug(title)}.html"


def part_page(title: str, branches: list[tuple[str, str, list]], branch_num: dict[str, int]) -> str:
    """Overview of one part: every branch with its drawing and its numbered contents, then the
    prerequisite graph of all the part's notes. branches = (id, title, members)."""
    members = [n for _, _, ms in branches for n in ms]
    lines = list_front(title) + LIST_HEAD
    for bid, btitle, ms in branches:
        desc = REPO.branch_desc.get(bid, "")
        lines += [f"## [{branch_num[bid]}]{{.chap-n}} [{btitle}](/notes/{bid}/index.html)", ""]
        if desc:
            lines += [f"[{desc}]{{.chap-desc}}", ""]
        lines += chapter_figure(ms) + ["::: {.branch-toc}"] + list_rows(ms) + [":::", ""]
    graph = part_graph([n.id for n in members], part_url(title))
    if graph:
        lines += ["## Prerequisites", "", graph, ""]
    return "\n".join(lines)


def part_graph(ids: list[str], page: str) -> str:
    """The prerequisite graph of a whole part: like dep_graph (prerequisites from
    other parts faded), laid out as the map is (_map_place), so that a layer wider
    than six notes wraps onto further rows and the drawing fits the page."""
    outside = list(dict.fromkeys(r for n in ids for r in REPO.requires(n) if r not in ids))
    nodes = outside + list(ids)
    edges = [(r, n) for n in ids for r in REPO.requires(n) if r in nodes]
    if not edges:
        return ""
    W, H = graphs.NODE_W, graphs.NODE_H
    place, width, height = _map_place(nodes, edges, W, H, 24, 44, cap=6, bounded=True)
    curves = _map_curves(place, edges, W, H)
    label = {n: REPO.notes[n].display_title for n in nodes}
    href = {n: rel_href(page, f"notes/{n}.html") for n in nodes}
    svg = graphs.svg(nodes, edges, label, href, faded=set(outside), placed=(place, curves, width, height))
    raw = "```{=html}\n<div class=\"dep-graph-wrap part-graph\">\n" + svg + "\n</div>\n```"
    return f"::: {{.column-screen-inset-right}}\n{raw}\n:::"


def rel_href(from_page: str, to_page: str) -> str:
    """Relative link between two site pages (raw HTML is not rewritten by Quarto)."""
    import posixpath
    return posixpath.relpath(to_page, posixpath.dirname(from_page))


def source_cards(keys) -> dict:
    """The hover card of each cited source key (SPEC §17.6 item 6, hover-card.html):
    {"r": {resource id: [title, kind, Library page]},
     "k": {key: [label, resource id, node id, node path (titles, outermost first), web address]}}.
    The web address is the node's own, else the resource's, else "". Keys that
    resolve to no node are left out."""
    res_out: dict[str, list[str]] = {}
    key_out: dict[str, list] = {}
    for key in sorted(set(keys)):
        res = REPO.sources.resolve(key)
        if res is None:
            continue
        r = REPO.resources.get(res.resource)
        if r is None or res.node not in r.nodes:
            continue
        path, nid = [], res.node
        while nid in r.nodes:
            n = r.nodes[nid]
            loc = n.at.get(r.current, "")
            path.append(f"{loc} {n.title}".strip() if loc and loc != n.title else n.title)
            nid = n.parent
        if res.question is not None:      # "CS364A E2 Ex. 15" under "2 Exercise set 2": the "Ex. 15"
            label, short = REPO.sources.label(key), r.short(res.locator)
            path.insert(0, label[len(short):].strip() if label.startswith(short) else label)
        res_out.setdefault(r.id, [r.title, r.kind, library_url(r.id)])
        url = r.nodes[res.node].extra.get("url") or r.meta.get("url") or ""
        key_out[key] = [REPO.sources.label(key), r.id, res.node, path[::-1], str(url)]
    return {"r": res_out, "k": key_out}


def note_graph(ids: list[str]) -> dict:
    """The data of the per-note connection graph (site/graph.json, drawn by
    _assets/note-graph.html): the notes `ids`, the requires edges between them
    and the typed relationships between notes and blocks lifted to their notes
    (a block stands for the note it is in). Types come from meta/relations.yml:
    every type whose two ends are only notes or blocks, requires apart.
    req = [prerequisite, dependent]; rel = [source, target, type] (indices)."""
    idx = {n: k for k, n in enumerate(ids)}
    note_ends = {"notes", "blocks"}
    types = [t for t in GRAPH.types.values()
             if t.name != "requires" and (t.sources or t.between) <= note_ends and (t.targets or t.between) <= note_ends]
    tidx = {t.name: k for k, t in enumerate(types)}

    def note_of(eid: str) -> str | None:
        nid = eid if eid in REPO.notes else REPO.owner.get(eid)
        return nid if nid in idx else None

    req = [[idx[r], idx[n]] for n in ids for r in REPO.requires(n) if r in idx]
    rel, seen = [], set()
    for n in ids:
        for eid in relations.page_entities(REPO.notes[n]):
            for l in GRAPH.forward.get(eid, []):
                other = note_of(l.other)
                if l.name not in tidx or other is None or other == n:
                    continue
                key = (idx[n], idx[other], tidx[l.name])
                if key not in seen:
                    seen.add(key)
                    rel.append(list(key))
    return {"types": [[t.name, t.inverse, int(t.symmetric)] for t in types],
            "notes": ids, "req": req, "rel": rel}


def dep_graph(ids: list[str], page: str, with_outside: bool = True, across: bool = False) -> str:
    """Raw-HTML block with the prerequisite graph of the notes `ids`; their
    prerequisites outside `ids` are added faded when with_outside."""
    inside = list(ids)
    outside = []
    if with_outside:
        for n in ids:
            for r in REPO.requires(n):
                if r not in inside and r not in outside:
                    outside.append(r)
    nodes = outside + inside
    edges = [(r, n) for n in inside for r in REPO.requires(n) if r in nodes]
    if not edges and len(nodes) < 2:
        return ""
    notes = REPO.notes
    label = {n: notes[n].display_title for n in nodes}
    href = {n: rel_href(page, f"notes/{n}.html") for n in nodes}
    svg = graphs.svg(nodes, edges, label, href, faded=set(outside), across=across)
    raw = "```{=html}\n<div class=\"dep-graph-wrap\">\n" + svg + "\n</div>\n```"
    return f"::: {{.column-screen-inset-right}}\n{raw}\n:::" if across else raw


# ---------------------------------------------------------------- page registry
@dataclass
class Page:
    """A generated page outside the notes: its file under site/, its navbar
    text ('' = not in the navbar) and the function that writes its Markdown."""
    file: str
    nav: str
    render: Callable[[], str]


PAGES: list[Page] = []

# The coursework-projects feature (SPEC §17.13) is switched off for now: no Projects page, navbar entry, home
# link, course-page list or project pages. Data and references stay. Set STUDY_SHOW_PROJECTS=1 to bring it back.
SHOW_PROJECTS = os.environ.get("STUDY_SHOW_PROJECTS") == "1"


def page(file: str, nav: str = ""):
    """Register a generated page; the navbar follows the order of registration."""
    def register(fn: Callable[[], str]) -> Callable[[], str]:
        PAGES.append(Page(file, nav, fn))
        return fn
    return register


def _map_place(nodes: list[str], edges: list[tuple[str, str]], w: int, h: int, gx: int, gy: int,
               cap: int = 99, bounded: bool = False) -> tuple[dict[str, tuple[float, float]], float, float]:
    """Top-to-bottom layered drawing of a DAG for the map: layers from graphs.layout
    (longest path, barycentre ordering), then x positions pulled towards the mean of
    the neighbours while keeping the order and the gap; a layer wider than `cap`
    nodes wraps onto further rows; `bounded` keeps every row within the width of
    `cap` nodes. Returns {node: (x, y)} and the drawing's size."""
    pos = graphs.layout(nodes, edges)
    layers: dict[int, list[str]] = {}
    for n in sorted(nodes, key=lambda n: pos[n]):
        layers.setdefault(pos[n][0], []).append(n)
    rows: list[list[str]] = []
    for k in sorted(layers):
        for i in range(0, len(layers[k]), cap):
            rows.append(layers[k][i:i + cap])
    row_of = {n: r for r, row in enumerate(rows) for n in row}
    sep = w + gx
    x = {n: (i - (len(row) - 1) / 2) * sep for row in rows for i, n in enumerate(row)}
    preds = {n: [a for a, b in edges if b == n] for n in nodes}
    succs = {n: [b for a, b in edges if a == n] for n in nodes}
    for sweep in range(8):
        order = range(len(rows)) if sweep % 2 == 0 else range(len(rows) - 1, -1, -1)
        for r in order:
            row = rows[r]
            nb = preds if sweep % 2 == 0 else succs
            want = [(sum(x[m] for m in nb[n]) / len(nb[n])) if nb[n] else x[n] for n in row]
            fwd: list[float] = []
            back: list[float] = []
            for i, v in enumerate(want):
                fwd.append(max(v, fwd[-1] + sep) if i else v)
            for i in range(len(row) - 1, -1, -1):
                back.insert(0, min(want[i], back[0] - sep) if i < len(row) - 1 else want[i])
            for i, n in enumerate(row):
                x[n] = (fwd[i] + back[i]) / 2
            for i in range(1, len(row)):                      # the average can still overlap
                x[row[i]] = max(x[row[i]], x[row[i - 1]] + sep)
            if bounded:                                       # the i-th node keeps room for the others
                edge = (cap - 1) / 2 * sep
                for i, n in enumerate(row):
                    x[n] = min(max(x[n], -edge + i * sep), edge - (len(row) - 1 - i) * sep)
    lo = min(x.values())
    place = {n: (round(x[n] - lo, 1), float(row_of[n] * (h + gy))) for n in nodes}
    width = max(p[0] for p in place.values()) + w
    return place, width, len(rows) * (h + gy) - gy


def _map_curves(place: dict[str, tuple[float, float]], edges: list[tuple[str, str]], w: int, h: int) -> dict[tuple[str, str], str]:
    """SVG path of each edge: from the bottom of its source to the top of its target,
    the ends spread along the node's side in the order of the other end."""
    out_of: dict[str, list[str]] = {}
    into: dict[str, list[str]] = {}
    for a, b in edges:
        out_of.setdefault(a, []).append(b)
        into.setdefault(b, []).append(a)
    slot_out = {(a, b): (k + 1) / (len(bs) + 1) for a, bs in out_of.items()
                for k, b in enumerate(sorted(bs, key=lambda t: place[t][0]))}
    slot_in = {(a, b): (k + 1) / (len(as_) + 1) for b, as_ in into.items()
               for k, a in enumerate(sorted(as_, key=lambda t: place[t][0]))}
    d = {}
    for a, b in edges:
        x1 = place[a][0] + w * (0.15 + 0.7 * slot_out[(a, b)]); y1 = place[a][1] + h
        x2 = place[b][0] + w * (0.15 + 0.7 * slot_in[(a, b)]); y2 = place[b][1]
        m = max(22.0, min((y2 - y1) / 2, 110.0))
        d[(a, b)] = f"M{x1:.0f},{y1:.0f}C{x1:.0f},{y1 + m:.0f} {x2:.0f},{y2 - m:.0f} {x2:.0f},{y2:.0f}"
    return d


GRAPH_MIN = 2         # notes that need the other part, for a line of the graph of the parts
GRAPH_COLS = 7        # parts side by side
GRAPH_ROW = 82        # px from one row to the next
GRAPH_TOP = 24        # px from the top of a row to the middle of its nodes


def part_edges(titles: list[str]) -> dict[tuple[str, str], int]:
    """(part, part that builds on it): how many of the note-level `requires` say so."""
    part_of = {b: t for t, bs in REPO.parts for b, _ in bs if t in titles}
    weight: dict[tuple[str, str], int] = {}
    for n in REPO.topic_order():
        for r in REPO.requires(n):
            a, b = part_of.get(REPO.notes[r].branch), part_of.get(REPO.notes[n].branch)
            if a and b and a != b:
                weight[(a, b)] = weight.get((a, b), 0) + 1
    return weight


def part_places(titles: list[str], weight: dict[tuple[str, str], int]) -> tuple[dict[str, tuple[float, float]], float, list[tuple[str, str]]]:
    """The graph of the parts, the same on the home page and on the Map: the middle of each node (x in hundredths
    of a column, y in px), the width in the same unit, and the lines, one for each direct prerequisite."""
    strong = [e for e in graphs.acyclic(weight) if weight[e] >= GRAPH_MIN]
    place, _, _ = _map_place(titles, strong, 100, GRAPH_ROW, 0, 0, cap=GRAPH_COLS, bounded=True)
    width = max((x for x, _ in place.values()), default=0) + 100
    order = {t: i for i, t in enumerate(titles)}
    lines = sorted(graphs.reduction(titles, strong), key=lambda e: (order[e[0]], order[e[1]]))
    return {t: (x + 50, y + GRAPH_TOP) for t, (x, y) in place.items()}, width, lines


def _line(a: tuple[float, float], b: tuple[float, float]) -> str:
    """The line of the Map from the middle of one node to the middle of another."""
    (x, y), (u, v) = a, b
    m = (y + v) / 2 if y != v else y + GRAPH_ROW / 2          # side by side: a line hanging between them
    return f"M{x:.0f} {y:.0f}C{x:.0f} {m:.0f} {u:.0f} {m:.0f} {u:.0f} {v:.0f}"


@page("map.qmd", nav="Map")
def map_page() -> str:
    """Map of topics: the graph of the home page with its chapters. Everything the browser needs is emitted as
    JSON (nodes with their places, edges with their curves, the branches and notes of every part, branch-level
    edges for the graph of a part's chapters); site/_assets/map.html draws it and only pans, zooms and lights
    paths. Part-to-part edges are the note-level `requires` summed up; only the `core` ones, those of the home
    page, are always drawn."""
    fields = REPO.field_order()
    titles = [t for t, _ in REPO.parts]
    slug = {t: "p-" + part_slug(t) for t in titles}
    weight = part_edges(titles)
    at, width, core = part_places(titles, weight)
    COL, BW, BH = 180, 180, GRAPH_ROW + 8          # px of a column, and of the room of a chapter
    middle = {t: (x * COL / 100, y) for t, (x, y) in at.items()}

    all_branches = [bid for _, bs in REPO.parts for bid, _ in bs]
    bidx = {b: i for i, b in enumerate(all_branches)}
    bweight: dict[tuple[str, str], int] = {}
    for n in REPO.topic_order():
        for r in REPO.requires(n):
            a, b = REPO.notes[r].branch, REPO.notes[n].branch
            if a != b:
                bweight[(a, b)] = bweight.get((a, b), 0) + 1
    bdag = graphs.acyclic(bweight)
    rank = {b: p[0] for b, p in graphs.layout(all_branches, bdag).items()}
    parts, branches, drill = [], {}, {}
    chapters = dict(REPO.parts)
    for title in titles:
        ids = [b for b, _ in chapters[title]]
        ed = graphs.acyclic({(a, b): w for (a, b), w in bweight.items() if a in ids and b in ids})
        bp, bwid, bhei = _map_place(ids, ed, BW, BH, 0, 0, cap=5)
        mid = {b: (x + BW / 2, y + GRAPH_TOP) for b, (x, y) in bp.items()}
        drill[slug[title]] = {"w": round(bwid), "h": round(bhei),
                              "e": [[bidx[a], bidx[b], _line(mid[a], mid[b])] for a, b in graphs.reduction(ids, ed)]}
        for bid, btitle in chapters[title]:
            branches[bid] = {"i": bidx[bid], "t": btitle, "p": slug[title], "r": rank[bid],
                             "pos": [round(bp[bid][0]), round(bp[bid][1])],
                             "href": rel_href("map.html", f"notes/{bid}/index.html"),
                             "notes": [[n.id, n.display_title, rel_href("map.html", f"notes/{n.id}.html")] for n in REPO.branch_members(bid)]}
        parts.append({"id": slug[title], "t": title, "href": rel_href("map.html", part_url(title)),
                      "f": fields.index(field) if (field := REPO.part_field.get(title) or "") in fields else len(fields),
                      "x": round(middle[title][0] - COL / 2, 1), "y": middle[title][1] - GRAPH_TOP,
                      "b": ids})
    data = {"fields": fields, "size": [round(width * COL / 100), round(max((y for _, y in at.values()), default=0) + GRAPH_ROW - GRAPH_TOP)],
            "box": [COL, GRAPH_ROW, BW, BH, GRAPH_TOP], "parts": parts,
            "edges": [[slug[a], slug[b], weight[(a, b)], int((a, b) in core), _line(middle[a], middle[b])] for a, b in graphs.acyclic(weight)],
            "branches": branches, "drill": drill,
            "bedges": [[bidx[a], bidx[b]] for a, b in bdag]}
    payload = json.dumps(data, separators=(",", ":")).replace("</", "<\\/")
    body = ('<div class="tmap" id="tmap"><div class="tmap-fallback">Map of topics</div></div>\n'
            f'<script type="application/json" id="tmap-data">{payload}</script>')
    return ("---\ntitle: Map of topics\npage-layout: full\n---\n\n"
            "```{=html}\n" + body + "\n```\n")


# ---------------------------------------------------------------- Library (SPEC §17.12.7)
def _links(eids: list[str]) -> str:
    """Comma-separated links to entities, without repeats, in the given order."""
    seen: list[str] = []
    for e in eids:
        if e not in seen:
            seen.append(e)
    nowhere = SimpleNamespace(id=None, blocks={})
    return ", ".join(link_for(at(e)[1:], nowhere) for e in seen)


def node_links(eid: str) -> str:
    """What one resource or node is connected to, from the relationship graph:
    its relationships (covers, ...), the notes and problems citing it, and @
    references to it. Empty when it has none."""
    parts = []
    for name in GRAPH.types:
        out = [l.other for l in GRAPH.outgoing(eid) if l.name == name]
        if out:
            parts.append(f"{name.capitalize()}: " + _links(out))
    for name, t in GRAPH.types.items():
        inc = [l.other for l in GRAPH.incoming(eid) if l.name == name]
        if inc:
            parts.append(f"{t.inverse.capitalize()}: " + _links(inc))
    cited = [l.other for l in GRAPH.cited_by.get(eid, [])]
    if cited:
        parts.append("Cited by: " + _links(cited))
    refd = [l.other if l.other in REPO.entities else l.holder for l in GRAPH.referenced_by.get(eid, [])]
    if refd:
        parts.append("Referenced by: " + _links(refd))
    return " · ".join(parts)


# ---------------------------------------------------------------- Library (SPEC §17.12.7)
LIB_KINDS = {                      # resource kind -> (group title, icon); other kinds go to "Other"
    "textbook": ("Textbooks", "book"),
    "paper": ("Papers", "file-earmark-text"),
    "course-notes": ("Course notes", "journal-text"),
    "homework": ("Homework", "pencil-square"),
    "problem-set": ("Problem sets", "code-square"),
    "video": ("Videos", "play-btn"),
    "article": ("Articles", "newspaper"),
}
LIB_OTHER = ("Other", "collection")
REL_ICONS = {"covers": "journal-text", "practises": "code-square", "introduces": "lightbulb", "builds-on": "arrow-return-right"}


def lib_kind(res) -> tuple[str, str, str]:
    """(kind key, group title, icon) of a resource in the Library."""
    k = res.kind if res.kind in LIB_KINDS else "other"
    title, icon = LIB_KINDS.get(k, LIB_OTHER)
    return k, title, icon


def ico(name: str) -> str:
    return f'`<i class="bi bi-{name}" aria-hidden="true"></i>`{{=html}}'


def _note_of(eid: str) -> str:
    if eid in REPO.notes:
        return eid
    e = REPO.entities.get(eid)
    return getattr(e, "holder", "") or ""


def resource_field(res) -> str:
    """The field a resource belongs to: its courses' field (the first course's, in course
    order), else the field holding most of the notes it covers, introduces or practises,
    or that cite it; '' when none (a display grouping only)."""
    cs = [c for c in REPO.courses if c.id in (res.meta.get("courses") or [])]
    if cs:
        return cs[0].field
    part_of = {b: t for t, bs in REPO.parts for b, _ in bs}
    count: dict[str, int] = {}
    def tally(nid: str) -> None:
        n = REPO.notes.get(nid)
        f = REPO.part_field.get(part_of.get(n.branch, ""), "") if n else ""
        if isinstance(f, str) and f:
            count[f] = count.get(f, 0) + 1
    for src in [res.id, *res.nodes]:
        for l in GRAPH.outgoing(src):
            if l.name in ("covers", "introduces", "practises"):
                tally(_note_of(l.other))
        for l in GRAPH.cited_by.get(src, []):
            tally(l.holder if l.holder in REPO.notes else _note_of(l.other))
    ranked = REPO.field_order()
    return max(ranked, key=lambda f: (count.get(f, 0), -ranked.index(f))) if count else ""


def _link_parts(md: str) -> tuple[str, str]:
    """('label', 'url') of a Markdown link made by link_for; ('text', '') for anything else."""
    if md.startswith("[") and md.endswith(")") and "](" in md:
        label, _, url = md[1:-1].rpartition("](")
        return label, url
    return md, ""


def chip(eid: str, icon: str, kind: str = "") -> str:
    """One entity as a chip: icon and label, linking to it."""
    label, url = _link_parts(link_for(at(eid)[1:], SimpleNamespace(id=None, blocks={})))
    title = f' title="{kind}"' if kind else ""
    return f"[{ico(icon)} {label}]({url}){{.rn-chip{title}}}" if url else f"[{ico(icon)} {label}]{{.rn-chip{title}}}"


def _uniq(items: list[str]) -> list[str]:
    return list(dict.fromkeys(items))


def node_groups(eid: str) -> tuple[list[tuple[str, str, list[str]]], list[tuple[str, str]]]:
    """What one resource or node is connected to: ([(relationship, icon, targets)] for what it
    reaches, e.g. the notes it covers) and the entities that cite or refer to it or reach it."""
    out = []
    for name in GRAPH.types:
        ts = _uniq([l.other for l in GRAPH.outgoing(eid) if l.name == name])
        if ts:
            out.append((name.capitalize(), REL_ICONS.get(name, "link-45deg"), ts))
    back: list[tuple[str, str]] = []              # (how, entity): the inverse name, "Cited by", "Referenced by"
    for name, t in GRAPH.types.items():
        back += [(t.inverse.capitalize(), l.other) for l in GRAPH.incoming(eid) if l.name == name]
    back += [("Cited by", l.other) for l in GRAPH.cited_by.get(eid, [])]
    back += [("Referenced by", l.other if l.other in REPO.entities else l.holder) for l in GRAPH.referenced_by.get(eid, [])]
    return out, list(dict.fromkeys(back))


def reaches(res, nid: str) -> int:
    """How many different things a node and everything under it covers."""
    seen: set[str] = set()
    def walk(x: str) -> None:
        for name, _, ts in node_groups(x)[0]:
            seen.update(ts)
        for c in res.nodes[x].children:
            walk(c)
    walk(nid)
    return len(seen)


def res_counts(res) -> tuple[int, int, int]:
    """(parts, topics reached, citations) of a resource, for the Library."""
    seen: set[str] = set()
    cited = 0
    for n in [res.id, *res.nodes]:
        seen.update(t for _, _, ts in node_groups(n)[0] for t in ts)
        cited += len(GRAPH.cited_by.get(n, []))
    return len(res.nodes), len(seen), cited


def resource_page(res) -> str:
    """One resource: a header of chips, and its hierarchy as a tree of rows (collapsible where a
    node has parts) with, for each node, the notes it covers as chips and the notes and
    exercises that cite it behind a count. Derived from the resource model and the relationship
    graph, like the Connections sections of note pages."""
    _, kind_title, kind_icon = lib_kind(res)
    nparts, ntopics, ncited = res_counts(res)
    field = resource_field(res)
    courses = [c for c in REPO.courses if c.id in (res.meta.get("courses") or [])]
    head = [f"[{ico(kind_icon)} {res.kind.replace('-', ' ').capitalize() if res.kind else 'Resource'}]{{.res-chip}}"]
    if res.current:
        head.append(f"[edition {res.current}]{{.res-chip}}")
    if field:
        head.append(f'[`<span class="cf-dot" style="--fc:{field_colour(field)}"></span>`{{=html}} {field}]{{.res-chip}}')
    for n, icon, label in ((nparts, "list-nested", "parts"), (ntopics, "journal-text", "topics covered"),
                           (ncited, "quote", "citations")):
        if n:
            head.append(f'[{ico(icon)} {n}]{{.res-chip .res-count title="{n} {label}"}}')
    head += [f"[{ico('mortarboard')} {c.code}](/courses/{c.id}.html){{.res-chip}}" for c in courses]
    if res.status == "draft":
        head.append("[draft]{.res-chip .res-draft}")
    lines = ["---", yaml.safe_dump({"title": res.title}, allow_unicode=True).strip(), "---", "",
             "::: {.res-head}", " ".join(head), ":::", ""]
    own = []
    pap = paper_of(res.id)
    if pap:                                  # SPEC §17.16.6 item 5
        own.append(f"[{ico('journal-bookmark')} {pap.title}]({paper_url(pap.id)}){{.rn-chip title=\"Paper note\"}}")
    if reader.has_reader(res):               # SPEC §17.16.11 item 5
        own.append(f"[{ico('file-earmark-text')} Paper]({paper_page_url(res)}){{.rn-chip title=\"Full text and sections\"}}")
    groups, back = node_groups(res.id)
    for name, icon, ts in groups:
        own += [chip(t, icon, name) for t in ts]
    if own:
        lines += ["::: {.rn-links}", " ".join(own), ":::", ""]
    if back:
        lines += _cites(back)
    big = len(res.nodes) > 60
    if len(res.nodes) > 12:                  # find, open and close everything, only nodes with topics
        lines += ['```{=html}',
                  '<div class="rt-tools"><label class="rt-search"><i class="bi bi-search" aria-hidden="true"></i>'
                  '<input type="search" placeholder="Find" aria-label="Find a part by title" autocomplete="off" spellcheck="false"></label>'
                  '<button type="button" class="rt-btn" data-act="expand" title="Open all" aria-label="Open all"><i class="bi bi-arrows-expand"></i></button>'
                  '<button type="button" class="rt-btn" data-act="collapse" title="Close all" aria-label="Close all"><i class="bi bi-arrows-collapse"></i></button>'
                  '<button type="button" class="rt-btn" data-act="topics" title="Only parts with topics" aria-label="Only parts with topics" aria-pressed="false">'
                  '<i class="bi bi-funnel"></i></button></div>', '```', ""]

    def row(nid: str, count: int = 0) -> str:
        n = res.nodes[nid]
        loc = res.locator(nid)
        title = f"[{n.title}]({n.extra['url']}){{.rn-title}}" if n.extra.get("url") else f"[{n.title}]{{.rn-title}}"
        s = (f"[{loc}]{{.node-loc}} " if loc else "") + title + level_badge(n.extra.get("difficulty"))
        if n.extra.get("video"):
            s += f' [{ico("play-btn")}]({lecture_page(n.extra["video"])}){{.rn-video target="_blank" rel="noopener" title="Lecture video" aria-label="Lecture video"}}'
        if count:
            s += f' [{ico("journal-text")} {count}]{{.rn-count title="{count} topics covered inside"}}'
        return s

    def cites(nid: str) -> list[str]:
        return _cites(node_groups(nid)[1])

    def chips(nid: str) -> list[str]:
        cs = [chip(t, icon, name) for name, icon, ts in node_groups(nid)[0] for t in ts]
        return ["::: {.rn-links}", " ".join(cs), ":::", ""] if cs else []

    def node(nid: str, depth: int) -> None:
        n = res.nodes[nid]
        if not n.children:
            lines.extend([f"::: {{#{nid} .rn .rn-leaf}}", row(nid)] + [""] + chips(nid) + cites(nid) + [":::", ""])
            return
        inner = reaches(res, nid) - len(set(t for _, _, ts in node_groups(nid)[0] for t in ts))
        lines.extend([f'<details class="rn" id="{nid}"{"" if big and depth > 0 else " open"}>',
                      f"<summary>{row(nid, max(inner, 0))}</summary>", ""] + chips(nid) + cites(nid))
        for c in n.children:
            node(c, depth + 1)
        lines.extend(["</details>", ""])

    for root in res.roots:
        n = res.nodes[root]
        if n.children:
            loc = res.locator(root)
            lines.extend([f"## {loc + ' ' if loc else ''}{n.title} {{#{root}}}", ""] + chips(root) + cites(root))
            for c in n.children:
                node(c, 1)
        else:
            node(root, 0)
    return "\n".join(lines) + "\n"


def _cites(ents: list[tuple[str, str]]) -> list[str]:
    """Who cites a resource or node, refers to it or reaches it, as a count that opens the
    list (a native details); each chip's title says how."""
    if not ents:
        return []
    cs = " ".join(chip(e, "quote", how) for how, e in ents)
    return ['<details class="rn-cites">', f"<summary>{ico('quote')} {len(ents)}</summary>", "", cs, "", "</details>", ""]


def course_head(c) -> list[str]:
    """A course page's header: chips (institution, field and the Library resources the course
    uses), then the list head with the button that reads the notes in this course's order
    (site/_assets/filter.html)."""
    chips = []
    if c.institution:
        chips.append(f"[{ico('bank')} {c.institution}]{{.res-chip}}")
    if c.field:
        chips.append(f'[`<span class="cf-dot" style="--fc:{field_colour(c.field)}"></span>`{{=html}} {c.field}]{{.res-chip}}')
    for res in sorted(REPO.resources.values(), key=lambda r: r.title.lower()):
        if c.id in (res.meta.get("courses") or []):
            chips.append(f"[{ico(lib_kind(res)[2])} {res.title}]({library_url(res.id)}){{.res-chip}}")
    read = (f'`<button type="button" class="cf-read" data-course="{c.id}"><i class="bi bi-mortarboard" aria-hidden="true"></i> '
            f'Read in course order</button>`{{=html}}')
    return (["::: {.res-head .course-head}", " ".join(chips), ":::", ""] if chips else []) + ["::: {.list-head}", read, ":::", ""]


@page("library.qmd", nav="Library")
def library_page() -> str:
    """The Library: public resources (private ones only in a private build, SPEC §17.9): the types at the left,
    at the right a row per resource with the topics that use it; site/_assets/library.html narrows them by
    type, field and search."""
    e = html.escape
    items = [(lib_kind(res)[0], res, resource_field(res), res_counts(res)) for res in REPO.resources.values()]
    if not items:
        return "---\ntitle: Library\n---\n\n*No resources yet.*\n"
    fields = [f for f in REPO.field_order() if any(i[2] == f for i in items)]
    kinds = [k for k in [*LIB_KINDS, "other"] if any(i[0] == k for i in items)]
    name = {k: (LIB_KINDS.get(k) or LIB_OTHER)[0] for k in kinds}

    def tab(v: str, label: str, n: int) -> str:
        return f'<button type="button" class="lib-chip" data-g="field" data-v="{e(v)}">{e(label)} <b>{n}</b></button>'

    def entry(v: str, label: str, n: int) -> str:
        return f'<li><a href="#kind:{v}" data-v="{v}"><span>{e(label)}</span><small>{n}</small></a></li>'

    out = [*list_front("Library", toc=False), "```{=html}",
           '<div class="lib-tools"><div class="lib-chips" role="group" aria-label="Field">'
           + tab("", "All", len(items)) + "".join(tab(f, f, sum(1 for i in items if i[2] == f)) for f in fields)
           + '</div><label class="lib-search"><i class="bi bi-search" aria-hidden="true"></i>'
           '<input type="search" placeholder="Search" aria-label="Search the library" autocomplete="off" spellcheck="false">'
           '<button type="button" class="lib-clear" aria-label="Clear the search"><i class="bi bi-x-lg"></i></button></label></div>',
           "```", "", "::: {.prac}", "", "```{=html}",
           '<nav class="side side-one" aria-label="Type"><ul>' + entry("", "All", len(items))
           + "".join(entry(k, name[k], sum(1 for i in items if i[0] == k)) for k in kinds) + "</ul></nav>", "```", "", "::: {.lib-list}", ""]
    for k in kinds:
        group = sorted((i for i in items if i[0] == k),
                       key=lambda i: ((fields.index(i[2]) if i[2] in fields else len(fields)), i[1].title.lower()))
        out += [f"## {name[k]} {{.lib-group data-kind=\"{k}\"}}", "", "```{=html}", '<ul class="lib-rows">']
        for _, res, field, (_, ntopics, ncited) in group:
            courses = " ".join(c.code for c in REPO.courses if c.id in (res.meta.get("courses") or []))
            q = " ".join([res.title, courses, " ".join(map(str, res.meta.get("authors") or [])), field]).lower()
            nums = "".join(f'<small title="{n} {t}"><i class="bi bi-{i}" aria-hidden="true"></i>{n}</small>' if n else "<small></small>"
                           for n, i, t in ((ntopics, "journal-text", "topics covered"), (ncited, "quote", "citations")))
            out.append(f'<li class="lib-row" data-kind="{k}" data-field="{e(field)}" data-q="{e(q)}">'
                       f'<span class="cf-dot"{f" style={chr(34)}--fc:{field_colour(field)}{chr(34)} title={chr(34)}{e(field)}{chr(34)}" if field else ""}></span>'
                       f'<a class="lib-title" href="{library_url(res.id).lstrip("/")}">{e(res.title)}</a>{nums}</li>')
        out += ["</ul>", "```", ""]
    return "\n".join(out + [":::", "", ":::", ""]) + "\n"


# ---------------------------------------------------------------- Projects (SPEC §17.13.5)
def project_info(prj) -> str:
    """'Course · CS221 · active · draft': kind, course, stage, write-up status."""
    course = next((c.code for c in REPO.courses if c.id == prj.course), prj.course)
    return " · ".join(x for x in [prj.kind.capitalize(), course, prj.stage,
                                  "draft" if prj.status == "draft" else ""] if x)


def project_page(prj) -> str:
    """One project: details, links (assignment, code), the notes it applies and
    its backlinks, then the write-up."""
    dates = " – ".join(x for x in [prj.started, prj.finished] if x)
    lines = ["---", yaml.safe_dump({"title": prj.title}, allow_unicode=True).strip(), "---", "",
             "[" + " · ".join(x for x in [project_info(prj), dates] if x) + "]{.note-meta}", ""]
    nowhere = SimpleNamespace(id=prj.id, blocks={})
    links = []
    if prj.assignment:
        links.append("Assignment: " + link_for(prj.assignment, nowhere))
    if prj.repo.get("url"):
        commit = prj.repo.get("commit", "")
        links.append(f"Code: <{prj.repo['url']}>" + (f" at `{commit[:12]}`" if commit else ""))
    own = node_links(prj.id)
    if own:
        links.append(own)
    if links:
        lines += ["[" + " · ".join(links) + "]{.node-links}", ""]
    return "\n".join(lines) + "\n" + link_refs(prj.body.strip(), nowhere) + "\n"


def project_rows(projects) -> list[str]:
    if not SHOW_PROJECTS:
        return []
    return [f"- [{p.title}]({project_url(p.id)}) [{project_info(p)}]{{.toc-desc}}"
            for p in sorted(projects, key=lambda p: p.title.lower())]


@page("practice.qmd", nav="Practice")
def practice_page() -> str:
    """All online practice problems by the part and branch of the first note each practises (SPEC §17.12.7
    item 6): the filters, the topics at the left and the problems of the chosen one at the right
    (site/_assets/practice.html)."""
    items = practice_nodes()
    out = list_front("Practice", toc=False)
    if not items:
        return "\n".join(out + ["*No practice problems yet.*", ""])
    out += [practice_cards(items, filter_bar=True, grid=False), ""]
    first: dict[str, Note] = {}       # problem node -> the first note it practises (a block's holder)
    for res, n in items:
        t = next((l.other for l in GRAPH.outgoing(n.id) if l.name == "practises"), "")
        note = REPO.notes.get(t) or REPO.notes.get(REPO.entities[t].holder if t in REPO.entities else "")
        if note is not None:
            first[n.id] = note
    side: list[str] = []
    body: list[str] = []

    def topic(tid: str, title: str, its: list) -> None:
        side.append(f'<li><a href="#topic:{tid}" data-b="{tid}"><span>{html.escape(title)}</span><small>{len(its)}</small></a></li>')
        body.extend([f'### {title} {{data-b="{tid}"}}', "", practice_cards(its), ""])

    for ptitle, branches in REPO.parts:
        rows = [(bid, btitle, [rn for rn in items if rn[1].id in first and first[rn[1].id].branch == bid])
                for bid, btitle in branches]
        rows = [r for r in rows if r[2]]
        if not rows:
            continue
        side.append(f"<section><p>{html.escape(ptitle)}</p><ul>")
        body += [f"## {ptitle}", ""]
        for bid, btitle, its in rows:
            topic(bid, btitle, its)
            topics: list[str] = []
            for _, n in its:
                note = first[n.id]
                if note.id not in topics:
                    topics.append(note.id)
            body += ["[Topics: " + ", ".join(f"[{REPO.notes[t].display_title}]({page_url(t)})" for t in topics)
                     + "]{.note-meta}", ""]
        side.append("</ul></section>")
    loose = [rn for rn in items if rn[1].id not in first]      # practise no note (yet): still listed, last
    if loose:
        side.append("<section><p>Other</p><ul>")
        body += ["## Other", ""]
        topic("other", "No note yet", loose)
        side.append("</ul></section>")
    out += ["::: {.prac}", "", "```{=html}", f'<nav class="side" aria-label="Topics">{"".join(side)}</nav>',
            "<noscript><style>.prac-list section.level3 { display: block !important; }</style></noscript>", "```", "",
            "::: {.prac-list}", "", *body, ":::", "", ":::", ""]
    return "\n".join(out)


# ---------------------------------------------------------------- Learning paths (SPEC §17.17)
JUDGE_SHORT = {"Codeforces": "CF", "LeetCode": "LC"}      # a judge's title is its short name otherwise (CSES)
RING = ('<span class="mk new" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" '
        'stroke="currentColor"><circle class="o" cx="8" cy="8" r="6.6"/></svg></span>')   # the mark of a problem not started
OPT_RING = RING.replace("mk new", "mk new opt")      # something not required: a dashed ring
AFTER_GOAL = 200                       # how far above its goal the chart draws a stage without ratings


def path_order() -> list[LearningPath]:
    """The paths in the order of the overview: those to a rating (steps) before the others (lines)."""
    return sorted(REPO.paths, key=lambda p: (not isinstance(p.goal, int), p.slug))


def path_problem(res, n) -> dict:
    """What the path pages show of one practice problem."""
    level, colour = "", ""
    for group, value, _ in practice_facets(res, n):
        if group == "diff":
            level, colour = value.capitalize(), f"--lc-{value}"
        elif group == "cf":
            level, colour = str(n.extra.get("cf_rating")), f"--lv-cf-{value}"
    return {"id": n.id, "title": n.title, "url": str(n.extra.get("url", "")), "judge": res.title,
            "level": level, "colour": colour}


def level_span(d: dict) -> str:
    style = f' style="--c:var({d["colour"]})"' if d["colour"] else ""
    return f'<span class="rt"{style}>{html.escape(d["level"])}</span>'


def path_course(label: str) -> str:
    """The page of the public course whose id is the label in lowercase (CS188 -> cs188), or ''."""
    cid = label.lower()
    return f"courses/{cid}.html" if any(c.id == cid and c.visibility == "public" for c in REPO.courses) else ""


def stage_range(p: LearningPath, st) -> str:
    """The ratings of a stage, as text; a stage without them comes after the goal."""
    if st.lo is not None:
        return f"{st.lo}–{st.hi}"
    return f"{p.goal}+" if isinstance(p.goal, int) else ""


def topic_title(t) -> str:
    return t.title or REPO.notes[t.read[0]].title


def math_html(text: str) -> str:
    """A title with formulas, for a raw HTML page: escaped, each $…$ as the span MathJax reads
    (site-data.html typesets it, as Pandoc would). One element if there is a formula, so that a row laid out
    with flex keeps the spaces around it."""
    out = MATH.sub(lambda m: f'<span class="math inline">\\({m.group(0).strip("$")}\\)</span>', html.escape(text))
    return f"<span>{out}</span>" if MATH.search(text) else out


def bare(text: str) -> str:
    """A title with formulas, for an attribute: without the TeX signs."""
    return html.escape(re.sub(r"[$\\]", "", text))


def course_code(cid: str) -> str:
    """The number of a course as the path pages write it (mit6006 -> 6.006), or ''."""
    return next((c.code.split()[-1] for c in REPO.courses if c.id == cid), "")


def data_script(p: LearningPath, data: dict) -> str:
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f'<script type="application/json" class="path-data" data-path="{p.slug}">{text}</script>'


def path_data(p: LearningPath, here: int | None, up: str, nodes: dict) -> str:
    """The problems of a path in order, for the page's script (here: the stage of this page)."""
    topics: list[dict] = []
    problems: list[dict] = []
    stages: dict[int, dict] = {}
    for s, st in enumerate(p.stages):
        for t in st.topics:
            stages[s] = {"title": st.title}
            problems += [{**path_problem(*nodes[x]), "stage": s, "topic": len(topics),
                          **({"opt": True} if x in t.optional else {})} for x in t.problems]
            topics.append({"stage": s, "title": topic_title(t), "read": [{"id": n, "title": REPO.notes[n].title, "url": up + page_url(n)[1:]}
                                               for n in t.read]})
    return data_script(p, {"kind": "problems", "title": p.title, "here": here, "stages": stages, "problems": problems, "topics": topics})


def where(p: LearningPath, topic: str) -> str:
    """The line over what to do now in a path: the path and the topic."""
    return (f'<div class="top"><span class="lab next">{html.escape(p.title)}</span>'
            f'<span class="tn">{html.escape(topic)}</span></div>')


def first_block(d: dict, verb: str, top: str = '<div class="top"><span class="lab next">Next</span></div>') -> str:
    """The "do this now" block as it is before the script fills it: the first problem of the list."""
    e = html.escape
    return (f'{top}<h2>{e(d["title"])}</h2>'
            f'<div class="meta"><span>{e(d["judge"])}</span>{level_span(d)}</div>'
            f'<a class="go" data-k="open" href="{e(d["url"])}" target="_blank" rel="noopener">{verb} '
            '<i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>')


# ---------- course stages and theory lines (SPEC §17.17.5 items 3 and 4) ----------
KIND_LABEL = {"note": "Read", "python": "In Python", "code": "In C++", "prove": "Prove", "homework": "Homework",
              "project": "Project"}
KIND_VERB = {"note": "Read", "python": "Open the note", "code": "Open the note", "prove": "Open", "homework": "Open",
             "project": "Open"}


def branch_title(nid: str) -> str:
    return dict(b for _, branches in REPO.parts for b in branches)[REPO.notes[nid].branch]


def exercise_item(pid: str, up: str) -> dict:
    """One exercise of a note as homework of a theory line: its name (the bold lead-in of the statement,
    else its source), and at the right the course that set it, or the book it is from."""
    note = REPO.notes[REPO.owner[pid]]
    attrs, body = next((a, b) for a, b in top_level_divs(note.exercises) if a.get("id") == pid)
    key = attrs.get("source", "")
    label = REPO.sources.label(key) if key else ""
    found = REPO.sources.resolve(key) if key else None
    res = REPO.resources.get(found.resource) if found else None
    cids = [course_code(str(c)) for c in (res.meta.get("courses") or [] if res else [])]
    return {"id": pid, "kind": "homework", "title": lead_in(body)[0] or label or pid,
            "src": next((c for c in cids if c), "") or (label.split() or [""])[0],
            "url": f"{up}{page_url(note.id)[1:]}#{pid}", "marks": [pid]}


def course_items(topics: list, up: str) -> list[tuple[str, list[dict]]]:
    """(topic title, items) of the topics of a course stage or a theory line, the items in page order:
    notes, methods, proofs, homework, optional homework, projects. An item is done when all its marks are
    set (SPEC §17.17.4)."""
    nodes = {n.id: (r, n) for r in REPO.resources.values() for n in r.nodes.values()}
    note_url = lambda nid: up + page_url(nid)[1:]
    course = lambda res: str((res.meta.get("courses") or [""])[0]).upper()
    out = []
    for t in topics:
        items = [{"id": x, "kind": "note", "title": REPO.notes[x].title, "url": note_url(x), "marks": [x]} for x in t.read]
        # a method's kind is its key in the stage file, so KIND_LABEL names its group
        items += [{"id": mark, "kind": key, "title": m.title,
                   "url": f"{note_url(REPO.owner[m.block])}#{m.block}", "marks": [mark]} for key, mark, m in t.methods]
        for b in t.prove:          # named by the block; `fold`: the note opens with the proof folded
            note = REPO.notes[REPO.owner[b]]
            items.append({"id": b, "kind": "prove", "title": note.blocks[b] or NUMBERING.label(b, note),
                          "url": f"{note_url(note.id)}#{b}", "marks": [b], "fold": b})
        for x in t.homework:
            if x in REPO.owner:                          # an exercise of a note: a theory line
                items.append(exercise_item(x, up))
                continue
            res, _ = nodes[x]
            questions = REPO.homework_exercises(x)
            items.append({"id": x, "kind": "homework", "title": f"Homework {res.locator(x)}", "src": course(res),
                          "urls": [f"{note_url(nid)}#{pid}" for nid, pid in questions],
                          "marks": [pid for _, pid in questions]})
        for x in t.optional:
            res, node = nodes[x]
            items.append({"id": x, "kind": "homework", "title": f"Homework {res.locator(x)}: {node.title.split(':')[0]}",
                          "src": course(res), "url": str(node.extra["url"]), "marks": [x], "opt": True, "ext": True})
        for x, parts in t.projects:
            res, node = nodes[x]
            items.append({"id": x, "kind": "project", "title": node.title, "src": course(res),
                          "url": str(node.extra["url"]), "marks": [f"{x}:{k}" for k in range(1, parts + 1)], "ext": True})
        out.append((t.title or branch_title(t.read[0]), items))
    return out


def course_data(p: LearningPath, here: int | None, up: str, line: str = "study", base: str = "") -> str:
    """The items of the course stages of a path, or of its theory lines (line="theory"), for the page's
    script; base: the way from a page outside a path to paths/."""
    items: list[dict] = []
    stages: dict[int, dict] = {}
    topics: list[str] = []
    theory = line == "theory"
    for s, st in enumerate(p.stages):
        if not getattr(st, line):
            continue
        url = f"{'' if here is not None else base + p.slug + '/'}{st.id}.html"
        stages[s] = {"title": st.title, "url": url + ("#theory" if theory else ""), **({"dir": True} if st.direction else {})}
        for name, rows in course_items(getattr(st, line), up):
            items += [{**d, "stage": s, "topic": len(topics)} for d in rows]
            topics.append(name)
    return data_script(p, {"kind": "theory" if theory else "items", "title": p.title, "here": here, "stages": stages,
                           "items": items, "topics": topics})


def item_link(d: dict, attrs: str, inner: str) -> str:
    """A link to an item: an official page in a new tab, a note over the page (homework: its first question)."""
    href = d["url"] if "url" in d else d["urls"][0]
    over = ' target="_blank" rel="noopener"' if d.get("ext") else f' data-sheet="{bare(d["title"])}"'
    if d.get("fold"):
        over += f' data-fold="{html.escape(d["fold"])}"'
    return f'<a {attrs} href="{html.escape(href)}"{over}>{inner}</a>'


def first_item(d: dict, verb: str = "") -> str:
    """The "do this now" block of a course stage or a theory line before the script fills it: the first item
    of the list."""
    e = html.escape
    meta = f'<div class="meta"><span>{e(d["src"])}</span></div>' if d.get("src") else ""
    arrow = "up-right" if d.get("ext") else "right"
    go = item_link(d, 'class="go" data-k="open" data-f="go"',
                   f'{verb or KIND_VERB[d["kind"]]} <i class="bi bi-arrow-{arrow}" aria-hidden="true"></i>')
    return f'<div class="top"><span class="lab next">{KIND_LABEL[d["kind"]]}</span></div><h2>{math_html(d["title"])}</h2>{meta}{go}'


def course_row(d: dict) -> str:
    """One item of the list of a course stage or a theory line."""
    e = html.escape
    name = bare(d["title"])
    hit = (f'<button type="button" class="hit" data-sel="{e(d["id"])}" aria-label="{name}">'
           f'{OPT_RING if d.get("opt") else RING}</button>')
    link = item_link(d, f'data-open="{e(d["id"])}" data-f="a-{e(d["id"])}"', math_html(d["title"]))
    source = ""
    if d.get("src"):
        source = f'<span class="src">{"optional · " if d.get("opt") else ""}{e(d["src"])}</span>'
    if d["kind"] != "project":
        return f'<li data-id="{e(d["id"])}">{hit}{link}{source}</li>'
    parts = "".join(f'<button type="button" data-part="{e(m)}" aria-pressed="false" aria-label="{name}, question {k}">{k}</button>'
                    for k, m in enumerate(d["marks"], 1))
    return f'<li class="pj" data-id="{e(d["id"])}">{hit}<div>{link}<div class="parts">{parts}</div></div>{source}</li>'


def kind_groups(items: list[dict]) -> str:
    """The items of a topic as the groups Read, In Python, In C++, Prove, Homework and Project."""
    groups = []
    for kind, label in KIND_LABEL.items():
        rows = "".join(course_row(d) for d in items if d["kind"] == kind)
        if rows:
            wide = " wide" if kind in ("homework", "project") else ""
            groups.append(f'<div class="kd{wide}"><span class="lab">{label}</span><ul class="it">{rows}</ul></div>')
    return "".join(groups)


def course_topics(p: LearningPath, i: int, up: str) -> tuple[str, list[str]]:
    """(the block on the left, the topics) of a course stage: every topic with its groups Read, In Python,
    In C++, Homework and Project, all open."""
    e = html.escape
    offset = sum(len(st.study) for st in p.stages[:i])
    topics, first = [], ""
    for k, (title, items) in enumerate(course_items(p.stages[i].study, up)):
        first = first or first_item(items[0])
        topics.append(f'<article class="ait" data-topic="{offset + k}"><h2>{e(title)}</h2><div>{kind_groups(items)}</div></article>')
    return first, topics


def topic_head(k: int, key: str, name: str, marks: str, right: str) -> str:
    """The closed row of a topic: its number, name, a mark for each thing in it and, at the right, its
    ratings (problems) or its course (theory). key: what tells its ids apart from the other line's."""
    return (f'<h2 class="th"><button type="button" class="hd" aria-expanded="false" aria-controls="{key}{k}" data-f="hd-{key}{k}">'
            f'<span class="no">{k + 1}</span><span class="tn">{name}</span><span class="run">{marks}</span>'
            f'<span class="rg">{right}</span><i class="bi bi-chevron-down" aria-hidden="true"></i></button></h2>')


def theory_course(p: LearningPath, t) -> str:
    """The course of the path whose scope holds most notes of a theory topic."""
    courses = [c for cid in p.courses for c in REPO.courses if c.id == cid]
    held = {c.id: sum(1 for n in t.read if REPO.in_scope(c, n)) for c in courses}
    best = max(held, key=lambda cid: held[cid], default="")          # a tie: the first course of the path
    return course_code(best) if held.get(best) else ""


def theory_topics(p: LearningPath, i: int, up: str) -> tuple[str, list[str]]:
    """(the card on the left, the topics) of the theory line of a problem stage: each topic closed, with its
    groups Read, In C++, Prove and Homework."""
    offset = sum(len(st.theory) for st in p.stages[:i])
    topics, first = [], ""
    for k, (t, (title, items)) in enumerate(zip(p.stages[i].theory, course_items(p.stages[i].theory, up))):
        first = first or first_item(items[0], "Open")
        topics.append(f'<article class="tp ty" data-topic="{offset + k}">'
                      f'{topic_head(k, "t", html.escape(title), RING * len(items), theory_course(p, t))}'
                      f'<div class="bd" id="t{k}" hidden>{kind_groups(items)}</div></article>')
    return first, topics


def line_switch() -> str:
    """The switch above the list between the two lines of a stage (the script shows it)."""
    tabs = "".join(
        f'<button type="button" role="tab" id="tab-{name}" data-line="{name}" aria-controls="line-{name}" '
        f'aria-selected="{"true" if k == 0 else "false"}"{"" if k == 0 else " tabindex=-1"}>{label}</button>'
        for k, (name, label) in enumerate((("problems", "Problems"), ("theory", "Theory"))))
    return f'<div class="lines" role="tablist" aria-label="Line" hidden>{tabs}</div>'


def panel(name: str, topics: list[str]) -> list[str]:
    return [f'<div role="tabpanel" id="line-{name}" aria-labelledby="tab-{name}">', *topics, "</div>"]


def no_script(up: str) -> str:
    """The site loads its styles by script (make_site.bundle_assets): without scripts, take them
    directly and show every topic, so the lists and links still work."""
    return (f'<noscript><link rel="stylesheet" href="{up}bundle/site.css">'
            '<style>.path .bd[hidden] { display: grid !important; }</style></noscript>')


def path_qmd(title: str, body: list[str], aliases: tuple = ()) -> str:
    front = ["---", f"title: {json.dumps(title, ensure_ascii=False)}", "page-layout: custom",
             "sidebar: false", "toc: false", "page-navigation: false",
             *(["aliases:", *(f"  - {a}" for a in aliases)] if aliases else []), "---", ""]
    return "\n".join(front + ["```{=html}", *body, "```", ""])


def stage_row(p: LearningPath, i: int) -> str:
    """The row of the stages on top of a stage page: its number over its ratings or its first course, then the
    directions by their first course."""
    e = html.escape
    spine = []
    for k, st in enumerate(p.stages):
        if st.direction:
            name = f'<b>{e(st.title)}</b><span>{e((st.courses or [""])[0])}</span>'
            tag = (f'<a href="{st.id}.html"' + (' aria-current="page"' if k == i else "") + f">{name}</a>" if st.file
                   else f"<span>{name}</span>")
            spine.append(f'<li class="way">{tag}</li>')
            continue
        goal = st.hi is not None and st.hi == p.goal
        under = p.goal if goal else stage_range(p, st) if isinstance(p.goal, int) else (st.courses or [""])[0]
        inner = f'<b>{k + 1}</b><span>{e(str(under))}</span><i class="vh">{e(st.title)}</i>'
        tag = (f'<a href="{st.id}.html" title="{e(st.title)}"' + (' aria-current="page"' if k == i else "") + f">{inner}</a>"
               if st.file else f'<span title="{e(st.title)}">{inner}</span>')
        spine.append(f'<li{" class=goal" if goal else ""}>{tag}</li>')
    return ('<nav class="spine" aria-label="Stages"><div class="crumb"><a href="../index.html">Paths</a>'
            f'<span aria-hidden="true">/</span><span>{e(p.title)}</span></div><ol>{"".join(spine)}</ol></nav>')


def read_row(nid: str, up: str, key: str) -> str:
    """A note of a problem topic: its mark (the note's own) and its title, opening the note over the page."""
    e = html.escape
    title = REPO.notes[nid].title
    return (f'<li class="rw rd" data-note="{e(nid)}"><span class="hit" role="img" aria-label="Not done">{RING}</span>'
            f'<a href="{e(up + page_url(nid)[1:])}" data-sheet="{bare(title)}" data-f="{key}">{math_html(title)}</a></li>')


def problem_topics(p: LearningPath, i: int, up: str, nodes: dict) -> tuple[str, list[str]]:
    """(the block on the left, the topics) of the problem line of a stage: each topic closed, with the notes
    to read and its problems."""
    e = html.escape
    stage = p.stages[i]
    offset = sum(len(st.topics) for st in p.stages[:i])
    topics = []
    for k, t in enumerate(stage.topics):
        probs = [{**path_problem(*nodes[x]), "opt": x in t.optional} for x in t.problems]
        ratings = [int(d["level"]) for d in probs if d["level"].isdigit()]
        ring = lambda d: OPT_RING if d["opt"] else RING
        rows = "".join(
            f'<li class="rw" data-id="{e(d["id"])}">'
            f'<button type="button" class="hit" data-sel="{e(d["id"])}" aria-label="{e(d["title"])}">{ring(d)}</button>'
            f'<a href="{e(d["url"])}" target="_blank" rel="noopener" data-open="{e(d["id"])}">{e(d["title"])}'
            f'{" <small>optional</small>" if d["opt"] else ""}</a>'
            f'<span class="jd" title="{e(d["judge"])}">{e(JUDGE_SHORT.get(d["judge"], d["judge"]))}</span>{level_span(d)}</li>'
            for d in probs)
        reads = "".join(read_row(n, up, f"note-{k}-{j}") for j, n in enumerate(t.read))
        span = "–".join(map(str, sorted({min(ratings), max(ratings)}))) if ratings else ""
        topics.append(
            f'<article class="tp" data-topic="{offset + k}">'
            f'{topic_head(k, "b", e(topic_title(t)), "".join(map(ring, probs)), span)}'
            f'<div class="bd" id="b{k}" hidden><div class="kd"><span class="lab">Read</span><ul class="rows">{reads}</ul></div>'
            f'<div class="kd"><span class="lab">Problems</span><ol class="rows">{rows}</ol></div></div></article>')
    first = path_problem(*nodes[stage.topics[0].required[0]])
    return first_block(first, "Open on " + e(first["judge"])), topics


def stage_page(p: LearningPath, i: int) -> str:
    """One stage of a path (SPEC §17.17.5 items 3 and 4): paths/<slug>/<stage id>.qmd. The lists and links
    work without scripts; the marks, the cards on the left, the switch between the lines and the note over
    the page are site/_assets/checklist.html."""
    e = html.escape
    stage, up = p.stages[i], "../../"
    card = ""                                     # the theory card, under the problem card
    if stage.study:
        now, topics = course_topics(p, i, up)
        meta = f'<div class="range">{e(" · ".join(stage.courses))}</div>'
        data, kind, lines, region = course_data(p, i, up), "path-course", topics, "Now"
    else:
        nodes = {n.id: (res, n) for res, n in practice_nodes()}
        now, topics = problem_topics(p, i, up, nodes)
        meta = f'<div class="range">{stage.lo} – {stage.hi}</div>' if stage.lo is not None else ""
        data, kind, lines, region = path_data(p, i, up, nodes), "path-problems", topics, "Now"
        if stage.theory:
            first, theory = theory_topics(p, i, up)
            card = f'<div class="now theory" role="region" aria-label="Theory">{first}</div>'
            data = "\n".join([data, course_data(p, i, up, "theory")])
            lines = [line_switch(), *panel("problems", topics), *panel("theory", theory)]
            region = "Problems"
    body = [
        f'<div class="path path-stage {kind}">',
        stage_row(p, i),
        f'<div class="spread"><div class="left"><div class="head"><h1>{e(stage.title)}</h1>{meta}</div>'
        f'<div class="now" role="region" aria-label="{region}">{now}</div>{card}</div>',
        '<div class="topics" role="region" aria-label="Topics">', *lines, "</div></div>",
        '<div class="dock" hidden></div>',
        no_script(up), data, "</div>"]
    filed = [st for st in p.stages if st.file]
    old = (f"/paths/{p.slug}.html",) if filed and filed[0] is stage else ()     # the path's old address
    return path_qmd(stage.title, body, old)


def theory_next(p: LearningPath, i: int, base: str = "") -> str:
    """The line with the next theory item, filled by the script: a link to its stage."""
    st = p.stages[i]
    d = course_items(st.theory, "../")[0][1][0]
    return (f'<a class="first" data-theory="{p.slug}" href="{base}{p.slug}/{st.id}.html#theory">'
            f'<i class="bi bi-book" aria-hidden="true"></i><span><small>Theory · {KIND_LABEL[d["kind"]]}</small>'
            f'{math_html(d["title"])}</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>')


def brick_rows(p: LearningPath) -> str:
    """One brick for each note a course of the path covers as a whole, in lecture order, a row per course.
    A brick is filled when the note and the proofs the theory lines ask of it are all marked."""
    e = html.escape
    proofs: dict[str, list[str]] = {}
    for st in p.stages:
        for t in st.theory:
            for b in t.prove:
                proofs.setdefault(REPO.owner[b], []).append(b)
    rows = []
    for cid in p.courses:
        course = next(c for c in REPO.courses if c.id == cid)
        bricks = "".join(f'<i data-need="{e(" ".join([n, *proofs.get(n, [])]))}" title="{bare(REPO.notes[n].title)}"></i>'
                         for n, _ in course.order if n in course.whole)
        code = e(course_code(cid))
        rows.append(f'<div class="crs"><span class="lab">{code}</span>'
                    f'<span class="bricks" role="img" aria-label="{code}">{bricks}</span></div>')
    return f'<div class="courses">{"".join(rows)}</div>'


def steps_chart(p: LearningPath, nodes: dict) -> str:
    """The stages of a path to a rating as steps: each stands at its ratings, under the goal's line."""
    e = html.escape
    goal = p.goal
    assert isinstance(goal, int)
    base = min((st.lo for st in p.stages if st.lo is not None), default=goal - AFTER_GOAL)
    top = max(st.hi if st.hi is not None else goal + AFTER_GOAL for st in p.stages)
    items = [f'<li class="ln{" base" if v == base else ""}" style="--v:{v}" aria-hidden="true"><span>{v}</span></li>'
             for v in range(base, goal, 400)]
    items.append(f'<li class="ln goal" style="--v:{goal}" aria-hidden="true"><span>{goal}</span></li>')
    current = next((k for k, st in enumerate(p.stages) if st.file), 0)
    for k, st in enumerate(p.stages):
        lo, hi = (st.lo, st.hi) if st.lo is not None and st.hi is not None else (goal, goal + AFTER_GOAL)
        band = next(v for limit, v, _ in CF_BANDS if min(hi, goal + 100) - 1 <= limit)     # its top rating's colour
        cls = " ".join(x for x in ("sp", "cur" if k == current else "", "aft" if st.lo is None else "",
                                   "goalrow" if st.hi == goal else "") if x)
        ratings = f"<small>{stage_range(p, st)}</small>" if st.lo is not None else ""
        inner = f'<span class="nm"><b>{e(st.title)}</b>{ratings}</span><span class="bar"></span>'
        if st.file:          # the wall: a cell per required problem, a column per topic, first problem at the bottom
            columns = [t.required for t in st.topics]
            height = max(map(len, columns))
            cells = "".join(f'<i data-id="{e(c[r])}"></i>' if r < len(c) else '<i class="x"></i>'
                            for c in columns for r in reversed(range(height)))
            inner += f'<span class="wall" style="--t:{len(st.topics)};--r:{height}" aria-hidden="true">{cells}</span>'
            box = f'<a class="box" href="{p.slug}/{st.id}.html">{inner}</a>'
        else:
            box = f'<div class="box">{inner}</div>'
        items.append(f'<li class="{cls}" data-stage="{k}" style="--lo:{lo};--hi:{hi};--c:var(--lv-cf-{band})">{box}</li>')
    return f'<ol class="climb" style="--base:{base};--span:{top - base};--goal:{goal}">{"".join(items)}</ol>'


def line_chart(p: LearningPath) -> str:
    """The stages of a path as one line, with the milestone after a stage under it, then its directions
    side by side and the goal."""
    e = html.escape
    items = []
    for k, st in enumerate(p.main):
        courses = f"<small>{e(' · '.join(st.courses))}</small>" if st.courses else ""
        inner = f"<b>{e(st.title)}</b>{courses}"
        name = f'<a class="stg" href="{p.slug}/{st.id}.html">{inner}</a>' if st.file else f'<div class="stg">{inner}</div>'
        under = ""
        before = p.stages[k - 1].milestone if k else ""
        if before:                       # a wide screen: before this stage's dot; a narrow one: after the stage before
            under += f'<span class="lab-goal wide">{e(before)}</span>'
        if st.milestone:
            under += f'<span class="lab-goal {"narrow" if k + 1 < len(p.main) else ""}">{e(st.milestone)}</span>'
        items.append(f'<li class="sn{" cur" if k == 0 else ""}">{name}<span class="rail"><span class="dot"></span></span>'
                     f'<span class="und">{under}</span></li>')
    if p.directions:
        ys = [120 + 64 * k - 32 * (len(p.directions) - 1) for k in range(len(p.directions))]
        curves = "".join("M0 120H268" if y == 120 else f"M0 120C24 120 20 {y} 48 {y}H220C248 {y} 244 120 268 120" for y in ys)
        ways = [f'<a href="{p.slug}/{d.id}.html"><b>{e(d.title)}</b></a>' if d.file else f"<b>{e(d.title)}</b>"
                for d in p.directions]
        branches = "".join(f'<span class="dir" style="top:{y}px">{way}</span>' for y, way in zip(ys, ways))
        items.append('<li class="fork"><svg viewBox="0 0 268 240" width="268" height="240" fill="none" stroke="currentColor" '
                     'preserveAspectRatio="none" aria-hidden="true">'
                     f'<path d="{curves}"/></svg>{branches}</li>')
    items.append(f'<li class="sn end"><div class="stg"><b>{e(str(p.goal))}</b></div>'
                 '<span class="rail"><span class="dot"></span></span><span class="und"></span></li>')
    return f'<ol class="line" style="--n:{len(p.main)}">{"".join(items)}</ol>'


def path_field(p: LearningPath) -> str:
    """The field of a path: the one with most of the notes it reads (a display colour only)."""
    part_of = {b: t for t, bs in REPO.parts for b, _ in bs}
    count: dict[str, int] = {}
    for st in p.stages:
        for n in [n for t in st.topics for n in t.read] + [n for c in [*st.study, *st.theory] for n in c.read]:
            f = REPO.part_field.get(part_of.get(REPO.notes[n].branch, ""), "")
            count[f] = count.get(f, 0) + 1
    return max(count, key=lambda f: count[f], default="")


def path_heads(base: str, up: str) -> tuple[list[str], list[str]]:
    """What to do now, one block per path, and the data that site/_assets/checklist.html fills them from: on
    the overview of the paths and on the home page. base: from the page to paths/; up: to the site's root.
    A path without a list yet links to its first stage's course."""
    e = html.escape
    nodes = {n.id: (res, n) for res, n in practice_nodes()}
    heads, data = [], []
    for p in path_order():
        listed = [st for st in p.stages if st.file]
        colour = f' style="--fc:{field_colour(path_field(p))}"'
        live = f'<div class="now" data-live="{p.slug}" role="region" aria-label="{e(p.title)} now"{colour}>'
        if listed and listed[0].study:
            st = listed[0]
            title, items = course_items(st.study, up)[0]
            heads.append(f'{live}{where(p, title)}'
                         f'<h2>{e(items[0]["title"])}</h2><div class="acts">'
                         f'<a class="go" href="{base}{p.slug}/{st.id}.html">Open <i class="bi bi-arrow-right" aria-hidden="true">'
                         '</i></a></div></div>')
            data.append(course_data(p, None, up, base=base))
        elif listed:
            topic = listed[0].topics[0]
            first = path_problem(*nodes[topic.required[0]])
            card = f'{live}{first_block(first, "Open", where(p, topic_title(topic)))}</div>'
            data.append(path_data(p, None, up, nodes))
            theory = next((k for k, st in enumerate(p.stages) if st.theory), None)
            if theory is not None:
                card = f'<div class="col">{card}{theory_next(p, theory, base)}</div>'
                data.append(course_data(p, None, up, "theory", base))
            heads.append(card)
        else:
            st = p.stages[0]
            link = next((u for u in map(path_course, st.courses) if u), "")
            go = (f'<div class="acts"><a class="go" href="{up}{link}">Open course <i class="bi bi-arrow-right" '
                  'aria-hidden="true"></i></a></div>' if link else "")
            heads.append(f'<div class="now" role="region" aria-label="{e(p.title)} now"{colour}>{where(p, st.title)}'
                         f'<h2>{e(" · ".join(st.courses) or st.title)}</h2>{go}</div>')
    return heads, data


def paths_page() -> str:
    """The overview of the paths (SPEC §17.17.5 item 2): paths/index.qmd. The blocks with what to do now and
    the wall of marks are filled by site/_assets/checklist.html."""
    nodes = {n.id: (res, n) for res, n in practice_nodes()}
    heads, data = path_heads("", "../")
    charts = []
    for p in path_order():
        chart = steps_chart(p, nodes) if isinstance(p.goal, int) else line_chart(p)
        charts += [f'<div class="sec"><h2>{html.escape(p.title)}</h2></div>', chart]
        if p.courses and any(st.theory for st in p.stages):
            charts.append(brick_rows(p))
    body = ['<div class="path path-all">', '<h1 class="vh">Paths</h1>', f'<div class="heads">{"".join(heads)}</div>',
            *charts, no_script("../"), *data, "</div>"]
    return path_qmd("Paths", body)


def courses_page() -> str:
    """The list of the courses by field (SPEC §13 item 6), taxonomy order, by code inside a field: code, name
    and number of notes. site/_assets/lists.html adds the share that is studied."""
    e = html.escape
    rows: dict[str, list[str]] = {}
    for c in sorted(REPO.courses, key=lambda c: c.code):
        n = len({n.id for ch in outline.course(REPO, c).chapters for n in ch.notes})
        name = "" if c.code.endswith(c.name) else c.name           # "Cambridge IA Groups" says it already
        rows.setdefault(c.field, []).append(f'<li><a href="{c.id}.html" data-course="{c.id}"><b>{e(c.code)}</b>'
                                            f'<span>{e(name)}</span><small>{n}</small></a></li>')
    out = list_front("Courses")
    for f in REPO.field_order() + [""]:
        if f in rows:
            title = f or ("Other" if len(rows) > 1 else "")
            out += [*([f"## {title}", ""] if title else []), "```{=html}", '<ul class="crs-list">', *rows[f], "</ul>", "```", ""]
    return "\n".join(out)


def all_pages() -> list[Page]:
    """The registered pages, with the learning paths after Practice: the overview (the one navbar entry)
    and a page for every stage that has a list; then the list of courses."""
    i = [p.file for p in PAGES].index("practice.qmd") + 1
    paths = [Page("paths/index.qmd", "Paths", paths_page)] if REPO.paths else []
    paths += [Page(f"paths/{p.slug}/{st.id}.qmd", "", functools.partial(stage_page, p, k))
              for p in path_order() for k, st in enumerate(p.stages) if st.file]
    courses = [Page("courses/index.qmd", "Courses", courses_page)] if REPO.courses else []
    return PAGES[:i] + paths + courses + PAGES[i:]


@(page("projects.qmd", nav="Projects") if SHOW_PROJECTS else (lambda fn: fn))
def projects_page() -> str:
    """The Projects page: public projects by stage (private ones never, SPEC §17.9)."""
    from projects import STAGES
    out = ["---", "title: Projects", "---", ""]
    for stage in STAGES:
        rows = project_rows(p for p in REPO.projects.values() if p.stage == stage)
        if rows:
            out += [f"## {stage.capitalize()}", ""] + rows + [""]
    if not REPO.projects:
        out += ["*No projects yet.*", ""]
    return "\n".join(out)


# ---------------------------------------------------------------- Papers (SPEC §17.16.6)
def paper_of(rid: str):
    """The paper note about a resource, or None."""
    return next((p for p in REPO.papers.values() if p.about == rid), None)


def paper_resources() -> list:
    """Paper resources (kind: paper), oldest first, then by title."""
    return sorted((r for r in REPO.resources.values() if r.kind == "paper"),
                  key=lambda r: (str(r.meta.get("year", "")), r.title.lower()))


def paper_branch(res) -> str:
    """The branch holding most of the notes a paper introduces or covers (a block
    counts for its note); a tie goes to the branch first in the taxonomy. ''
    when it reaches no note (SPEC §17.16.6 item 1)."""
    count: dict[str, int] = {}
    for src in [res.id, *res.nodes]:
        for l in GRAPH.outgoing(src):
            if l.name not in ("introduces", "covers"):
                continue
            nid = l.other if l.other in REPO.notes else REPO.entities[l.other].holder if l.other in REPO.entities else ""
            n = REPO.notes.get(nid)
            if n is not None:
                count[n.branch] = count.get(n.branch, 0) + 1
    if not count:
        return ""
    order = [bid for _, bs in REPO.parts for bid, _ in bs]
    best = max(count.values())
    return next((b for b in order if count.get(b) == best), sorted(b for b in count if count[b] == best)[0])


def paper_info(res) -> str:
    """'2017 · Vaswani, Shazeer, Parmar et al.': year and authors."""
    authors = [str(a).split()[-1] for a in res.meta.get("authors") or []]
    who = ", ".join(authors[:3]) + (" et al." if len(authors) > 3 else "")
    return " · ".join(x for x in [str(res.meta.get("year", "") or ""), who] if x)


def paper_href(res) -> str:
    """Where a paper links to: its page (paper note or reader), else its Library page."""
    return paper_page_url(res) if has_paper_page(res) else library_url(res.id)


def lineage_graph(rids: list[str], page: str) -> str:
    """Raw-HTML block with the builds-on graph of the papers `rids` (SPEC §17.16.6 item 3)."""
    nodes = [r for r in rids if r in REPO.resources]
    edges = [(l.other, r) for r in nodes for l in GRAPH.outgoing(r) if l.name == "builds-on" and l.other in nodes]
    if not edges:
        return ""
    label = {}
    for r in nodes:
        res = REPO.resources[r]
        who = [str(a).split()[-1] for a in res.meta.get("authors") or []]
        label[r] = f"{who[0] + (' et al.' if len(who) > 1 else '') if who else res.title} {res.meta.get('year', '')}".strip()
    href = {r: rel_href(page, paper_href(REPO.resources[r]).lstrip("/")) for r in nodes}
    return "```{=html}\n<div class=\"dep-graph-wrap\">\n" + graphs.svg(nodes, edges, label, href) + "\n</div>\n```"


def source_label(res) -> str:
    """'arXiv, version 2' for an arxiv-vN edition, else host and edition."""
    import re as _re
    from urllib.parse import urlparse
    ed, _, url = reader.original(res)
    m = _re.fullmatch(r"arxiv-v(\d+)", ed) or _re.search(r"arxiv\.org/(?:html|pdf|abs)/[^/]*v(\d+)$", url)
    return f"arXiv, version {m.group(1)}" if m else f"{urlparse(url).hostname}, {ed}"


def node_chips(res, nid: str, nowhere) -> list[str]:
    """The row of note links of one node (§17.16.11 item 10.2): one link per note
    or block it introduces or covers, Introduces first; [] when it has none."""
    intro = {str(x) for x in res.meta.get("introduces") or []}
    refs = [str(r) for r in res.nodes[nid].extra.get("covers") or []
            if str(r) in REPO.notes or REPO.owner.get(str(r), "") in REPO.notes]
    refs = sorted(dict.fromkeys(refs), key=lambda r: r not in intro and REPO.owner.get(r, "") not in intro)
    if not refs:
        return []
    links = [f"[{link_for(r, nowhere)}]{{.pr-chip{' .pr-intro' if r in intro or REPO.owner.get(r, '') in intro else ''}}}"
             for r in refs]
    return ["::: {.pr-chips}", " ".join(links), ":::", ""]


def node_layer(res, nid: str, guide: dict[str, str], nowhere) -> list[str]:
    """Our layer for one section (§17.16.11 items 4.3, 10.2): the row of note
    links, the guide entry, then what the section introduces and covers, as
    statements linking to notes."""
    cx = ctx()
    out = node_chips(res, nid, nowhere)
    if guide.get(nid):
        out += ["::: {.pr-guide}", link_refs(guide[nid], nowhere), ":::", ""]
    intro = {str(x) for x in res.meta.get("introduces") or []}
    groups: dict[bool, list[str]] = {True: [], False: []}
    for ref in res.nodes[nid].extra.get("covers") or []:
        ref = str(ref)
        nid_of = ref if ref in REPO.notes else REPO.owner.get(ref, "")
        n = REPO.notes.get(nid_of)
        if n is None:
            continue
        is_intro = ref in intro or nid_of in intro
        if ref == nid_of:          # a whole note: its link is in the row above (item 10.2)
            continue
        items = summaries.statements(n, lambda b, r=ref: b == r)
        if items:
            groups[is_intro] += [cx.transform(summaries.item(n, d, cx, None), summaries.NO_BLOCKS) for d in items]
        else:
            groups[is_intro].append(f"- {link_for(ref, nowhere)}")
    for is_intro, label in ((True, "Introduces"), (False, "Covers")):
        if groups[is_intro]:
            out += [f"**{label}**", ""] + groups[is_intro] + [""]
    return out


def paper_page(pap=None, res=None) -> str:
    """One paper's page (SPEC §17.16.6 item 2, §17.16.11 item 4): year, authors,
    links, then the Summary (the paper note's write-up, or "no write-up yet")
    with the lineage; with a reader also the data and our per-section layer
    for the Full and Sections tabs (site/_assets/paper-reader.html)."""
    res = res or REPO.resources.get(pap.about)
    title = pap.title if pap else res.title
    info = [paper_info(res) if res else "", "draft" if pap and pap.status == "draft" else "",
            "no write-up yet" if pap is None else ""]
    front: dict = {"title": title}
    if res is not None and reader.has_reader(res):     # full width, contents in the sidebar (§17.16.11 item 10)
        front.update({"page-layout": "full", "toc": False})
    lines = ["---", yaml.safe_dump(front, allow_unicode=True, sort_keys=False).strip(), "---", "",
             "[" + " · ".join(x for x in info if x) + "]{.note-meta}", ""]
    nowhere = SimpleNamespace(id=pap.id if pap else res.id, blocks={})
    links, own = [], ""
    has = res is not None and reader.has_reader(res)
    if res is not None:
        if res.meta.get("url"):
            links.append(f"[Original]({res.meta['url']})")
        links.append(f"[Library]({library_url(res.id)})")
        rc = [(c, p) for c in REPO.courses if c.reading for p in c.points if p.paper == res.id]
        links += [f"[{c.code} · {NUMBERING.reading(p.id)}](/courses/{c.id}.html)" for c, p in rc]
        own = node_links(res.id)
    if links:     # short links in the header (§17.16.11 item 10.4)
        lines += ["[" + " ".join(f"[{l}]{{.pr-hlink}}" for l in links) + "]{.pr-header-links}", ""]
    if own and not has:
        lines += ["[" + own + "]{.node-links}", ""]
    if has:
        ed, kind, url = reader.original(res)
        data = {"kind": kind, "url": url, "edition": ed, "source": source_label(res),
                "page": res.meta.get("url", ""), "nodes": reader.tree(res)}
        blob = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
        lines += ["```{=html}", '<div id="paper-reader" class="paper-reader"></div>',
                  f'<script type="application/json" id="paper-reader-data">{blob}</script>', "```", ""]
    body = papers_mod.split_guide(pap.body)[0] if pap else ""
    lines += ["::: {.pr-pane data-tab=\"summary\"}", ""]
    if own and has:   # relationships live in the Summary tab (§17.16.11 item 10.4)
        lines += ["[" + own + "]{.node-links}", ""]
    lines += [link_refs(body.strip(), nowhere) if pap else "*No write-up yet.*", ""]
    if res is not None:
        near = [l.other for l in GRAPH.outgoing(res.id) if l.name == "builds-on"]
        near += [l.other for l in GRAPH.incoming(res.id) if l.name == "builds-on"]
        graph = lineage_graph([r for r in [*near, res.id] if r in REPO.resources], f"papers/{res.slug}/index.html")
        if graph:
            lines += ["## Lineage", "", graph, ""]
    lines += [":::", ""]
    if has:
        guide = dict(papers_mod.guide(pap.body)) if pap else {}
        lines += ["::: {.pr-layers}", ""]
        for nid in res.nodes:
            layer = node_layer(res, nid, guide, nowhere)
            if layer:
                lines += [f"::: {{.pr-layer data-node=\"{nid}\"}}", ""] + layer + [":::", ""]
        lines += [":::", ""]
    return "\n".join(lines) + "\n"


def plain(md: str) -> str:
    """Markdown with links and span marks reduced to their text."""
    import re as _re
    md = _re.sub(r"\[([^\[\]]*)\]\{[^}]*\}", r"\1", md)
    md = _re.sub(r"\[([^\[\]]*)\]\([^)]*\)", r"\1", md)
    return _re.sub(r"\s+", " ", md).strip()


def paper_card(res) -> list[str]:
    """One row of the Papers page: year; title (the whole row links to the paper), authors, the
    one-line summary, links to the notes it introduces and the reading courses that place it; tags.
    data-slug lets the page script show the reader's own last position (localStorage), data-q is what
    the filter searches."""
    pap = paper_of(res.id)
    title = pap.title if pap else res.title
    nowhere = SimpleNamespace(id=res.id, blocks={})
    year = str(res.meta.get("year", "") or "")
    authors = [str(a).split()[-1] for a in res.meta.get("authors") or []]
    who = ", ".join(authors[:3]) + (" et al." if len(authors) > 3 else "")
    summ = plain(paper_summary(res.id))
    intro = [str(x) for x in res.meta.get("introduces") or []]
    tags = ([f"[Write-up{' (draft)' if pap.status == 'draft' else ''}]{{.pp-tag .pp-note}}"] if pap else
            ["[No write-up]{.pp-tag}"])
    if reader.has_reader(res):
        tags.append("[Full text]{.pp-tag .pp-full}")
    rc = [(c, p) for c in REPO.courses if c.reading for p in c.points if p.paper == res.id]
    chips = [f"[{link_for(r, nowhere)}]{{.pr-chip .pr-intro}}" for r in intro[:3]]
    q = " ".join([title, year, " ".join(str(a) for a in res.meta.get("authors") or []), summ,
                  *(c.code for c, _ in rc)]).lower().translate({ord(c): " " for c in '"{}\\'})
    out = [f'::: {{.pp-card data-slug="{res.slug}" data-q="{q}"}}', "",
           f"[{title}]({paper_href(res)}){{.pp-title}}", "",
           "[" + " ".join(f"[{x}]{{.pp-{k}}}" for k, x in (("year", year), ("who", who)) if x) + "]{.pp-meta}", ""]
    if summ:
        out += ["::: {.pp-sum}", summ, ":::", ""]
    if chips or rc:
        out += ["::: {.pp-chips}", " ".join(chips + [f"[{c.code} · {NUMBERING.reading(p.id)}](/courses/{c.id}.html){{.pp-course}}"
                                                       for c, p in rc]), ":::", ""]
    out += ["::: {.pp-tags}", " ".join(tags), ":::", "", ":::", ""]
    return out


@page("papers.qmd", nav="Papers")
def papers_page() -> str:
    """The Papers page: public paper resources as rows by part (at the left) and branch,
    oldest first, then the lineage graph (SPEC §17.16.6)."""
    out = list_front("Papers", toc=False)
    items = paper_resources()
    if not items:
        return "\n".join(out + ["*No papers yet.*", ""])
    out += ["```{=html}", '<div id="papers-bar" class="pp-bar" hidden></div>', "```", ""]
    branch_of = {r.id: paper_branch(r) for r in items}
    for ptitle, branches in REPO.parts:
        rows = [(btitle, [r for r in items if branch_of[r.id] == bid]) for bid, btitle in branches]
        rows = [x for x in rows if x[1]]
        if not rows:
            continue
        out += [f'::: {{.pp-part data-part="{ptitle}"}}', "", f"## {ptitle}", "", "::: {.pp-in}", ""]
        for btitle, rs in rows:
            out += [f"### {btitle}", "", "::: {.pp-grid}", ""]
            for r in rs:
                out += paper_card(r)
            out += [":::", ""]
        out += [":::", "", ":::", ""]
    loose = [r for r in items if not branch_of[r.id]]
    if loose:
        out += ['::: {.pp-part data-part="Other"}', "", "## Not linked to a topic yet", "", "::: {.pp-in}", "", "::: {.pp-grid}", ""]
        for r in loose:
            out += paper_card(r)
        out += [":::", "", ":::", "", ":::", ""]
    graph = lineage_graph([r.id for r in items], "papers.qmd")
    if graph:
        out += ["::: {.pp-lineage}", "", "## Lineage {#lineage}", "", graph, "", ":::", ""]
    return "\n".join(out)


# ---------------------------------------------------------------- Reading courses (SPEC §17.16.10)
def paper_summary(rid: str) -> str:
    """A paper's one-line summary: the first paragraph of its paper note's Key idea
    (item 6), references linked; '' without a paper note."""
    pap = paper_of(rid)
    text = papers_mod.key_idea(pap.body) if pap else ""
    return link_refs(" ".join(text.split()), SimpleNamespace(id=pap.id, blocks={})) if text else ""


def point_notes(c, p) -> list[str]:
    """Notes a point reaches through its (derived) covers, in order."""
    return list(dict.fromkeys(nid for ref in p.covers
                              if (nid := ref if ref in REPO.notes else REPO.owner.get(ref, "")) in REPO.notes))


def paper_line(c, p) -> str:
    """'**Reading 1.2** [title](href) [2017 · Vaswani et al. · draft]{.toc-desc}'."""
    res = REPO.resources[p.paper]
    pap = paper_of(res.id)
    desc = " · ".join(x for x in [paper_info(res), "no write-up yet" if pap is None else
                                  "draft" if pap.status == "draft" else ""] if x)
    return (f"**{NUMBERING.reading(p.id)}** [{p.title}]({paper_href(res)})"
            + (f" [{desc}]{{.toc-desc}}" if desc else ""))


def chapter_heading(num, title: str) -> str:
    """The heading of a course's chapter: 'Chapter 3 · Title', the number on a line of its own on the page."""
    return f"## [Chapter {num}]{{.chap-k}} [·]{{.chap-s}} {title}" if title else f"## Chapter {num}"


def reading_course_body(c, co, summary_of) -> list[str]:
    """The course page of a reading course (item 5.1): the lineage graph, then each
    chapter's points; a paper point shows its line and summary, then the notes it
    places. summary_of(num) is the chapter summary path or ''."""
    page_path = f"courses/{c.id}.html"
    out = []
    graph = lineage_graph([p.paper for p in c.points if p.paper in REPO.resources], page_path)
    if graph:
        out += ["## Lineage", "", graph, ""]
    placed: dict[str, list[str]] = {}
    for nid, p in c.order:
        placed.setdefault(p.id, []).append(nid)
    for ch in c.chapters:
        out += [chapter_heading(ch["num"], ch["title"]), ""]
        if summary_of(ch["num"]):
            out += [f"[Chapter summary →](/{summary_of(ch['num'])}.html){{.chapter-summary-link}}", ""]
        out += ["::: {.rc-list}"]
        for p in ch["points"]:
            if p.paper in REPO.resources and REPO.resources[p.paper].kind == "paper":
                out.append("- " + paper_line(c, p))
                summ = paper_summary(p.paper)
                if summ:
                    out += ["", f"    {summ}", ""]
            else:
                out.append(f"- **{p.id}** {p.title}")
            for nid in placed.get(p.id, []):
                n = REPO.notes[nid]
                out.append(f"    - [{n.display_title}](/notes/{n.id}.html)")
        out += [":::", ""]
    return out


def reading_summary(c, chap, page_path: str, in_scope) -> str:
    """The chapter summary of a reading course (item 5.2), grouped by point: card,
    Before you read, Introduces and Covers, Builds on / built on by, exercises."""
    cx = ctx()
    title = f"{c.code} Chapter {chap.num} · {chap.title}: Summary"
    lines = ["---", yaml.safe_dump({"title": title}, allow_unicode=True).strip(), "---", "",
             "```{=html}", '<div class="summary-filters" hidden></div>', "```", ""]
    graph = cx.dep_graph([n.id for n in chap.notes], page_path)
    if graph:
        lines += ["## Prerequisites", "", graph, ""]
    seen: set[str] = set()                  # notes reached by this and earlier points
    first: dict[str, str] = {}              # note -> the point that places it
    for nid, p in c.order:
        first.setdefault(nid, p.id)
    numof = {p.paper: NUMBERING.reading(p.id) for p in c.points if p.paper}
    for ch in c.chapters:
        for p in ch["points"]:
            reached = point_notes(c, p)
            if str(ch["num"]) != str(chap.num):
                seen.update(reached)
                continue
            before = [r for nid in reached for r in REPO.requires(nid) if r not in seen and r not in reached]
            seen.update(reached)
            res = REPO.resources.get(p.paper) if p.paper else None
            if res is not None and res.kind == "paper":
                pap = paper_of(res.id)
                lines += [f"## {NUMBERING.reading(p.id)} · {p.title}", ""]
                info = [paper_info(res), "no write-up yet" if pap is None else "draft" if pap.status == "draft" else ""]
                lines += ["[" + " · ".join(x for x in info if x) + "]{.note-meta}", ""]
                links = ([f"Paper: <{res.meta['url']}>"] if res.meta.get("url") else []) + \
                    [f"Library: [{res.title}]({library_url(res.id)})"] + \
                    ([f"Paper note: [{pap.title}]({paper_url(pap.id)})"] if pap else [])
                lines += ["[" + " · ".join(links) + "]{.node-links}", ""]
                summ = paper_summary(res.id)
                if summ:
                    lines += [summ, ""]
            else:
                lines += [f"## {p.id} · {p.title}", ""]
            if before:
                lines += ["**Before you read**", ""] + \
                    [f"- [{REPO.notes[r].display_title}](/notes/{r}.html)" for r in dict.fromkeys(before)] + [""]
            refs = set(p.covers)
            intro = set(str(x) for x in (res.meta.get("introduces") or [])) if res is not None else set()
            groups: dict[bool, list[str]] = {True: [], False: []}
            for nid in reached:
                n = REPO.notes[nid]
                whole = nid in refs
                keep = lambda bid, n=n, whole=whole: in_scope(n, bid) and (whole or bid in refs)
                items = summaries.statements(n, keep)
                for is_intro in (True, False):
                    chosen = [d for d in items if ((d.id in intro or nid in intro) == is_intro)]
                    if chosen:
                        groups[is_intro] += [summaries.heading(n, cx), ""] + \
                            [cx.transform(summaries.item(n, d, cx, None), summaries.NO_BLOCKS) for d in chosen]
            for is_intro, label in ((True, "Introduces"), (False, "Covers" if res is not None else "Contents")):
                if groups[is_intro]:
                    lines += [f"**{label}**", ""] + groups[is_intro] + [""]
            if res is not None:
                near = []
                for name, ls in (("Builds on", GRAPH.outgoing(res.id)), ("Built on by", GRAPH.incoming(res.id))):
                    others = [l.other for l in ls if l.name == "builds-on" and l.other in REPO.resources]
                    if others:
                        near.append(f"{name}: " + ", ".join(
                            f"[{REPO.resources[o].title}]({paper_href(REPO.resources[o])})"
                            + (f" ({numof[o]})" if o in numof else "") for o in others))
                if near:
                    lines += ["[" + " · ".join(near) + "]{.node-links}", ""]
            ex = []
            for nid in reached:
                if first.get(nid) != p.id:
                    continue
                n = REPO.notes[nid]
                probs = cx.render_problems(n, keep=lambda pid, n=n: in_scope(n, pid))
                if probs.strip():
                    ex += [summaries.heading(n, cx), "", cx.transform(probs, summaries.NO_BLOCKS), ""]
            if ex:
                lines += ["**Exercises**", ""] + ex
    return "\n".join(lines) + "\n"


@page("export.qmd", nav="PDF")
def export_page() -> str:
    """PDF page: the Export builder. It prints the chosen content from the browser and
    writes build/make_pdf.py commands (PDF or LaTeX source) to run locally. The site
    offers no ready-made PDFs (owner decision, 2026-11-30)."""
    return ("\n".join(list_front("PDF", toc=False)) + "\n"
            "[$\\,$]{.d-none}\n\n"                       # loads MathJax for the assembled content
            "```{=html}\n<div class=\"export-builder\"></div>\n<div id=\"export-output\"></div>\n```\n")


def ctx():
    """What summaries.py needs from the site build."""
    from types import SimpleNamespace
    return SimpleNamespace(fence_for=fence_for, page_url=page_url, transform=transform,
                           render_problems=render_problems, dep_graph=dep_graph,
                           block_number=lambda bid, nid: num(NUMBERING.block(bid), nid) if NUMBERING.block(bid) else "",
                           block_courses=REPO.block_courses, review_courses=REPO.review_courses)


def field_colour(field: str) -> str:
    """The field's colour, as on the Map page (styles.css --field-0..3)."""
    order = REPO.field_order()
    return f"var(--field-{order.index(field) % 4 if field in order else 3})"


def topic_graph(titles: list[str]) -> str:
    """The parts as a drawn graph for the home page: a node per part, under the parts it builds on, a line for
    each direct prerequisite. Places are shares of the width and of the height, so the graph fills any width
    with type of one size, and the rows stand further apart (--tall) where the names wrap more; site/_assets/home.html lights it by the reader's progress."""
    e = html.escape
    place, width, edges = part_places(titles, part_edges(titles))
    at = {t: (100 * x / width, y) for t, (x, y) in place.items()}
    # the room of a name: up to the next node of its row, two columns at most
    room = {t: min([2 * 100 / GRAPH_COLS] + [abs(at[t][0] - x) for u, (x, y) in at.items() if u != t and y == at[t][1]]) for t in at}
    size = {t: sum(len(REPO.branch_members(b)) for b, _ in bs) for t, bs in REPO.parts}
    dot = {t: round(10 + 1.4 * math.sqrt(size[t])) for t in titles}            # a node's width
    order = {t: i for i, t in enumerate(titles)}
    lines = []
    for a, b in edges:
        (x, y), (u, v) = at[a], at[b]
        m = (y + v) / 2
        lines.append(f'<path data-e="{order[a]} {order[b]}" d="M{x:.1f} {y:.0f}C{x:.1f} {m:.0f} {u:.1f} {m:.0f} {u:.1f} {v:.0f}"/>')
    height = round(max((y for _, y in at.values()), default=0) + GRAPH_ROW - GRAPH_TOP)
    nodes = "".join(
        f'<a href="{rel_href("index.html", part_url(t))}" data-part="{e(t)}" style="left:{at[t][0]:.1f}%;top:{100 * at[t][1] / height:.2f}%;'
        f'--w:{room[t]:.1f}%;--d:{dot[t]}px;--fc:{field_colour(REPO.part_field.get(t) or "")}"><i></i><span>{e(t)}</span></a>' for t in titles)
    return (f'<nav class="home-graph" aria-label="Topics by prerequisites" style="--h:{height}px">'
            f'<svg viewBox="0 0 100 {height}" preserveAspectRatio="none" aria-hidden="true">{"".join(lines)}</svg>{nodes}</nav>')


def home_page(groups: list[tuple[str, list[str]]]) -> str:
    """The home page (SPEC §13), the study desk: at the left what to go on with (site/_assets/home.html), what to
    do now in each path (checklist.html, as on the overview of the paths) and what to review; at the right the graph
    of the parts; below, the marks of the last year (activity.html) and the parts by field. groups: (field, its parts)."""
    e = html.escape
    heads, data = path_heads("paths/", "")
    fields = "".join(
        f'<section class="fd{" wide" if len(ts) > 14 else ""}" style="--fc:{field_colour(f)}"><h2>{e(f)}</h2><ul>'
        + "".join(f'<li><a href="{rel_href("index.html", part_url(t))}" data-part="{e(t)}"><span>{e(t)}</span></a></li>' for t in ts)
        + "</ul></section>" for f, ts in groups)
    body = ['<div class="path path-home">', '<h1 class="vh">Study Notes</h1>', '<div class="home-top"><div class="home-desk">',
            '<section class="home-cont" aria-label="Continue"></section>', *heads,
            '<section class="now home-review" aria-label="Review" hidden></section>', "</div>",
            topic_graph([t for _, ts in groups for t in ts]), "</div>",
            '<section class="act" id="activity" aria-label="Activity"></section>', f'<div class="home-dir">{fields}</div>',
            no_script(""), *data, "</div>"]
    return path_qmd("", body).replace('title: ""', "pagetitle: Study Notes", 1)
