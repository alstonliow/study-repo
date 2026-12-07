"""The index of the site search (site/_assets/search.html).

The search palette finds things of several kinds: notes, named blocks,
branches, pages, courses, exercises, and the text of every page (Quarto's search.json).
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
`after` source); row (the name of a registered row
layout, default "default").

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
A source may add its own columns and build a column from others with a
template in the manifest (`templates`: {"t": "{l} ({m})"}), so a string is not
stored twice. A column listed in `values` holds an index into that list:
strings repeated across rows (paths, note pages) are stored once. A missing or
null cell takes the default above.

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

    def spec(self) -> dict:
        d = {"id": self.id, "file": self.file or f"search/{self.id}.json", "format": self.format,
             "weight": self.weight, "icon": self.icon}
        for k in ("kind_weight", "cap", "limit", "lazy", "after", "templates"):
            if getattr(self, k):
                d[k] = getattr(self, k)
        if self.row != "default":
            d["row"] = self.row
        return d


# ---------- sources

def notes_source(cx: Context) -> Table:
    tb = Table(["t", "h", "p"], shared=("p",))
    br = cx.branches()
    for n in cx.notes.values():
        part, title = br.get(n.branch, ("", ""))
        tb.add(t=n.display_title, h=f"notes/{n.id}.html", p=f"{part} › {title}" if title else "")
    return tb


def blocks_source(cx: Context) -> Table:
    """Every block with a name and a kind, labelled as the page shows it:
    t = 'Theorem 8.1.2 (Name)' from l and m; c = kind word and note title."""
    tb = Table(["l", "h", "p", "m", "w", "n", "g", "k"], shared=("p", "w", "n", "g"))
    br = cx.branches()
    for n in cx.notes.values():
        btitle = br.get(n.branch, ("", ""))[1]
        path = n.display_title + (f" › {btitle}" if btitle else "")
        for name in model.PAGE_FILES:
            if name not in n.files:
                continue
            for d in n.files[name].divs:
                k = kinds.of(d.id)
                if not (d.id and d.name and k):
                    continue
                label = f"{k.word} {web.NUMBERING.block(d.id)}".strip()
                tb.add(l=label, h=f"#{d.id}", p=path, m=d.name, w=k.word, n=n.display_title,
                       g=f"notes/{n.id}.html", k=k.prefix)
    return tb


def branches_source(cx: Context) -> Table:
    tb = Table(["t", "h", "p"], shared=("p",))
    for bid, (part, title) in cx.branches().items():
        tb.add(t=title, h=f"notes/{bid}/index.html", p=part)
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
    (re.compile(r"\[([^\]]*)\]\([^)]*\)|\[([^\]]*)\]\{[^}]*\}"), r"\1\2"),   # links, spans
    (re.compile(r"\{[.#][^}]*\}"), " "),                            # attributes
    (re.compile(r"\*\*|__|(?<![\w$\\])[*_](?=\S)|(?<=\S)[*_](?![\w$])|`"), ""),   # emphasis, code marks
]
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
    tb = Table(["l", "h", "n", "p", "m", "g", "s"], shared=("n", "p", "g"))
    for n in cx.notes.values():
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
                   g=f"notes/{n.id}.html", s=state)
    return tb


# In ranking order: on equal scores, earlier sources come first.
SOURCES: list[Source] = [
    Source("notes", notes_source, 1, "bi-file-text"),
    Source("blocks", blocks_source, 0.9, "bar", cap=2, templates={"t": "{l} ({m})", "c": "{w} {n}"},
           kind_weight={k.prefix: 0.6 for k in kinds.KINDS if k.group == "remark"}),
    Source("branches", branches_source, 0.8, "bi-folder2"),
    Source("pages", pages_source, 0.85, "bi-compass"),
    Source("courses", courses_source, 0.6, "bi-compass"),
    Source("problems", problems_source, 1, "bi-pencil-square", lazy=True, after=True, cap=2, limit=6,
           row="problem", templates={"t": "{l} · {n}", "c": "{l} {n} {p}"}),
    Source("text", None, 1, "bi-text-left", file="search.json", format="quarto", lazy=True, after=True),
]


def manifest() -> dict:
    return {"sources": [s.spec() for s in SOURCES],
            "colours": {k.prefix: k.colour for k in kinds.KINDS if k.colour}}


def write(out: Path, repo, notes: dict, branch_num: dict, pages: list[tuple[str, str]]) -> None:
    """Write site/search/ (out): the manifest and the table of every source built here."""
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.json"):
        old.unlink()
    cx = Context(repo, notes, branch_num, pages)
    dump = lambda p, d: p.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for s in SOURCES:
        if s.build:
            dump(out / f"{s.id}.json", s.build(cx).json())
    dump(out / "manifest.json", manifest())
