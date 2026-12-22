"""The index of the site search (site/_assets/search.html).

The search palette finds things of several kinds: notes, named blocks,
branches, pages, courses, exercises, papers, online practice problems
(their judge's page), and the text of every page (Quarto's search.json).
Each kind is a *source*. This module writes

    site/search/manifest.json   the sources, in ranking order, and how to use them
    site/search/<id>.json       one table of rows per source built here

and the page script reads the manifest, so a new source needs one function
here and one entry in SOURCES; the palette changes only if the source needs
its own row layout (S.search.register in search.html).

A manifest entry: id; file (site-relative); format ("table": a file written
here; "quarto": Quarto's search.json); weight (ranking factor of its rows);
kind_weight (a weight per block-kind prefix, overriding weight); icon (a
Bootstrap icon class, or "bar": the colour bar of the row's block kind); cap
(at most this many rows of one group `g` in the results); lazy (fetched only
when a query needs it); after (searched after the other sources, shown under
a rule, skipping pages they already found); limit (most rows shown of an
`after` source); row (the name of a registered row layout, default
"default"); facets (the facets its rows have: facet -> the column that holds
the value, or "=value" for one value for every row).

A table file: {"cols": [...], "values": {col: [...]}, "rows": [[...], ...]}.
Columns:
    t  title as shown ($TeX$ kept)
    h  href, site-relative; one starting with '#' is relative to g
    p  the line under the title
    m  the words the query is matched against (default: t)
    c  context words, matched at a lower weight (default: p)
    g  group (for cap; the page of a '#' href)
    k  kind prefix of a block (kind_weight, the colour bar)
    s  solution of a problem: "s" reviewed, "d" draft, "w" withheld, none
    pt part (a facet value), cs courses (a list of facet values), o origin,
    j  judge, ls lists (facet values of a practice problem)
A source may add its own columns and build a column from others with a
template in the manifest (`templates`: {"t": "{l} ({m})"}), so a string is not
stored twice. A column listed in `values` holds an index into that list:
strings repeated across rows (paths, note pages) are stored once. A missing or
null cell takes the default above.

Facets are what a query can filter by ("kind:thm course:6.046 matroid", see
FACETS): the manifest lists each facet's values as [id, label, names], with
`empty` the value of a row that has no cell. A query value selects the values
one of whose names starts with it, compared by norm(). A row of a source
without the facet never passes a filter on it. A facet is named in a query by
its name or a start of it: the first facet in manifest order that starts so.

Relation facets ("uses:bayes", "used-by:thm-x", "references:...") come from
meta/relations.yml, one per type and one per inverse, plus the @-references:
a row passes when it has that relationship with an entity the value names.
Their values are the entities at the other ends, in search/entities.json
(fetched when a query first names such a facet; the manifest gives `file`
instead of `values`, and their ids are positions in that list). A row holds
them in column r: {facet: [entity, ...]}; a source with relations=True
declares every relation facet as "r.<facet>".

Built only from the model (build/model.py), the numbering (web.NUMBERING) and
the kind registry (build/kinds.py). Public only: never reads the private store.
"""

from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from pathlib import Path
from typing import Callable

import kinds
import model
import relations
import web


class Table:
    """Rows of one source, with the columns in `shared` stored once per value."""

    def __init__(self, cols: list[str], shared: tuple[str, ...] = ()):
        self.cols = cols
        self.shared: dict[str, dict] = {c: {} for c in shared}
        self.rows: list[list] = []

    def add(self, **cells) -> None:
        unknown = set(cells) - set(self.cols)
        if unknown:
            raise ValueError(f"unknown search columns: {sorted(unknown)}")
        row = []
        for c in self.cols:
            v = cells.get(c)
            if c in self.shared and v is not None:
                if isinstance(v, list):
                    v = tuple(v)
                v = self.shared[c].setdefault(v, len(self.shared[c]))
            row.append(v)
        while row and row[-1] is None:
            row.pop()
        self.rows.append(row)

    def json(self) -> dict:
        return {"cols": self.cols, "values": {c: list(d) for c, d in self.shared.items()}, "rows": self.rows}


