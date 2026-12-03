"""Website page rendering: note pages, exercises, scope folds, branch pages,
prerequisite graphs and the PDF page. make_site.py calls setup() once,
then these page functions; shared logic lives in the model and its helpers
(outline, refs, filters, transforms, summaries, tikz)."""

from __future__ import annotations

import os
import html
import json
import textwrap
from pathlib import Path

import yaml
from dataclasses import dataclass
from types import SimpleNamespace
from typing import Callable

import graphs
import papers as papers_mod
import reader
import summaries
import kinds
import numbering
import tikz
import refs
import relations
from transforms import (add_example_levels, caption_figures, fix_claims, level_badge, title_blocks,
                        wrap_plain_ids)
from model import (MATH, RAW, REF, ROOT, Coding, Note, Repo, divs_in, fence_for, top_level_divs)

SITE = Path(os.environ.get("STUDY_SITE") or ROOT / "site").resolve()   # tests write elsewhere
OUT_NOTES = SITE / "notes"
OUT_COURSES = SITE / "courses"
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


def block_title(d, holder) -> str:
    """'Theorem 8.1.2 (Name)' in Quarto's title style."""
    k = kinds.of(d.id)
    n = NUMBERING.block(d.id)
    inner = f"{k.word if k else ''} {num(n, holder.id)}" if n else (k.word if k else "")
    if d.name:
        inner += f" ({d.name})"
    return f"[**{inner}**]{{.theorem-title}}"


def figure_label(d, holder) -> str:
    n = NUMBERING.block(d.id)
    return f"[**Figure {num(n, holder.id)}:**]{{.fig-label}} " if n else ""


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
        return f"[{prj.title}]({project_url(prj.id)})"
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


def link_refs(text: str, here) -> str:
    """Turn @-references into links, except inside maths, where a Markdown link
    would show as raw text: there the reference becomes its plain title
    (check.py reports such references as errors)."""
    out, last = [], 0
    for m in MATH.finditer(text):
        out.append(REF.sub(lambda r: link_for(r.group(1), here), text[last:m.start()]))
        out.append(REF.sub(lambda r: RESOLVER.title(r.group(1)), m.group(0)))
        last = m.end()
    out.append(REF.sub(lambda r: link_for(r.group(1), here), text[last:]))
    return "".join(out)


