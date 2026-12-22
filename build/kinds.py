"""The block-kind registry: every kind of block in one table (meta/SPEC.md §5).

Everything that needs to know about kinds of blocks reads it from here: the
model, checks, the website, summaries, PDFs and (through site-data.json) the
page scripts. Adding a kind of block means adding one row.
"""

from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class Kind:
    prefix: str            # id prefix: def-, thm-, ...
    cls: str               # Pandoc class in the notes: .definition, .theorem, ...
    word: str              # display word: Definition, Theorem, ...
    group: str             # filter group: def, result, example, remark, figure, exercise
    numbered: bool         # gets a number (Definition 8.1.1)
    xref: bool             # may be cited with @
    summary: bool          # listed (statement only) on chapter summaries
    colour: str = ""       # colour role in figures.tex / styles.css (defc, thmc, exc)
    doc: bool = False      # documentation-style block of tool notes (SPEC §5): titled by its name, unnumbered
    abbr: str = ""         # short word before a number in the page contents: Def 5.4.1


KINDS: tuple[Kind, ...] = (
    Kind("def", "definition", "Definition", "def", True, True, True, "defc", abbr="Def"),
    Kind("thm", "theorem", "Theorem", "result", True, True, True, "thmc", abbr="Thm"),
    Kind("prp", "proposition", "Proposition", "result", True, True, True, "thmc", abbr="Prop"),
    Kind("lem", "lemma", "Lemma", "result", True, True, True, "thmc", abbr="Lem"),
    Kind("cor", "corollary", "Corollary", "result", True, True, True, "thmc", abbr="Cor"),
    Kind("exm", "example", "Example", "example", True, True, False, "exc", abbr="Ex"),
    Kind("fig", "", "Figure", "figure", True, True, False),
    Kind("rmk", "remark", "Remark", "remark", False, False, False),
    Kind("clm", "claim", "Claim", "remark", False, False, False),
    Kind("prob", "problem", "Exercise", "exercise", True, True, False),
    # documentation-style blocks for tool notes (SPEC §5, §7.9): no numbers, cited by name
    Kind("cpt", "concept", "Concept", "def", False, True, True, "defc", doc=True),
    Kind("cmd", "command", "Command", "def", False, True, True, "defc", doc=True),
    Kind("ses", "session", "Session", "example", False, True, False, "exc", doc=True),
    Kind("pit", "pitfall", "Pitfall", "remark", False, True, False, "thmc", doc=True),
)

BY_PREFIX = {k.prefix: k for k in KINDS}
BY_CLASS = {k.cls: k for k in KINDS if k.cls}

# groups a reader can switch on and off (summaries, make_pdf.py, the PDF page), in order
GROUPS: tuple[tuple[str, str], ...] = (
    ("def", "Definitions"), ("result", "Theorems, propositions, lemmas"), ("proof", "Proofs"),
    ("example", "Examples"), ("remark", "Remarks"), ("figure", "Figures"),
    ("exercise", "Exercises"), ("synthesis", "Synthesis problems"))

ID_PREFIXES = tuple(k.prefix for k in KINDS)
XREF_PREFIXES = tuple(k.prefix for k in KINDS if k.xref)
SUMMARY_PREFIXES = tuple(k.prefix for k in KINDS if k.summary)
RESULT_PREFIXES = tuple(k.prefix for k in KINDS if k.group == "result")
NO_ID_CLASSES = {"proof", "solution"}          # never carry an id (SPEC §5.2)
LAYOUT_CLASSES = ("tikz-figure", "panel-tabset", "callout-note")   # layout containers, not blocks: no id


def of(block_id: str | None) -> Kind | None:
    """The kind of a block from its id, or None."""
    return BY_PREFIX.get((block_id or "").split("-", 1)[0])


def word(block_id: str | None) -> str:
    k = of(block_id)
    return k.word if k else ""


def group(block_id: str | None) -> str | None:
    k = of(block_id)
    return k.group if k else None


def as_data() -> dict:
    """The registry for the page scripts (site-data.json)."""
    return {"kinds": [{"prefix": k.prefix, "class": k.cls, "word": k.word, "abbr": k.abbr, "group": k.group}
                      for k in KINDS],
            "groups": [list(g) for g in GROUPS]}