@dataclass
class Context:
    """What the sources read: the repository, the notes, branch numbers, the
    navbar pages as (title, href)."""
    repo: model.Repo
    notes: dict
    branch_num: dict
    pages: list[tuple[str, str]]
    _branches: dict = field(default_factory=dict)

    _rel: dict = field(default_factory=dict)
    entities: dict = field(default_factory=dict)      # entity id -> position in entities.json

    def rel(self, eid: str) -> dict | None:
        """The relation facets of an entity: {facet: [entity position, ...]}."""
        if not self._rel:
            g = web.GRAPH
            add = lambda a, facet, b: self._rel.setdefault(a, {}).setdefault(facet, []).append(b)
            for r in g.relations:
                t = g.types[r.type]
                add(r.source, slug(t.name), r.target)
                add(r.target, slug(t.name if t.symmetric else t.inverse), r.source)
            for ref in g.references:
                add(ref.source, "references", ref.target)
                add(ref.target, "referenced-by", ref.source)
        got = self._rel.get(eid)
        if not got:
            return None
        return {f: sorted({self.entities.setdefault(x, len(self.entities)) for x in xs}) for f, xs in got.items()}

    def part(self, n) -> str | None:
        """The part facet value of a note: its part's slug."""
        for title, bs in self.repo.parts:
            if any(b == n.branch for b, _ in bs):
                return slug(title)
        return None

    def courses(self, n, bid: str | None = None) -> list[str] | None:
        """Course facet values of a note, or of one of its blocks."""
        return (self.repo.block_courses(n, bid) if bid else self.repo.note_courses(n)) or None

    def branches(self) -> dict:
        """branch id -> (part title, numbered branch title), for the numbered branches."""
        if not self._branches:
            for part, bs in self.repo.parts:
                for bid, t in bs:
                    if bid in self.branch_num:
                        self._branches[bid] = (part, f"{self.branch_num[bid]} {t}")
        return self._branches


@dataclass
class Source:
    id: str
    build: Callable[[Context], Table] | None      # None: a file this module does not write
    weight: float
    icon: str
    file: str = ""
    format: str = "table"
    kind_weight: dict = field(default_factory=dict)
    cap: int = 0
    limit: int = 0
    lazy: bool = False
    after: bool = False
    row: str = "default"
    templates: dict = field(default_factory=dict)
    facets: dict = field(default_factory=dict)
    relations: bool = False           # its rows have the relation facets (column r)

    def spec(self) -> dict:
        d = {"id": self.id, "file": self.file or f"search/{self.id}.json", "format": self.format,
             "weight": self.weight, "icon": self.icon}
        for k in ("kind_weight", "cap", "limit", "lazy", "after", "templates", "facets"):
            if getattr(self, k):
                d[k] = getattr(self, k)
        if self.row != "default":
            d["row"] = self.row
        if self.relations:
            d["facets"] = {**self.facets, **{f: f"r.{f}" for f in RELATION_FACETS}}
        return d


# ---------- sources

def initials(note) -> str | None:
    """The abbreviations of a note's topic: initials of consecutive words of its title
    (BFS for Breadth-First Search), kept only if the note itself writes them in capitals."""
    runs: set[str] = set()
    for part in re.split(r"[:,;()]", note.display_title.lower()):
        ws = [w for w in re.findall(r"[a-z]+", part) if w not in ("a", "an", "and", "for", "in", "of", "the", "to")]
        runs |= {"".join(w[0] for w in ws[i:j]).upper() for i in range(len(ws)) for j in range(i + 2, len(ws) + 1)}
    text = " ".join(f.raw for f in note.files.values())
    return " ".join(sorted(r.lower() for r in runs if re.search(rf"(?<![A-Za-z\\]){r}s?(?![A-Za-z])", text))) or None


def notes_source(cx: Context) -> Table:
    tb = Table(["t", "h", "p", "pt", "cs", "r", "al"], shared=("p", "pt", "cs"))
    br = cx.branches()
    for n in cx.notes.values():
        part, title = br.get(n.branch, ("", ""))
        tb.add(t=n.display_title, h=f"notes/{n.id}.html", p=f"{part} › {title}" if title else "",
               pt=cx.part(n), cs=cx.courses(n), r=cx.rel(n.id), al=initials(n))
    return tb