def render_problems(note: Note, courses_of=None, keep=None, origin: bool = False) -> str:
    """Exercises of a note (or review folder) with collapsed solutions.
    courses_of(pid) -> course ids (default: the note's scope); keep(pid) -> bool
    drops problems (used by course summaries); origin=True notes where each
    exercise comes from (summary pages). Exercises are numbered 1, 2, 3 on the
    page; synthesis problems are Review 8.1, 8.2 (numbering.py)."""
    courses_of = courses_of or (lambda pid: REPO.block_courses(note, pid))
    sols = {a.get("for"): body for a, body in top_level_divs(note.solutions) if "solution" in a["classes"]}
    draft = {a.get("for") for a, _ in top_level_divs(note.solutions)
             if "solution" in a["classes"] and a.get("status") == "draft"}
    out = []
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
        where = [f"from {note.display_title}"] if origin and not is_review else []
        side = " · ".join(where + ([src_label] if src_label else []))
        coding = note.coding.get(pid)
        if coding:                    # statement, starter, tests (SPEC §6.4); runnable.html adds the editor
            badge += "[Code]{.code-badge}"
            body = coding_body(coding)
        group = [f"{f} {{#{pid} .problem}}\n[{word} {shown}]{{.problem-title}}"
                 f"[{side}]{{.problem-source}}{badge}\n\n{body.strip()}\n{f}\n"]
        if a.get("solution") == "withheld":
            group.append("[Solution withheld: the source asks that solutions are not published.]"
                         "{.solution-withheld}\n")
        elif sols.get(pid, "").strip():   # empty TODO stubs are not shown
            sb = sols[pid]
            f2 = fence_for(sb)
            title = "Draft solution (not yet reviewed)" if pid in draft else "Solution"
            group.append(f'{f2} {{.callout-tip collapse="true" appearance="simple" title="{title}"}}\n'
                         f"{sb.strip()}\n{f2}\n")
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
        out.append(f'{fo} {{.problem-group data-courses="{cs}" data-item="{pid}" data-level="{lv}" {kind} '
                   f'data-source="{rid}" data-source-label="{rlabel}"{ydata}}}\n'
                   f'{inner}\n{fo}\n')
    return "\n".join(out)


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
    (Python) or a read-only view with the tests folded (C, SPEC §6.4 item 10)."""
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
        name = SVGS.get(textwrap.dedent(m.group(2)))
        inner = f"![](/tikz/{name}){{width={tikz.svg_width(name, TIKZ)}px}}" if name else "*(Figure available in the PDF version.)*"
        return "\n".join(ind + l for l in ["::: {.tikz-figure}", inner, ":::"])
    body = add_example_levels(body)
    if getattr(here, "id", None) in REPO.notes:          # numbered titles and captions (numbering.py)
        body = title_blocks(body, lambda d: block_title(d, here), anchor)
        body = caption_figures(body, lambda d: figure_label(d, here), anchor)
    body = RAW.sub(raw_sub, body)
    body = wrap_plain_ids(body)
    body = fix_claims(body)
    return link_refs(body, here)


def at(eid: str) -> str:
    """An @-reference to any entity: blocks by id, notes by their sec- label."""
    n = REPO.notes.get(eid)
    return "@" + (n.sec_label if n else eid)


def note_relations(note: Note) -> list[tuple[str, list[str]]]:
    """Typed relationships written at the note itself (not requires, shown as
    Prerequisites), grouped by type in registry order, for the page's meta line."""
    out = []
    links = [l for l in GRAPH.outgoing(note.id) if l.name != "requires"]
    for name in GRAPH.types:
        targets = [l.other for l in links if l.name == name]
        if targets:
            out.append((name, targets))
    return out


def connections(note: Note) -> str:
    """The page's closing "Connections" section (SPEC §17.6): relationships of
    its blocks (both directions), relationships pointing to the note, and
    references from other pages. Derived from relations.Graph; written as
    @-references, so labels follow numbering and the course filter."""
    def label(eid: str) -> str:
        return "This topic" if eid == note.id else at(eid)
    rel_rows, ref_rows, applied_rows, introduced_rows = [], [], [], []
    for eid in relations.page_entities(note):
        if eid != note.id:                                     # the note's own are in the meta line
            for l in GRAPH.outgoing(eid):
                rel_rows.append(f"- {label(eid)} *{GRAPH.word(l, True)}* {at(l.other)}")
        for l in GRAPH.incoming(eid):
            if l.name == "requires":                           # shown as "Leads to"
                continue
            if l.name == "practises":                          # a count link in the meta line instead
                continue
            if l.name == "applies":                            # its own group (SPEC §17.13.4)
                applied_rows.append(f"- {label(eid)} ← {at(l.other)}")
                continue
            if l.name == "introduces":                         # its own group (SPEC §17.16.6 item 4)
                introduced_rows.append(f"- {label(eid)} ← {at(l.other)}")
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
    if not rel_rows and not ref_rows and not applied_rows and not introduced_rows:
        return ""
    out = ["## Connections", "", "::: {.connections}"]
    if rel_rows:
        out += ["**Relationships**", ""] + rel_rows + [""]
    if introduced_rows:
        out += ["**Introduced in**", ""] + introduced_rows + [""]
    if applied_rows:
        out += ["**Applied in**", ""] + applied_rows + [""]
    if ref_rows:
        out += ["**Referenced by**", ""] + ref_rows + [""]
    return "\n".join(out + [":::"])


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