def blocks_source(cx: Context) -> Table:
    """Every block with a name and a kind, labelled as the page shows it:
    t = 'Theorem 8.1.2 (Name)' from l and m; c = kind word and note title."""
    tb = Table(["l", "h", "p", "m", "w", "n", "g", "k", "pt", "cs", "r"], shared=("p", "w", "n", "g", "pt", "cs"))
    br = cx.branches()
    for n in cx.notes.values():
        btitle = br.get(n.branch, ("", ""))[1]
        path = n.display_title + (f" › {btitle}" if btitle else "")
        pt = cx.part(n)
        for name in model.PAGE_FILES:
            if name not in n.files:
                continue
            for d in n.files[name].divs:
                k = kinds.of(d.id)
                if not (d.id and d.name and k):
                    continue
                label = f"{k.word} {web.NUMBERING.block(d.id)}".strip()
                tb.add(l=label, h=f"#{d.id}", p=path, m=d.name, w=k.word, n=n.display_title,
                       g=f"notes/{n.id}.html", k=k.prefix, pt=pt, cs=cx.courses(n, d.id), r=cx.rel(d.id))
    return tb


def branches_source(cx: Context) -> Table:
    tb = Table(["t", "h", "p", "pt"], shared=("p", "pt"))
    for bid, (part, title) in cx.branches().items():
        tb.add(t=title, h=f"notes/{bid}/index.html", p=part, pt=slug(part))
    return tb


def pages_source(cx: Context) -> Table:
    tb = Table(["t", "h", "c"])
    for title, href in cx.pages:
        tb.add(t=title, h=href, c="")
    return tb


def courses_source(cx: Context) -> Table:
    tb = Table(["t", "h", "c"])
    for c in cx.repo.courses:
        tb.add(t=c.code + (f" – {c.name}" if c.name else ""), h=f"courses/{c.id}.html", c="")
    return tb


FENCE = re.compile(r"^(```|~~~).*?^\1\s*$", re.S | re.M)     # code blocks
REF = re.compile(r"\(?@([a-z]+-[\w-]+)\)?")
MARKUP = [
    (re.compile(r"^\s*:::.*$|^\s*#+\s*", re.M), " "),           # div fences, heading marks
    (re.compile(r"!\[[^\]]*\]\([^)]*\)"), " "),                  # images
    (re.compile(r"\{[.#][^}]*\}"), " "),                            # attributes
    (re.compile(r"\*\*|__|(?<![\w$\\])[*_](?=\S)|(?<=\S)[*_](?![\w$])|`"), ""),   # emphasis, code marks
]
SPAN = re.compile(r"\[([^\[\]]*)\](?:\([^)]*\)|\{[^}]*\})")
STATEMENT = 240                     # characters of a problem statement kept for matching and display


# math as Pandoc reads it: $$...$$, or $...$ with no space inside either
# dollar and no digit after the closing one ("$5 and $10" is not math)
MATH = re.compile(r"(\$\$.+?\$\$|(?<!\\)\$(?![\s$]).*?(?<![\s\\])\$(?!\d))", re.S)
ESCAPE = re.compile(r"\\([_*$\[\]#`])")


def plain(text: str, limit: int = STATEMENT) -> str:
    """The start of a Markdown statement as one line of text with its $TeX$
    (a dollar sign in the text stays escaped, \\$): no code blocks, fences,
    links or emphasis marks (outside math);
    @-references become the kind word; cut at a word end outside math, at
    most `limit` characters."""
    t = REF.sub(lambda m: kinds.word(m.group(1)) or "", FENCE.sub(" ", text))
    parts = MATH.split(t)
    for i in range(0, len(parts), 2):             # the text between math
        u = ESCAPE.sub(lambda m: f"\x00{ord(m.group(1))}\x01", parts[i])
        while True:                               # links and spans, innermost first: [[2.9.1]{.num}](x.html)
            v = SPAN.sub(r"\1", u)
            if v == u:
                break
            u = v
        for rx, to in MARKUP:
            u = rx.sub(to, u)
        parts[i] = re.sub("\x00(\\d+)\x01", lambda m: "\\$" if m.group(1) == "36" else chr(int(m.group(1))), u)
    for i in range(1, len(parts), 2):             # display math inline, on one line
        parts[i] = "$" + " ".join(parts[i].strip("$").split()) + "$"
    t = " ".join("".join(parts).split())
    if len(t) <= limit:
        return t
    out = ""
    for i, part in enumerate(MATH.split(t)):
        room = limit - len(out)
        if len(part) <= room:
            out += part
        else:
            if i % 2 == 0:                        # text: up to its last space that fits
                out += part[:room].rsplit(" ", 1)[0] if " " in part[:room] else ""
            break
    return out.rstrip(" ,;:") + " …"


def problems_source(cx: Context) -> Table:
    """Every exercise of a note: its label as references show it ('Exercise
    8.1.3'), the note, the cited source, the start of the statement, and
    whether it has a solution."""
    tb = Table(["l", "h", "n", "p", "m", "g", "s", "o", "pt", "cs", "r"], shared=("n", "p", "g", "o", "pt", "cs"))
    for n in cx.notes.values():
        pt = cx.part(n)
        sols = {d.attrs.get("for"): d for d in n.solution_divs}
        for pr in n.problems:
            if not pr.id:
                continue
            src = pr.attrs.get("source", "")
            sol = sols.get(pr.id)
            state = ("w" if pr.attrs.get("solution") == "withheld"
                     else None if not (sol and sol.body.strip())
                     else "d" if sol.attrs.get("status") == "draft" else "s")
            tb.add(l=web.NUMBERING.label(pr.id, n), h=f"#{pr.id}", n=n.display_title,
                   p=cx.repo.sources.label(src) if src else None, m=plain(pr.body) or None,
                   g=f"notes/{n.id}.html", s=state, o=pr.attrs.get("origin") or None, pt=pt,
                   cs=cx.courses(n, pr.id), r=cx.rel(pr.id))
    return tb


def papers_source(cx: Context) -> Table:
    """Every paper (resource of kind paper): its page, year and authors; the
    authors' full names and the summary are context."""
    tb = Table(["t", "h", "p", "c", "pt", "cs", "r"], shared=("pt",))
    part_of = {b: slug(t) for t, bs in cx.repo.parts for b, _ in bs}
    for res in web.paper_resources():
        pap = web.paper_of(res.id)
        authors = " ".join(str(a) for a in res.meta.get("authors") or [])
        info = web.paper_info(res)
        courses = [c.id for c in cx.repo.courses if c.reading for pt in c.points if pt.paper == res.id]
        tb.add(t=pap.title if pap else res.title, h=web.paper_href(res).lstrip("/"), p=info,
               c=f"{info} {authors} {res.slug.replace('-', ' ')} {plain(web.paper_summary(res.id), 400)}",
               pt=part_of.get(web.paper_branch(res)), cs=list(dict.fromkeys(courses)) or None, r=cx.rel(res.id))
    return tb


def practice_source(cx: Context) -> Table:
    """Every online practice problem (SPEC §17.12.7 item 6): title and number,
    its judge's page; the judge, its section and the notes it practises are
    the line under the title."""
    tb = Table(["t", "h", "p", "m", "c", "j", "ls", "pt", "r"], shared=("j", "ls", "pt"))
    part_of = {b: slug(t) for t, bs in cx.repo.parts for b, _ in bs}
    for res, n in web.practice_nodes():
        loc = res.locator(n.id)
        labels = {str(x["id"]): str(x["label"]) for x in res.meta.get("lists") or []}
        lists = [str(x) for x in n.extra.get("lists") or []]
        sec = res.nodes.get(n.parent) if n.parent else None
        notes = [cx.notes[l.other] for l in web.GRAPH.outgoing(n.id) if l.name == "practises" and l.other in cx.notes]
        where = " ".join(x for x in [res.title, f"#{loc}" if loc else "",
                                     sec.title if sec is not None and sec.kind == "section" else ""] if x)
        tb.add(t=n.title, h=str(n.extra.get("url", "")), p=" · ".join([where, *(x.display_title for x in notes)]),
               m=f"{n.title} {loc}", c=" ".join([res.title, res.id.removeprefix("res-"), *(labels.get(x, x) for x in lists),
                                                 *(x.display_title for x in notes)]),
               j=res.id.removeprefix("res-"), ls=lists or None, pt=part_of.get(notes[0].branch) if notes else None,
               r=cx.rel(n.id))
    return tb