def practice_cards(items: list, filter_bar: bool = False, grid: bool = True) -> str:
    """Cards linking out to online practice problems: number, official title,
    the site's difficulty; the whole card opens the problem in a new tab."""
    e = html.escape
    counts = {d: sum(1 for _, n in items if n.extra.get("difficulty") == d) for d in ("easy", "medium", "hard")}
    words = {"easy": "Easy", "medium": "Medium", "hard": "Hard"}
    dist = "".join(f'<span class="lc-dot lc-{d}">{counts[d]} {words[d]}</span>' for d in counts if counts[d])
    head = (f'<div class="lc-head"><span class="lc-total">{len(items)} problem{"s" if len(items) != 1 else ""}</span>'
            f'{dist}<span class="lc-progress"></span></div>')
    if filter_bar:                    # the Practice page: chip rows by group that filter every grid below
        groups: dict[str, dict[str, list]] = {}          # group -> value -> [label, count], in first-seen order
        names: dict[str, str] = {"diff": "Difficulty", "judge": "Judge", "list": "List", "cf": "Codeforces rating"}
        for res, n in items:
            for g, v, lab in practice_facets(res, n):
                groups.setdefault(g, {}).setdefault(v, [lab, 0])[1] += 1
                if g == "diff":                          # every difficulty label says whose it is
                    names[g] = f"{res.title} difficulty"
                elif g.startswith("rating-"):
                    names.setdefault(g, f"{res.title} rating, 0–10 ({res.meta.get('rating_from')})")
                else:
                    names.setdefault(g, res.title)       # section rows are named after their judge
        order = {"diff": ("easy", "medium", "hard"), "cf": tuple(v for _, v, _ in CF_BANDS)}
        for g in groups:
            if g.startswith("rating-"):
                order[g] = tuple(v for _, v, _ in RATING_BANDS)
        def row(g: str, lead: str = "", tail: str = "") -> str:
            vals = groups.get(g, {})
            keys = (sorted(vals, key=order[g].index) if g in order
                    else sorted(vals, key=lambda v: vals[v][0].lower()) if g == "judge" else list(vals))
            chips = "".join(f'<button type="button" class="lc-chip{" lc-" + e(v) if g == "diff" else " lc-list"}" '
                            f'data-g="{e(g)}" data-v="{e(v)}">{e(vals[v][0])} <b>{vals[v][1]}</b></button>' for v in keys)
            return (f'<div class="lc-row" role="group" aria-label="{e(names[g])}">'
                    f'<span class="lc-row-label">{e(names[g])}</span><span class="lc-chips">{lead}{chips}{tail}</span></div>')
        sections = [g for g in groups if g not in ("diff", "judge", "list", "cf")]
        sections = [g for g in sections if g.startswith("rating-")] + [g for g in sections if not g.startswith("rating-")]
        head = ('<div class="lc-filter lc-filter-main">'     # All + difficulty: sticky while scrolling
                + row("diff", f'<button type="button" class="lc-chip active" data-g="all">All <b>{len(items)}</b></button>',
                      '<span class="lc-progress lc-progress-all"></span>')
                + '</div><div class="lc-filter lc-filter-more">'
                + "".join(row(g) for g in ("judge", "list", *sections, "cf") if g in groups)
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
            f'data-item="{e(n.id)}">'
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
        parts.append("## Exercises\n\n" + render_problems(note))
    practice = practice_nodes(note.id)
    if practice:
        parts.append("## Practice {.lc-section}\n\n" + practice_cards(practice))
    conn = connections(note)
    if conn:
        parts.append(conn)
    body = transform("\n\n".join(parts), note)

    meta = []
    if note.front.get("sources"):
        meta.append("Sources: " + ", ".join(f"`{s}`" for s in note.front["sources"]))
    reqs = [r for r in note.front.get("requires") or [] if r in notes]
    if reqs:
        meta.append("Prerequisites: " + ", ".join(f"[{notes[r].display_title}]({page_url(r)})" for r in reqs))
    nexts = REPO.dependents(note.id)
    if nexts:
        meta.append("Leads to: " + ", ".join(f"[{notes[r].display_title}]({page_url(r)})" for r in nexts))
    for word, targets in note_relations(note):
        meta.append(f"{word.capitalize()}: " + ", ".join(link_refs(at(x), note) for x in targets))
    bank = BANK_LINKS.get(note.id)
    if bank:                                    # private build: count of bank problems (SPEC §17.15.10)
        meta.append("题库: " + ", ".join(f"[{code} Ch {num}: {k}]({bank_url(cid, num)}?topic={note.id})"
                                        for cid, code, num, k in bank))
    if note.front.get("status") == "draft":
        meta.append("Status: draft")
    front: dict[str, object] = {"title": note.display_title}
    if note.aliases:   # redirect pages at the old addresses of a moved note
        front["aliases"] = [f"/notes/{a}.html" for a in note.aliases]
    head = "---\n" + yaml.safe_dump(front, allow_unicode=True) + "---\n\n"
    if meta:
        head += "[" + " · ".join(meta) + "]{.note-meta}\n\n"
    return head + body + "\n"


def branch_page(bid: str, btitle: str, members: list, bnum: int) -> str:
    """Numbered, book-style contents for one branch."""
    nex = sum(len(n.problem_sources) for n in members)
    counts = f"{len(members)} topics" + (f" · {nex} exercises" if nex else "")
    desc = REPO.branch_desc.get(bid, "")
    lines = ["---", yaml.safe_dump({"title": f"{bnum} {btitle}"}, allow_unicode=True).strip(), "---", "",
             f"[{desc + '. ' if desc else ''}{counts}]{{.branch-intro}}", "",
             "::: {.branch-toc}"]
    for n in members:
        items = n.key_items
        shown = " · ".join(items[:6]) + (" · …" if len(items) > 6 else "")
        lines.append(f"- [{n.num}]{{.toc-num}} [{n.title}]({page_url(n.id)})" +
                     (f" [{shown}]{{.toc-desc}}" if shown else ""))
    lines += [":::", "", "[Summary of this branch: definitions, results and all exercises →](summary.html)"
              "{.chapter-summary-link}", ""]
    graph = dep_graph([n.id for n in members], f"notes/{bid}/index.html")
    if graph:
        lines += ["## Prerequisites", "",
                  "[Arrows point from a prerequisite to the topics that need it. "
                  "Faded boxes are prerequisites from other branches. Colours follow your progress marks.]"
                  "{.graph-note}", "", graph, ""]
    return "\n".join(lines)


def rel_href(from_page: str, to_page: str) -> str:
    """Relative link between two site pages (raw HTML is not rewritten by Quarto)."""
    import posixpath
    return posixpath.relpath(to_page, posixpath.dirname(from_page))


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


def page(file: str, nav: str = ""):
    """Register a generated page; the navbar follows the order of registration."""
    def register(fn: Callable[[], str]) -> Callable[[], str]:
        PAGES.append(Page(file, nav, fn))
        return fn
    return register


@page("map.qmd", nav="Map")
def map_page() -> str:
    """Two-level map: one card per part, laid out in rows by prerequisite depth,
    with its branches and (on demand) their notes. Part-to-part edges are the
    note-level `requires` summed up; site/_assets/map.html draws and animates them."""
    import json
    esc = html.escape
    part_of = {bid: title for title, bs in REPO.parts for bid, _ in bs}
    field_of = {t: f for f, ts in REPO.fields for t in ts}
    slug = {t: "p-" + "".join(c if c.isalnum() else "-" for c in t.lower()) for t, _ in REPO.parts}
    weight: dict[tuple[str, str], int] = {}
    for n in REPO.topic_order():
        for r in REPO.requires(n):
            a, b = slug[part_of[REPO.notes[r].branch]], slug[part_of[REPO.notes[n].branch]]
            if a != b:
                weight[(a, b)] = weight.get((a, b), 0) + 1
    nodes = list(slug.values())
    dag = graphs.acyclic(weight)
    core = graphs.reduction(nodes, dag)
    pos = graphs.layout(nodes, dag)                     # (layer, order) -> rows top to bottom
    rows: dict[int, list[tuple[int, str]]] = {}
    for title, _ in REPO.parts:
        layer, order = pos[slug[title]]
        rows.setdefault(layer, []).append((order, title))
    branches = dict(REPO.parts)
    out = ['<div class="tmap" id="tmap">',
           '<div class="tmap-tools">'
           '<input type="search" class="tmap-search" placeholder="Find a topic…" aria-label="Find a topic">'
           '<div class="tmap-fields" role="group" aria-label="Field">'
           '<button type="button" class="active" data-field="">All</button>'
           + "".join(f'<button type="button" data-field="{esc(f)}" style="--fc:var(--field-{k % 4})">{esc(f)}</button>'
                     for k, f in enumerate(REPO.field_order()))
           + '</div><span class="tmap-legend"><i class="up"></i>needs <i class="down"></i>leads to</span></div>',
           '<div class="tmap-stage"><svg class="tmap-edges" aria-hidden="true"></svg>']
    k = 0
    for layer in sorted(rows):
        out.append('<div class="tmap-row">')
        for _, title in sorted(rows[layer]):
            field = field_of.get(title, "")
            fk = REPO.field_order().index(field) % 4 if field in REPO.field_order() else 3
            out.append(f'<section class="tmap-card" id="{slug[title]}" data-field="{esc(field)}" '
                       f'style="--i:{k};--fc:var(--field-{fk})" tabindex="-1">'
                       f'<header><span class="tmap-field">{esc(field)}</span><h3>{esc(title)}</h3>'
                       '<svg class="tmap-ring" viewBox="0 0 36 36" aria-hidden="true"><circle class="bg" r="15" cx="18" cy="18"/>'
                       '<circle class="fg" r="15" cx="18" cy="18"/></svg><span class="tmap-pct"></span></header>'
                       '<ul class="tmap-branches">')
            k += 1
            for bid, btitle in branches[title]:
                members = REPO.branch_members(bid)
                notes = "".join(f'<li><a href="{esc(rel_href("map.html", f"notes/{n.id}.html"))}" data-item="{esc(n.id)}">'
                                f'<span class="pg-dot" data-item="{esc(n.id)}"></span>{esc(n.display_title)}</a></li>'
                                for n in members)
                out.append(f'<li class="tmap-branch" data-branch="{esc(bid)}">'
                           f'<button type="button" aria-expanded="false"><span class="name">{esc(btitle)}</span>'
                           f'<span class="cnt">{len(members)}</span><span class="tmap-bar"></span></button>'
                           f'<div class="tmap-notes"><div><ol>{notes}</ol>'
                           f'<a class="tmap-open" href="{esc(rel_href("map.html", f"notes/{bid}/index.html"))}">Open branch →</a>'
                           '</div></div></li>')
            out.append('</ul></section>')
        out.append('</div>')
    data = {"edges": [[a, b, w, (a, b) in core] for (a, b), w in weight.items()]}
    out += ['</div>', f'<script type="application/json" id="tmap-data">{json.dumps(data)}</script>', '</div>']
    return ("---\ntitle: Map of topics\npage-layout: full\n---\n\n"
            "[Each card is a part; lines show which parts build on which (thicker = more links). "
            "Hover a card to trace what it needs and what it leads to; open a branch to see its topics. "
            "Colours follow your progress marks.]{.graph-note}\n\n"
            "```{=html}\n" + "\n".join(out) + "\n```\n")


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


def resource_page(res) -> str:
    """One resource: its details and hierarchy, and for each node what it covers,
    what cites it and what refers to it. Derived from the resource model and the
    relationship graph, like the Connections sections of note pages."""
    nnodes = len(res.nodes)
    courses = [c.code for c in REPO.courses if c.id in (res.meta.get("courses") or [])]
    info = [res.kind.replace("-", " ").capitalize() if res.kind else "Resource",
            f"edition {res.current}" if res.current else "", f"{nnodes} parts" if nnodes else "",
            ("used by " + ", ".join(courses)) if courses else "", "draft" if res.status == "draft" else ""]
    lines = ["---", yaml.safe_dump({"title": res.title}, allow_unicode=True).strip(), "---", "",
             "[" + " · ".join(x for x in info if x) + "]{.note-meta}", ""]
    own = node_links(res.id)
    pap = paper_of(res.id)
    if pap:                                  # SPEC §17.16.6 item 5
        own = " · ".join(x for x in [f"Paper note: [{pap.title}]({paper_url(pap.id)})", own] if x)
    if reader.has_reader(res):               # SPEC §17.16.11 item 5
        own = " · ".join(x for x in [f"Read the paper: [full text and sections]({paper_page_url(res)})", own] if x)
    if own:
        lines += [f"[{own}]{{.node-links}}", ""]

    def node(nid: str, depth: int) -> None:
        n = res.nodes[nid]
        loc = res.locator(nid)
        links = node_links(nid)
        if depth == 0:
            lines.extend([f"## {loc + ' ' if loc else ''}{n.title} {{#{nid}}}", ""])
            if links:
                lines.extend([f"[{links}]{{.node-links}}", ""])
        else:
            f = ":::"
            lines.extend([f"{f} {{#{nid} .resource-node}}",
                          (f"[{loc}]{{.node-loc}} " if loc else "")
                          + (f"**[{n.title}]({n.extra['url']})**" if n.extra.get("url") else f"**{n.title}**")
                          + level_badge(n.extra.get("difficulty"))]
                         + ([f"\n[{links}]{{.node-links}}"] if links else []) + [f, ""])
        for c in n.children:
            node(c, depth + 1)
    for root in res.roots:
        node(root, 0)
    return "\n".join(lines) + "\n"


@page("library.qmd", nav="Library")
def library_page() -> str:
    """The Library: public resources (private ones only in a private build, SPEC §17.9)."""
    rows = []
    for res in sorted(REPO.resources.values(), key=lambda r: r.title.lower()):
        covered = sum(1 for n in [res.id, *res.nodes] for l in GRAPH.outgoing(n) if l.name == "covers")
        cited = sum(len(GRAPH.cited_by.get(n, [])) for n in res.nodes)
        desc = " · ".join(x for x in [res.kind.replace("-", " ") if res.kind else "",
                                      f"{len(res.nodes)} parts" if res.nodes else "",
                                      f"{covered} topics covered" if covered else "",
                                      f"{cited} citations" if cited else ""] if x)
        rows.append(f"- [{res.title}]({library_url(res.id)})" + (f" [{desc}]{{.toc-desc}}" if desc else ""))
    return ("---\ntitle: Library\n---\n\n"
            "[Books, course notes and other resources the notes are built on. Each page shows a resource's "
            "chapters and sections, the topics each one teaches, and the notes and exercises that cite it.]"
            "{.summary-intro}\n\n" + ("\n".join(rows) if rows else "*No resources yet.*") + "\n")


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
    return [f"- [{p.title}]({project_url(p.id)}) [{project_info(p)}]{{.toc-desc}}"
            for p in sorted(projects, key=lambda p: p.title.lower())]


@page("practice.qmd", nav="Practice")
def practice_page() -> str:
    """All online practice problems, grouped by the part and branch of the
    first note each practises, with a difficulty filter (SPEC §17.12.7 item 6)."""
    items = practice_nodes()
    out = ["---", "title: Practice", "---", "",
           "[Problems on online judges that practise the notes. Each card opens the problem on its site; "
           "only the title, number and the site's difficulty (or a course's 0–10 rating) are kept here.]{.summary-intro}", ""]
    if not items:
        return "\n".join(out + ["*No practice problems yet.*", ""])
    out += [practice_cards(items, filter_bar=True, grid=False), ""]
    first: dict[str, Note] = {}       # problem node -> the first note it practises (a block's holder)
    for res, n in items:
        t = next((l.other for l in GRAPH.outgoing(n.id) if l.name == "practises"), "")
        note = REPO.notes.get(t) or REPO.notes.get(REPO.entities[t].holder if t in REPO.entities else "")
        if note is not None:
            first[n.id] = note
    for ptitle, branches in REPO.parts:
        rows = [(bid, btitle, [rn for rn in items if rn[1].id in first and first[rn[1].id].branch == bid])
                for bid, btitle in branches]
        rows = [r for r in rows if r[2]]
        if not rows:
            continue
        out += [f"## {ptitle}", ""]
        for bid, btitle, its in rows:
            out += [f"### {btitle}", "", practice_cards(its), ""]
            topics = []
            for _, n in its:
                note = first[n.id]
                if note.id not in topics:
                    topics.append(note.id)
            out += ["[Topics: " + ", ".join(f"[{REPO.notes[t].display_title}]({page_url(t)})" for t in topics)
                    + "]{.note-meta}", ""]
    loose = [rn for rn in items if rn[1].id not in first]      # practise no note (yet): still listed, last
    if loose:
        out += ["## No note yet", "", "[Problems whose idea has no note in this repo yet.]{.note-meta}", "",
                practice_cards(loose), ""]
    return "\n".join(out)


@page("projects.qmd", nav="Projects")
def projects_page() -> str:
    """The Projects page: public projects by stage (private ones never, SPEC §17.9)."""
    from projects import STAGES
    out = ["---", "title: Projects", "---", "",
           "[Course projects and personal projects: what was built, how, and which topics "
           "it puts to work. Each project's code is in its own repository.]{.summary-intro}", ""]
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


def paper_rows(resources) -> list[str]:
    rows = []
    for res in resources:
        pap = paper_of(res.id)
        desc = " · ".join(x for x in [paper_info(res), "paper note" if pap else "",
                                      "full text" if reader.has_reader(res) else ""] if x)
        rows.append(f"- [{pap.title if pap else res.title}]({paper_href(res)})" + (f" [{desc}]{{.toc-desc}}" if desc else ""))
    return rows


@page("papers.qmd", nav="Papers")
def papers_page() -> str:
    """The Papers page: public paper resources grouped by part and branch, oldest
    first, with the lineage graph (SPEC §17.16.6)."""
    out = ["---", "title: Papers", "---", "",
           "[Research papers behind the notes, by topic and year. Papers with a paper note have a write-up: "
           "the problem, the key idea, results and limitations.]{.summary-intro}", ""]
    items = paper_resources()
    if not items:
        return "\n".join(out + ["*No papers yet.*", ""])
    graph = lineage_graph([r.id for r in items], "papers.qmd")
    if graph:
        out += ["## Lineage", "", graph, ""]
    branch_of = {r.id: paper_branch(r) for r in items}
    for ptitle, branches in REPO.parts:
        rows = [(btitle, [r for r in items if branch_of[r.id] == bid]) for bid, btitle in branches]
        rows = [x for x in rows if x[1]]
        if not rows:
            continue
        out += [f"## {ptitle}", ""]
        for btitle, rs in rows:
            out += [f"### {btitle}", ""] + paper_rows(rs) + [""]
    loose = [r for r in items if not branch_of[r.id]]
    if loose:
        out += ["## Not linked to a topic yet", ""] + paper_rows(loose) + [""]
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
        out += [f"## Chapter {ch['num']}" + (f" · {ch['title']}" if ch["title"] else ""), ""]
        if summary_of(ch["num"]):
            out += [f"[Chapter summary →](/{summary_of(ch['num'])}.html){{.chapter-summary-link}}", ""]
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
        out.append("")
    return out


def reading_summary(c, chap, page_path: str, in_scope) -> str:
    """The chapter summary of a reading course (item 5.2), grouped by point: card,
    Before you read, Introduces and Covers, Builds on / built on by, exercises."""
    cx = ctx()
    title = f"{c.code} Chapter {chap.num} · {chap.title}: Summary"
    lines = ["---", yaml.safe_dump({"title": title}, allow_unicode=True).strip(), "---", "",
             f"[The papers of this chapter with what to know before reading them, what they introduce and "
             f"cover, and where they sit in the lineage. Use the filters; print for a review sheet.]{{.summary-intro}}", "",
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
                probs = cx.render_problems(n, keep=lambda pid, n=n: in_scope(n, pid), origin=True)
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
    return ("---\ntitle: PDF\n---\n\n"
            "[Choose what to print. **Save as PDF** prints from the browser, at once and in any combination "
            "(including your progress marks). The **commands** build a typeset PDF, or its LaTeX source, "
            "with the same choices: run them in a terminal at the repository root.]{.summary-intro}\n\n"
            "[$\\,$]{.d-none}\n\n"                       # loads MathJax for the assembled content
            "```{=html}\n<div class=\"export-builder\"></div>\n<div id=\"export-output\"></div>\n```\n")


def ctx():
    """What summaries.py needs from the site build."""
    from types import SimpleNamespace
    return SimpleNamespace(fence_for=fence_for, page_url=page_url, transform=transform,
                           render_problems=render_problems, dep_graph=dep_graph,
                           block_number=lambda bid, nid: num(NUMBERING.block(bid), nid) if NUMBERING.block(bid) else "",
                           block_courses=REPO.block_courses, review_courses=REPO.review_courses)


HOME_LINKS = [("map.qmd", "Map", "How the topics build on each other", "diagram-3"),
              ("library.qmd", "Library", "Books and course notes behind the notes", "book"),
              ("practice.qmd", "Practice", "Online judge problems by topic", "code-square"),
              ("export.qmd", "PDF", "Print any selection, or get its LaTeX command", "printer")]


def field_colour(field: str) -> str:
    """The field's colour, as on the Map page (styles.css --field-0..3)."""
    order = REPO.field_order()
    return f"var(--field-{order.index(field) % 4 if field in order else 3})"


def home_header(stats: list[tuple[int, str, str]], sections: list[str]) -> list[str]:
    """Home page header: title and lead, totals (count, singular, plural), links
    to the other pages, jump links to the sections (fields get their colour)."""
    import html
    import re
    have = {pg.file for pg in PAGES}
    stat = "".join(f'<div class="home-stat"><b>{n:,}</b><span>{one if n == 1 else many}</span></div>'
                   for n, one, many in stats)
    links = "".join(f'<a class="home-link" href="{f.replace(".qmd", ".html")}" title="{d}">'
                    f'<i class="bi bi-{icon}" aria-hidden="true"></i><b>{t}</b></a>' for f, t, d, icon in HOME_LINKS if f in have)
    jump = "".join(f'<a href="#{re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")}" style="--fc:{field_colour(s)}">'
                   f'{html.escape(s)}</a>' for s in dict.fromkeys(sections))
    return ["---", "pagetitle: Study Notes", "page-layout: full", "toc: false", "---", "",
            "```{=html}",
            '<header class="home-hero"><div class="home-title" role="heading" aria-level="1">Study Notes</div>'
            '<p class="home-lead">Personal study notes, organised by topic rather than by course: definitions, results, '
            'proofs and worked exercises, each written once and linked to every course that uses it.</p>'
            f'<div class="home-stats">{stat}</div></header>',
            f'<nav class="home-links">{links}</nav>',
            f'<nav class="home-jump" aria-label="Sections">{jump}</nav>',
            "```", ""]


def part_cards(heading: str, parts: list[tuple[str, list]]) -> list[str]:
    """Home page: one card per part (its title) that opens to its branches;
    parts are (title, branch rows of (href, title, desc, num, meta, note count))."""
    import html
    esc = html.escape
    cards = []
    for title, rows in parts:
        branches = "".join(f'<li><a href="{r[0]}" title="{esc(r[2])}"><span class="contents-num">{r[3]}</span>'
                           f'{esc(r[1])}</a></li>' for r in rows)
        cards.append(f'<li class="part-card"><details><summary><span class="contents-title">{esc(title)}</span></summary>'
                     f'<ol class="part-branches">{branches}</ol></details></li>')
    return [f'::: {{.contents-field style="--fc:{field_colour(heading)}"}}', f"## {heading}", "",
            "```{=html}",
            '<ul class="contents-list part-list">\n' + "\n".join(cards) + "\n</ul>", "```", ":::", ""]


def contents_block(heading: str, rows: list, level: int = 2) -> list[str]:
    """A card grid for the home page: rows of (href, title, desc, num[, meta]); meta is not shown."""
    import html
    items = "\n".join(
        f'<li><a href="{r[0]}">'
        + (f'<span class="contents-num">{r[3]}</span>' if r[3] else "")
        + f'<span class="contents-title">{html.escape(r[1])}</span>'
        + (f'<span class="contents-desc">{html.escape(r[2])}</span>' if r[2] else "")
        + "</a></li>"
        for r in rows)
    return [f'::: {{.contents-field style="--fc:{field_colour(heading)}"}}', f"{'#' * level} {heading}", "", "```{=html}",
            f'<ul class="contents-list">\n{items}\n</ul>', "```", ":::", ""]