# In ranking order: on equal scores, earlier sources come first.
SOURCES: list[Source] = [
    Source("notes", notes_source, 1, "bi-file-text", facets={"kind": "=note", "part": "pt", "course": "cs"},
           relations=True),
    Source("blocks", blocks_source, 0.9, "bar", cap=2, templates={"t": "{l} ({m})", "c": "{w} {n}"},
           kind_weight={k.prefix: 0.6 for k in kinds.KINDS if k.group == "remark"},
           facets={"kind": "k", "part": "pt", "course": "cs"}, relations=True),
    Source("branches", branches_source, 0.8, "bi-folder2", facets={"kind": "=branch", "part": "pt"}),
    Source("pages", pages_source, 0.85, "bi-compass", facets={"kind": "=page"}),
    Source("courses", courses_source, 0.6, "bi-compass", facets={"kind": "=course"}),
    Source("papers", papers_source, 0.85, "bi-journal-text", facets={"kind": "=paper", "part": "pt", "course": "cs"},
           relations=True),
    Source("problems", problems_source, 1, "bi-pencil-square", lazy=True, after=True, cap=2, limit=6,
           row="problem", templates={"t": "{l} · {n}", "c": "{l} {n} {p}"},
           facets={"kind": "=prob", "part": "pt", "course": "cs", "origin": "o", "status": "s"}, relations=True),
    Source("practice", practice_source, 1, "bi-box-arrow-up-right", lazy=True, after=True, limit=6,
           facets={"kind": "=practice", "part": "pt", "judge": "j", "list": "ls"}, relations=True),
    Source("text", None, 1, "bi-text-left", file="search.json", format="quarto", lazy=True, after=True),
]


# ---------- facets: name -> (values(cx) as [(id, label, more names)], value of an empty cell)

def norm(s: str) -> str:
    """A facet name or query value compared: lower case, letters, digits and
    dots only ("MIT 6.046" -> "mit6.046"); search.html does the same."""
    return re.sub(r"[^a-z0-9.]", "", s.lower())


def slug(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")


def kind_values(cx: Context) -> list:
    pages: list[tuple[str, str, list[str]]] = [("note", "Note", []), ("branch", "Branch", []),
                                                ("page", "Page", []), ("course", "Course", []),
                                                ("paper", "Paper", []), ("practice", "Practice problem", ["oj"])]
    return pages + [(k.prefix, k.word, [k.cls] if k.cls else []) for k in kinds.KINDS]


def course_values(cx: Context) -> list:
    return [(c.id, c.code, [c.code, *c.code.split(), c.name]) for c in cx.repo.courses]


def part_values(cx: Context) -> list:
    return [(slug(t), t, t.split()) for t, _ in cx.repo.parts]


def origin_values(cx: Context) -> list:
    seen = sorted({p.attrs.get("origin") for n in cx.notes.values() for p in n.problems} - {None, ""})
    return [(o, o.capitalize(), []) for o in seen]


def status_values(cx: Context) -> list:
    return [("s", "Solution", ["solved"]), ("d", "Draft solution", ["draft"]),
            ("w", "Solution withheld", ["withheld"]), ("n", "No solution", ["none", "unsolved"])]


def judge_values(cx: Context) -> list:
    judges = {res.id: res for res, _ in web.practice_nodes()}
    return [(r.id.removeprefix("res-"), r.title, []) for r in judges.values()]


def list_values(cx: Context) -> list:
    seen: dict[str, str] = {}
    for res, _ in web.practice_nodes():
        for x in res.meta.get("lists") or []:
            seen.setdefault(str(x["id"]), str(x["label"]))
    return [(k, v, []) for k, v in seen.items()]


FACETS: dict[str, tuple[Callable[[Context], list], str]] = {
    "kind": (kind_values, ""),
    "course": (course_values, ""),
    "part": (part_values, ""),
    "origin": (origin_values, ""),
    "status": (status_values, "n"),
    "judge": (judge_values, ""),
    "list": (list_values, ""),
}


def relation_facets() -> list[str]:
    """Relation facet names in meta/relations.yml order: each type, then its
    inverse (one name for a symmetric type), then the @-references."""
    out: list[str] = []
    for t in relations.load_types().values():
        out += [slug(t.name)] + ([] if t.symmetric else [slug(t.inverse)])
    return out + ["references", "referenced-by"]


RELATION_FACETS = relation_facets()
ENTITIES = "search/entities.json"


def entity_label(cx: Context, eid: str) -> str:
    """An entity as the pages name it: '1.4 Bayes' Theorem', 'Theorem 1.4.3 (Bayes' Theorem)'."""
    if eid in cx.notes:
        return cx.notes[eid].display_title
    e = cx.repo.entities.get(eid)
    if e is None:
        return eid
    k = kinds.of(eid)
    reviews = {rv.id: rv for rv in cx.repo.reviews.values()}      # review folders, by their own id
    holder = cx.notes.get(e.holder) or reviews.get(e.holder)
    if holder is not None and k:
        if k.prefix == "prob":                     # 'Exercise 8.1.3', 'Review 8.1'
            return web.NUMBERING.label(eid, holder)
        label = f"{k.word} {web.NUMBERING.block(eid)}".strip()
        return f"{label} ({e.title})" if e.title else label
    return e.title or eid


def entities(cx: Context) -> dict:
    """The values of every relation facet: the entities rows point to, by position."""
    vals = []
    for eid, i in sorted(cx.entities.items(), key=lambda x: x[1]):
        label = entity_label(cx, eid)
        name = cx.repo.entities[eid].title if eid in cx.repo.entities else ""
        name = name or label                       # names: the id (a note's last folder), the title and its words
        words_ = [w for w in map(norm, name.split()) if len(w) > 2]
        names = list(dict.fromkeys(x for x in [norm(eid.rsplit("/", 1)[-1]), norm(name), *words_] if x))
        vals.append([i, label, names])
    return {"values": vals}


def facets(cx: Context) -> dict:
    out = {}
    for name, (values, empty) in FACETS.items():
        vals = []
        for vid, label, more in values(cx):
            names = list(dict.fromkeys(x for x in map(norm, [vid, label, *more]) if x))
            vals.append([vid, label, names])
        out[name] = {"values": vals, **({"empty": empty} if empty else {})}
    for name in RELATION_FACETS:
        out[name] = {"file": ENTITIES}
    return out


def manifest(cx: Context) -> dict:
    return {"sources": [s.spec() for s in SOURCES], "facets": facets(cx),
            "colours": {k.prefix: k.colour for k in kinds.KINDS if k.colour}}


def check_facets(src: Source, tb: Table, fx: dict) -> None:
    """Every facet cell of a table is a value of its facet."""
    for name, col in src.facets.items():
        if name in RELATION_FACETS:
            continue
        ids = {v[0] for v in fx[name]["values"]}
        if col.startswith("="):
            got = {col[1:]}
        else:
            got = set()
            for v in (tb.shared[col] if col in tb.shared else
                      [r[tb.cols.index(col)] for r in tb.rows if len(r) > tb.cols.index(col)]):
                got |= set(v) if isinstance(v, (tuple, list)) else {v} - {None}
        if got - ids:
            raise ValueError(f"search source {src.id}: {name} values not in the facet: {sorted(got - ids)[:5]}")


def write(out: Path, repo, notes: dict, branch_num: dict, pages: list[tuple[str, str]]) -> None:
    """Write site/search/ (out): the manifest and the table of every source built here."""
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.json"):
        old.unlink()
    cx = Context(repo, notes, branch_num, pages)
    dump = lambda p, d: p.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    m = manifest(cx)
    for s in SOURCES:
        if s.build:
            tb = s.build(cx)
            check_facets(s, tb, m["facets"])
            dump(out / f"{s.id}.json", tb.json())
    dump(out / "manifest.json", m)
    dump(out.parent / ENTITIES, entities(cx))       # after the tables: they number the entities
