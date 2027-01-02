"""The repository model: the single parser of notes, blocks, the taxonomy and
course files (meta/SPEC.md §11, §13).

check.py and make_site.py both build on `load()`. Nothing else parses notes.
Read-only: never writes files and never runs git.
"""

from __future__ import annotations

import functools
import os
import re
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import yaml

import kinds

import projects as project_files
import papers as paper_files
import resources as resource_files
from sources import Sources
from kinds import SUMMARY_PREFIXES as KEY_PREFIXES

# STUDY_ROOT points the model at another repository (tests use a small fixture).
ROOT = Path(os.environ.get("STUDY_ROOT") or Path(__file__).resolve().parent.parent).resolve()
NOTES = ROOT / "notes"
META = ROOT / "meta"
# The private store (SPEC §17.14): read only when STUDY_PRIVATE=1 (make check-private,
# make site-private). Public commands and CI never set it, so they never read private/.
PRIVATE = os.environ.get("STUDY_PRIVATE") == "1"

NOTE_FILES = ("note.md", "example.md", "code.md", "exercise.md", "solution.md")
BANK_FILES = ("bank.md", "solution.md")   # a question bank folder (SPEC §17.15.10)
PAGE_FILES = ("note.md", "example.md", "code.md")   # page body, in page order (SPEC §5.9)
REVIEW = "review"   # folder name for a branch's synthesis problems (SPEC §6.3)

OPEN = re.compile(r"^(:{3,})\s*\{(.*)\}\s*$")
CLOSE = re.compile(r"^(:{3,})\s*$")
# block prefixes come from the kind registry (kinds.py); sec, res, prj, pap and the legacy rem are not blocks
REF = re.compile(r"(?<![\w@])@((?:" + "|".join(dict.fromkeys(kinds.ID_PREFIXES + ("rem", "sec", "res", "prj", "pap")))
                 + r")-[A-Za-z0-9-]*[A-Za-z0-9])")
RAW = re.compile(r"^([ \t]*)```\{=latex\}\n(.*?)\n[ \t]*```", re.S | re.M)
COMMENT = re.compile(r"<!--.*?-->", re.S)
MATH = re.compile(r"\$\$.*?\$\$|(?<![\\$])\$[^$\n]+?\$", re.S)   # display and inline maths


# ---------------------------------------------------------------- text utilities
def split_front(text: str) -> tuple[dict, str]:
    """(front matter, rest). Raises yaml.YAMLError on invalid YAML."""
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return {}, text
    return yaml.safe_load(m.group(1)) or {}, text[m.end():]


def strip_comments(text: str) -> str:
    """Remove HTML comments (and the newline after each), as the website shows them."""
    return re.sub(r"<!--.*?-->\n?", "", text, flags=re.S)


def mask_comments(text: str) -> str:
    """Remove HTML comments but keep line numbers (for messages with file:line)."""
    return COMMENT.sub(lambda m: "\n" * m.group(0).count("\n"), text)


def attrs_of(s: str) -> dict:
    """Pandoc attribute string -> {"id", "classes", key: value, ...}."""
    out: dict[str, Any] = {"classes": re.findall(r"(?:^|\s)\.([\w-]+)", s)}
    kv = {k: v.replace('\\"', '"') for k, v in re.findall(r'([\w-]+)="((?:[^"\\]|\\.)*)"', s)}
    kv.update(dict(re.findall(r"([\w-]+)='([^']*)'", s)))
    no_kv = re.sub(r'[\w-]+=("(?:[^"\\]|\\.)*"|\'[^\']*\')', "", s)
    out["classes"] = re.findall(r"(?:^|\s)\.([\w-]+)", no_kv)
    idm = re.search(r"(?:^|\s)#([\w-]+)", no_kv)
    out["id"] = idm.group(1) if idm else None
    out.update(kv)
    return out


def top_level_divs(text: str):
    """Yield (attrs, body) for top-level fenced divs, in order."""
    for d in divs_in(text):
        if d.depth == 0:
            yield d.attrs, d.body


def divs_in(text: str, file: str = "") -> list["Div"]:
    """All fenced divs (nested ones too), in document order, with 1-based lines."""
    lines = text.splitlines()
    out: list[Div] = []
    stack: list[Div] = []
    for i, line in enumerate(lines):
        m = OPEN.match(line)
        if m:
            d = Div(file=file, line=i + 1, attrs=attrs_of(m.group(2)), depth=len(stack))
            out.append(d)
            stack.append(d)
        elif CLOSE.match(line) and stack:
            d = stack.pop()
            d.body = "\n".join(lines[d.line:i])
            d.end = i + 1
    return out


def structure_problems(text: str) -> list[tuple[int, str]]:
    """What pandoc would silently swallow or print as raw text: (line, message) for
    comments, code fences, ::: fences and $$ left open, a paragraph with an odd number
    of $, a formula with a space inside its $ (pandoc does not read it as maths), and
    LaTeX quotes (two backticks start inline code)."""
    out: list[tuple[int, str]] = []
    masked = mask_comments(text)
    if "<!--" in masked:
        out.append((masked[:masked.index("<!--")].count("\n") + 1, "unclosed <!-- comment"))
    code, opened, prose = "", 0, []                    # prose: the lines outside code, same numbering
    divs: list[int] = []
    for i, line in enumerate(masked.split("\n"), 1):
        s = line.strip()
        m = re.match(r"`{3,}|~{3,}", s)
        if code:
            if s.startswith(code) and not s.strip(code[0]):
                code = ""
            prose.append("")
        elif m:
            code, opened = m.group(), i
            prose.append("")
        elif OPEN.match(s):
            divs.append(i)
            prose.append("")
        elif CLOSE.match(s):
            if divs:
                divs.pop()
            else:
                out.append((i, "::: closes nothing"))
            prose.append("")
        else:
            prose.append(line.replace("\\$", "?"))
    if code:
        out.append((opened, f"unclosed code fence {code}"))
    out += [(i, "unclosed ::: block") for i in divs]
    blank = lambda m: "\n" * m.group().count("\n")
    plain = MATH.sub(blank, "\n".join(prose))
    out += [(plain[:m.start()].count("\n") + 1, f"LaTeX quotes open inline code: {m.group()[:40]}")
            for m in re.finditer(r"(?<!`)``(?!`)[^`\n]{1,120}?''", plain)]
    body = re.sub(r"(`+)(?:(?!\n[ \t]*\n)[^`])+\1", blank, "\n".join(prose))    # inline code
    if body.count("$$") % 2:
        out.append((body[:body.rindex("$$")].count("\n") + 1, "odd number of $$"))
        return sorted(out)
    body = re.sub(r"\$\$.*?\$\$", blank, body, flags=re.S)
    for para in re.finditer(r"(?:[^\n]*\S[^\n]*\n?)+", body):
        bits = para.group().split("$")
        at = body[:para.start()].count("\n") + 1
        if len(bits) % 2 == 0:
            out.append((at, "paragraph with an odd number of $ (write \\$ for a dollar sign)"))
            continue
        for k in range(1, len(bits), 2):
            if re.search(r"^\s|(?<!\\)\s$", bits[k]) and re.search(r"[\\^_=|]", bits[k]):
                out.append((at + "$".join(bits[:k]).count("\n"), f"space inside $...$, not read as maths: ${bits[k].strip()[:40]}$"))
    return sorted(out)


def fence_for(body: str) -> str:
    """A fence longer than any inside body. Raw LaTeX drawings count as a ':::'
    div, because the site build turns them into one."""
    longest = max((len(m.group(1)) for m in re.finditer(r"^[ \t]*(:{3,})", body, re.M)), default=2)
    if RAW.search(body):
        longest = max(longest, 3)
    return ":" * max(3, longest + 1)


def sort_key(sources: list) -> tuple:
    """Numeric position from the first source key with numbers (topic order in a branch)."""
    for s in sources or []:
        nums = re.findall(r"\d+", str(s))
        if nums:
            return tuple(int(n) for n in nums)
    return (999,)


# ---------------------------------------------------------------- coding exercises (SPEC §6.4)
FENCE = re.compile(r"^(`{3,})[ \t]*(\{[^}\n]*\}|[\w-]+)?[ \t]*\n(.*?)\n?^\1[ \t]*$", re.M | re.S)


def fences(text: str) -> list[tuple[list[str], dict, str, int, int]]:
    """Backtick code fences: (classes, attributes, code, start, end offsets).
    ```python counts as the class python."""
    out = []
    for m in FENCE.finditer(text):
        info = m.group(2) or ""
        a = attrs_of(info[1:-1]) if info.startswith("{") else {"classes": [info] if info else []}
        out.append((a["classes"], a, m.group(3), m.start(), m.end()))
    return out


CODING_LANGS = ("python", "c", "bash")   # languages of coding exercises (SPEC §6.4 items 1, 10, 11)


@dataclass
class Coding:
    """A coding exercise: a problem block with the class .coding (SPEC §6.4)."""
    statement: str            # the body without the starter and tests fences
    starter: str
    tests: str
    packages: list[str]
    problems: list[str]       # form errors found while parsing
    lang: str = "python"      # "python", "c" or "bash" (SPEC §6.4 items 10, 11)


def fence_lang(classes: list[str]) -> str:
    return next((c for c in classes if c in CODING_LANGS), "")


def parse_coding(attrs: dict, body: str) -> Coding:
    """Statement, the one {.<lang> .starter} fence, the one {.<lang> .tests} fence
    (in that order, same language) and `packages` of a .coding problem."""
    fs = fences(body)
    starters = [f for f in fs if "starter" in f[0]]
    tests = [f for f in fs if "tests" in f[0]]
    lang = (fence_lang(starters[0][0]) if starters else "") or "python"
    problems = []
    for name, found in (("starter", starters), ("tests", tests)):
        if len(found) != 1:
            problems.append(f"needs exactly one {{.{lang} .{name}}} fence (found {len(found)})")
        elif fence_lang(found[0][0]) != lang:
            problems.append(f"the .{name} fence must be {{.{lang} .{name}}}"
                            + ("" if fence_lang(found[0][0]) else f" (languages: {', '.join(CODING_LANGS)})"))
    if starters and tests and starters[0][3] > tests[0][3]:
        problems.append("the starter fence must come before the tests fence")
    statement = body
    for f in sorted(starters[:1] + tests[:1], key=lambda f: -f[3]):
        statement = statement[:f[3]] + statement[f[4]:]
    if not statement.strip():
        problems.append("has no statement")
    packages = [x.strip() for x in attrs.get("packages", "").split(",") if x.strip()]
    if packages and lang != "python":
        problems.append("packages is for Python exercises only")
    return Coding(re.sub(r"\n{3,}", "\n\n", statement).strip(), starters[0][2] if starters else "",
                  tests[0][2] if tests else "", packages, problems, lang)


def solution_code(body: str, lang: str = "python") -> list[str]:
    """The code fences of a solution in the exercise's language ({.python} or python,
    {.c} or c): a coding exercise's solution has one."""
    return [code for classes, _, code, _, _ in fences(body) if lang in classes]


# ---------------------------------------------------------------- model
@dataclass
class Div:
    file: str
    line: int
    attrs: dict
    depth: int
    body: str = ""
    end: int = 0

    @property
    def id(self) -> str | None:
        return self.attrs.get("id")

    @property
    def classes(self) -> list[str]:
        return self.attrs["classes"]

    @property
    def name(self) -> str:
        return self.attrs.get("name", "")

    def has(self, cls: str) -> bool:
        return cls in self.attrs["classes"]


def is_algorithm(code: str) -> bool:
    """A raw LaTeX block in algorithmic syntax (pseudocode, SPEC §5 item 7)."""
    return "\\begin{algorithmic}" in code


def braced(text: str, start: int) -> str | None:
    """The contents of the balanced {...} group opening at text[start]."""
    if start >= len(text) or text[start] != "{":
        return None
    depth = 0
    for i in range(start, len(text)):
        c = text[i]
        if c == "\\":
            continue
        if c == "{" and (i == 0 or text[i - 1] != "\\"):
            depth += 1
        elif c == "}" and text[i - 1] != "\\":
            depth -= 1
            if depth == 0:
                return text[start + 1:i]
    return None


@dataclass
class Algorithm:
    """A pseudocode block of a page file: its \\caption and its algorithmic source."""
    file: str
    line: int
    caption: str
    source: str          # the whole raw LaTeX block, as written


@dataclass
class Animation:
    """An `.animation` figure (SPEC §18.1) and the algorithm block it shows:
    the one named by `algorithm="<caption>"`, else the nearest before it in
    the same file. `algorithm` is None when that does not resolve."""
    id: str
    file: str
    line: int
    caption: str
    algorithm: "Algorithm | None"
    named: str = ""      # the algorithm= attribute, if any
    also: "Algorithm | None" = None  # a second block shown under it (also="<part of its caption>"), same file
    also_named: str = ""


@dataclass
class SourceFile:
    name: str
    path: Path
    raw: str
    text: str = ""      # comments removed (website form)
    masked: str = ""    # comments removed, line numbers kept
    divs: list[Div] = field(default_factory=list)   # from `masked`, with real line numbers

    def __post_init__(self):
        self.text = strip_comments(self.raw)
        self.masked = mask_comments(self.raw)
        self.divs = divs_in(self.masked, self.name)


class Note:
    """One knowledge point (a folder under notes/)."""

    def __init__(self, folder: Path, base: Path = NOTES, visibility: str = "public", bank: bool = False):
        self.folder = folder
        # a bank folder (SPEC §17.15.10) is read like a review folder; its id is bank/<node slug>
        self.bank = bank
        self.id = ("bank/" if bank else "") + str(folder.relative_to(base))
        self.visibility = visibility     # follows from the store it was read from (SPEC §17.9.2)
        self.dir = str(folder.relative_to(ROOT)) if folder.is_relative_to(ROOT) else f"notes/{self.id}"
        self.files: dict[str, SourceFile] = {}
        for name in BANK_FILES if bank else NOTE_FILES:
            p = folder / name
            if p.exists():
                self.files[name] = SourceFile(name, p, p.read_text(encoding="utf-8"))
        self.front_error: str | None = None
        self.front: dict = {}
        note = self.files.get("note.md")
        body = ""
        if note:
            if not re.match(r"^---\n(.*?)\n---\n", note.raw, re.S):
                self.front_error = "missing YAML front matter"
                body = note.raw
            else:
                try:
                    self.front, body = split_front(note.raw)
                except yaml.YAMLError as exc:
                    self.front_error = f"invalid YAML ({exc})"
                    body = re.sub(r"^---\n.*?\n---\n", "", note.raw, count=1, flags=re.S)
        self.title = self.front.get("title", self.id.rsplit("/", 1)[-1])
        self.aliases = [str(a) for a in self.front.get("aliases") or []]   # old ids (SPEC §2.6)
        self.body = strip_comments(body)
        self.examples = self.files["example.md"].text if "example.md" in self.files else ""
        self.code = self.files["code.md"].text if "code.md" in self.files else ""
        ex = "bank.md" if bank else "exercise.md"
        self.exercises = self.files[ex].text if ex in self.files else ""
        self.solutions = self.files["solution.md"].text if "solution.md" in self.files else ""

        # labelled blocks of the page (note, examples, exercises): id -> name
        self.blocks: dict[str, str] = {}
        self.key_items: list[str] = []
        for text in (self.body, self.examples, self.code, self.exercises):
            for line in text.splitlines():
                m = OPEN.match(line)
                if m:
                    a = attrs_of(m.group(2))
                    if a["id"]:
                        self.blocks[a["id"]] = a.get("name", "")
                        if a["id"].split("-", 1)[0] in KEY_PREFIXES and a.get("name"):
                            self.key_items.append(a["name"])
        self.problems = [Div("exercise.md", 0, a, 0, b) for a, b in top_level_divs(self.exercises)
                         if "problem" in a["classes"]]
        self.problem_sources = [p.attrs.get("source", "") for p in self.problems]
        self.solution_divs = [Div("solution.md", 0, a, 0, b) for a, b in top_level_divs(self.solutions)
                              if "solution" in a["classes"]]
        # coding exercises (SPEC §6.4): problem id -> Coding, and the code of their solutions
        self.coding = {p.id: parse_coding(p.attrs, p.body) for p in self.problems if p.has("coding") and p.id}
        self.solution_code = {d.attrs.get("for"): solution_code(d.body, self.coding[d.attrs["for"]].lang)
                              for d in self.solution_divs
                              if d.attrs.get("for") in self.coding}
        self.num = ""   # display number, set by the site build
        self.courses: list[str] = []   # course ids whose scope includes this note (set by the site build)

    def exercise_number(self, pid: str) -> int | None:
        """Position (1, 2, 3, ...) of a problem among this note's exercises."""
        for k, p in enumerate(self.problems, 1):
            if p.id == pid:
                return k
        return None

    @property
    def has_note(self) -> bool:
        return "note.md" in self.files

    @property
    def branch(self) -> str:
        return self.id.rsplit("/", 1)[0]

    @property
    def slug(self) -> str:
        return self.id.rsplit("/", 1)[-1]

    @property
    def sec_label(self) -> str:
        return "sec-" + self.id.replace("/", "-")

    @property
    def display_title(self) -> str:
        return f"{self.num} {self.title}" if self.num else self.title

    def algorithms(self) -> list[Algorithm]:
        """Pseudocode blocks of the page files, in page order (SPEC §18.3)."""
        out = []
        for name in PAGE_FILES:
            f = self.files.get(name)
            if not f:
                continue
            for m in RAW.finditer(f.masked):
                code = m.group(2)
                if not is_algorithm(code):
                    continue
                k = code.find("\\caption")
                cap = braced(code, k + len("\\caption")) if k >= 0 else None
                out.append(Algorithm(name, f.masked.count("\n", 0, m.start()) + 1, (cap or "").strip(), code))
        return out

    def animations(self) -> list[Animation]:
        """The `.animation` blocks of the page files with their algorithms (SPEC §18.1)."""
        algos = self.algorithms()
        out = []
        for name in PAGE_FILES:
            f = self.files.get(name)
            if not f:
                continue
            for d in f.divs:
                if not d.has("animation"):
                    continue
                named = d.attrs.get("algorithm", "")
                if named:
                    hits = [a for a in algos if a.caption == named]
                    algo = hits[0] if len(hits) == 1 else None
                else:
                    before = [a for a in algos if a.file == name and a.line < d.line]
                    algo = before[-1] if before else None
                also_named = d.attrs.get("also", "")
                more = [a for a in algos if a.file == name and also_named in a.caption and a is not algo] if also_named else []
                out.append(Animation(d.id or "", name, d.line, d.body.strip(), algo, named,
                                     more[0] if len(more) == 1 else None, also_named))
        return out

    def units(self) -> list[tuple[str | None, Div]]:
        """Top-level blocks of the page body (note.md, example.md, code.md) with the
        id that decides their scope: their own id, or for a proof the block
        just before it (SPEC §13.1)."""
        out: list[tuple[str | None, Div]] = []
        for name in PAGE_FILES:
            if name not in self.files:
                continue
            last: str | None = None
            for d in self.files[name].divs:
                if d.depth:
                    continue
                if d.has("proof") and not d.has("remark"):
                    out.append((last, d))
                else:
                    last = d.id
                    out.append((d.id, d))
        return out


@dataclass
class Entity:
    """One row of the entity index (SPEC §17.3.5): a thin view over notes,
    review folders and blocks, not a class of its own."""
    id: str
    type: str          # "note", "review", "resource", "resource-node", "project", "paper-note", or a block kind prefix ("def", ...)
    holder: str        # the note or review folder that holds it (itself for a note)
    title: str
    visibility: str = "public"   # everything is public until a private store exists (SPEC §17.9)

    @property
    def level(self) -> str:
        """The word meta/relations.yml uses in `between`: notes, blocks, resources, nodes, projects, papers."""
        return {"note": "notes", "review": "notes", "bank": "banks", "resource": "resources",
                "resource-node": "nodes", "project": "projects", "paper-note": "papers"}.get(self.type, "blocks")


@dataclass
class Point:
    id: str
    title: str
    chapter: int
    covers: list[str]          # written covers; for a paper point, the derived scope is added (SPEC §17.16.10 item 2)
    paper: str = ""            # reading courses: the paper resource read at this point (SPEC §17.16.10)


READING = "reading"                       # `kind:` of a reading course (SPEC §17.16.10)
@dataclass
class PathTopic:
    """One topic of the problem line: notes to read and the practice problems to solve, both in order."""
    read: list[str]
    title: str                 # '' = the title of the first note read
    problems: list[str]
    optional: list[str]        # those of the problems that are not required: never the next thing to do

    @property
    def required(self) -> list[str]:
        return [x for x in self.problems if x not in self.optional]


@dataclass
class PathMethod:
    """A method to write by hand; its mark is py:<id> or cpp:<id> (METHOD_LANGS), so the id never changes."""
    id: str
    title: str
    block: str                 # the block that states it


METHOD_LANGS = {"python": "py", "code": "cpp"}   # key of a course topic -> prefix of its marks, in page order


@dataclass
class CourseTopic:
    """One topic of a course stage, or of the theory line of a problem stage: notes to read, methods to
    write, proofs, homework and projects."""
    title: str                 # '' = the title of the branch of the first note read
    read: list[str]
    python: list[PathMethod]   # methods to write by hand in Python
    code: list[PathMethod]     # ... and in C++
    homework: list[str]        # homework nodes, done through the exercises that cite them; in a theory line, exercises
    projects: list[tuple[str, int]]      # (project node, number of questions)
    optional: list[str]        # homework nodes that are not required, each with its own mark
    prove: list[str] = field(default_factory=list)     # theory line: blocks to prove, then marked as blocks

    @property
    def methods(self) -> list[tuple[str, str, PathMethod]]:
        """(key, mark, method) of every method to write by hand, in the order of METHOD_LANGS."""
        return [(key, f"{prefix}:{m.id}", m) for key, prefix in METHOD_LANGS.items() for m in getattr(self, key)]


@dataclass
class PathStage:
    """One stage of a learning path; `file` is its list, meta/paths/<slug>/<id>.yml, if it has one."""
    id: str
    title: str
    lo: int | None             # `from` and `to`: Codeforces ratings
    hi: int | None
    courses: list[str]
    milestone: str
    file: Path | None = None
    topics: list[PathTopic] = field(default_factory=list)      # a problem stage: the problem line
    theory: list[CourseTopic] = field(default_factory=list)    # ... and its theory line
    study: list[CourseTopic] = field(default_factory=list)     # a course stage
    direction: bool = False    # a branch after the last stage: a course stage beside the others


def _texts(v) -> list[str]:
    return [str(x) for x in v] if isinstance(v, list) else []


class LearningPath:
    """A learning path (SPEC §17.17): meta/paths/<slug>.yml, the stages towards one goal, and one file
    per stage that has a list, meta/paths/<slug>/<stage id>.yml: a problem line and a theory line (a
    problem stage), or topics of notes, methods, homework and projects (a course stage). `stages` holds
    the directions too, after the stages of the main line: each is a course stage of its own."""

    KEYS = {"id", "title", "status", "goal", "courses", "stages", "directions"}
    STAGE_KEYS = {"id", "title", "from", "to", "courses", "milestone"}
    DIRECTION_KEYS = {"id", "title", "courses"}
    TOPIC_KEYS = {"title", "read", "problems", "optional"}
    THEORY_KEYS = {"title", "read", "code", "prove", "homework"}
    COURSE_TOPIC_KEYS = {"title", "read", *METHOD_LANGS, "homework", "projects", "optional"}

    def __init__(self, path: Path):
        self.path = path
        self.errors: list[tuple[Path, str]] = []      # what is wrong with the files' shape
        d = self._read(path, self.KEYS)
        self.id = str(d.get("id") or "")
        self.title = str(d.get("title") or "")
        self.status = str(d.get("status") or "")
        self.goal = d.get("goal")
        self.courses = _texts(d.get("courses"))        # course files the theory line covers, by id
        self.stages = [self._stage(x, self.STAGE_KEYS) for x in d.get("stages") or [] if isinstance(x, dict)]
        for x in d.get("directions") or []:
            if not isinstance(x, dict):
                self.errors.append((path, f"direction '{x}' needs an id and a title"))
                continue
            st = self._stage(x, self.DIRECTION_KEYS)
            st.direction = True
            if st.topics or st.theory:
                self.errors.append((st.file or path, f"{st.id}: a direction is a course stage"))
            self.stages.append(st)
        ids = {s.id for s in self.stages}
        for f in sorted(self.folder.glob("*.yml")):
            if f.stem not in ids:
                self.errors.append((f, f"no stage '{f.stem}' in {path.name}"))

    def _read(self, path: Path, keys: set) -> dict:
        d = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
        if not isinstance(d, dict):
            self.errors.append((path, "not a mapping"))
            return {}
        self.errors += [(path, f"unknown key '{k}'") for k in sorted(set(d) - keys)]
        return d

    def _stage(self, d: dict, keys_of: set) -> PathStage:
        sid = str(d.get("id") or "")
        self.errors += [(self.path, f"{sid}: unknown key '{k}'") for k in sorted(set(d) - keys_of)]
        lo, hi = d.get("from"), d.get("to")
        if not ((lo is None and hi is None) or (isinstance(lo, int) and isinstance(hi, int) and lo < hi)):
            self.errors.append((self.path, f"{sid}: from and to are two ratings, from the lower one, or neither"))
            lo = hi = None
        stage = PathStage(sid, str(d.get("title") or ""), lo, hi, _texts(d.get("courses")),
                          str(d.get("milestone") or ""))
        f = self.folder / f"{sid}.yml"
        if sid and f.is_file():
            data = self._read(f, {"topics", "theory"})
            raw, theory = ([t for t in data.get(key) or [] if isinstance(t, dict)] for key in ("topics", "theory"))
            # a problem stage has problems to solve or a theory line; a course stage has neither
            course = "theory" not in data and not any("problems" in t for t in raw)
            keys = self.COURSE_TOPIC_KEYS if course else self.TOPIC_KEYS
            self.errors += [(f, f"unknown key '{k}'") for t in raw for k in sorted(set(t) - keys)]
            self.errors += [(f, f"unknown key '{k}'") for t in theory for k in sorted(set(t) - self.THEORY_KEYS)]
            stage.file = f
            if course:
                stage.study = [self._course_topic(f, t) for t in raw]
            else:
                stage.topics = [PathTopic(_texts(t.get("read")), str(t.get("title") or ""),
                                          _texts(t.get("problems")), _texts(t.get("optional"))) for t in raw]
                stage.theory = [self._course_topic(f, {k: v for k, v in t.items() if k in self.THEORY_KEYS})
                                for t in theory]
        return stage

    def _course_topic(self, f: Path, t: dict) -> CourseTopic:
        methods: dict[str, list[PathMethod]] = {key: [] for key in METHOD_LANGS}
        projects = []
        for key, out in methods.items():
            for m in t.get(key) or []:
                if isinstance(m, dict) and set(m) == {"id", "title", "block"}:
                    out.append(PathMethod(str(m["id"]), str(m["title"]), str(m["block"])))
                else:
                    self.errors.append((f, "a method needs an id, a title and a block"))
        for x in t.get("projects") or []:
            if isinstance(x, dict) and set(x) == {"id", "parts"} and type(x["parts"]) is int and x["parts"] > 0:
                projects.append((str(x["id"]), x["parts"]))
            else:
                self.errors.append((f, "a project needs an id and its number of parts"))
        return CourseTopic(str(t.get("title") or ""), _texts(t.get("read")), methods["python"], methods["code"],
                           _texts(t.get("homework")), projects, _texts(t.get("optional")), _texts(t.get("prove")))

    @property
    def slug(self) -> str:
        return self.path.stem

    @property
    def main(self) -> list[PathStage]:
        """The stages of the one line, without the directions after it."""
        return [s for s in self.stages if not s.direction]

    @property
    def directions(self) -> list[PathStage]:
        return [s for s in self.stages if s.direction]

    @property
    def folder(self) -> Path:
        return self.path.with_suffix("")

    @property
    def files(self) -> list[Path]:
        return [self.path] + [s.file for s in self.stages if s.file]


READING_FIELD = "Reading courses"         # their group in the course filter and on the Courses page


class Course:
    """A course file meta/courses/<id>.yml (SPEC §13)."""

    def __init__(self, path: Path, visibility: str = "public"):
        self.path = path
        self.visibility = visibility     # follows from where the file is (SPEC §17.14.1)
        d = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
        self.id = d.get("id", path.stem)
        self.kind = str(d.get("kind") or "course")    # course | reading (SPEC §17.16.10)
        self.code = d.get("code", self.id.upper())
        self.name = d.get("name") or ""
        self.institution = d.get("institution", "")
        self.source_prefix = d.get("source_prefix", "")
        self.outline_from = d.get("outline_from", "")
        self.status = d.get("status", "draft")
        self.exclude = [str(x) for x in d.get("exclude") or []]
        # optional link to the owner's homework code (§13 item 7): {url: https://...}
        self.coursework_repo = d.get("coursework_repo")
        self.chapters = []     # [{"num", "title", "points": [Point]}]
        for ch in d.get("chapters") or []:
            pts = [Point(str(p["id"]), p.get("title", ""), ch.get("num"), [str(c) for c in p.get("covers") or []],
                         str(p.get("paper") or ""))
                   for p in ch.get("points") or []]
            self.chapters.append({"num": ch.get("num"), "title": ch.get("title", ""), "points": pts})
        self.problems: list[tuple[str, str]] = []   # (level, message) found while resolving
        # resolved by Repo.resolve_courses()
        self.whole: set[str] = set()       # notes covered as a whole
        self.parts: set[str] = set()       # blocks covered one by one
        self.excluded: set[str] = set(self.exclude)
        self.order: list[tuple[str, Point]] = []   # notes in course order, with their first point
        self.field_set = d.get("field")   # optional override of the derived field (§13 item 6, §17.15.2)
        self.field = ""        # field of knowledge (§13 item 6), set by resolve_courses()
        self.group = ""        # group inside the field (§13 item 6), set by resolve_courses()

    @property
    def reading(self) -> bool:
        return self.kind == READING

    @property
    def coursework_url(self) -> str:
        r = self.coursework_repo
        return str(r.get("url") or "") if isinstance(r, dict) else ""

    @property
    def points(self) -> list[Point]:
        return [p for ch in self.chapters for p in ch["points"]]

    def chapter_of(self, nid: str) -> dict | None:
        for n, p in self.order:
            if n == nid:
                return next(ch for ch in self.chapters if ch["num"] == p.chapter)
        return None


def taxonomy_files(meta: Path) -> list[Path]:
    """The files holding the taxonomy's parts, in website order: meta/taxonomy.yml itself,
    or the files it lists under `include:` (paths relative to meta/), one per field."""
    top = meta / "taxonomy.yml"
    if not top.exists():
        return []
    data = yaml.safe_load(top.read_text(encoding="utf-8")) or {}
    inc = data.get("include")
    return [meta / f for f in inc] if inc else [top]


def load_taxonomy(meta: Path) -> dict:
    """{"parts": [...]}: the parts of every taxonomy file, in order."""
    parts: list = []
    for f in taxonomy_files(meta):
        parts += (yaml.safe_load(f.read_text(encoding="utf-8")) or {}).get("parts") or []
    return {"parts": parts}


def taxonomy_file_of(meta: Path, branch: str) -> Path | None:
    """The taxonomy file that lists branch `branch` (for scripts that edit it as text)."""
    pat = re.compile(r"^\s*- id: " + re.escape(branch) + r"\s*$", re.M)
    for f in taxonomy_files(meta):
        if pat.search(f.read_text(encoding="utf-8")):
            return f
    return None


def folders_in(notes: Path) -> list[Path]:
    return sorted({p.parent for p in notes.rglob("*.md")}) if notes.exists() else []


class Repo:
    def __init__(self, root: Path = ROOT, private: bool = PRIVATE):
        self.root = root
        self.errors: list[str] = []
        # private build (SPEC §17.14.3): also read private/, when asked and present
        pdir = root / "private"
        self.private_missing = private and not pdir.is_dir()
        self.private = private and pdir.is_dir()
        tax = load_taxonomy(META)
        ptax: dict = load_taxonomy(pdir / "meta") if self.private else {}
        self.public_branches = {b["id"] for p in tax.get("parts") or [] for b in p.get("branches") or []}
        tax = {"parts": merge_parts(tax.get("parts") or [], ptax.get("parts") or [])}
        self.private_branches = {b["id"] for p in ptax.get("parts") or [] for b in p.get("branches") or []}
        stores = [(NOTES, "public")] + ([(pdir / "notes", "private")] if self.private else [])
        # notes/<branch>/review/: the branch's synthesis problems (SPEC §6.3), not a note
        self.reviews: dict[str, Note] = {}
        self.all_notes = []                                   # includes folders without note.md
        for base, vis in stores:
            for f in folders_in(base):
                n = Note(f, base, vis)
                if f.name == REVIEW and not n.has_note:
                    self.reviews[n.branch] = n
                else:
                    self.all_notes.append(n)
        self.notes: dict[str, Note] = {}
        self.clashes: list[str] = []      # private ids that equal public ones (SPEC §17.14.2)
        # the question bank (SPEC §17.15.10): bank/<node slug> -> folder, private only
        bdir = pdir / "bank"
        self.banks: dict[str, Note] = {}
        if self.private and bdir.is_dir():
            for f in sorted(p for p in bdir.iterdir() if p.is_dir()):
                b = Note(f, bdir, "private", bank=True)
                self.banks[b.id] = b
        self.problem_types = load_problem_types(pdir) if self.private else {}   # SPEC §17.15.11
        for n in self.all_notes:
            if not n.has_note:
                continue
            if n.id in self.notes:
                self.clashes.append(f"{n.dir}: private note id '{n.id}' is also a public note")
                continue
            self.notes[n.id] = n
        self.owner = {bid: n.id for n in list(self.notes.values()) + list(self.reviews.values())
                      for bid in n.blocks}
        self.alias_of = {a: n.id for n in self.notes.values() for a in n.aliases}   # old id -> current id
        self.resources = resource_files.load(root)                     # SPEC §17.12
        for rid, r in (resource_files.load(pdir, "private") if self.private else {}).items():
            if rid in self.resources:
                self.clashes.append(f"{r.path.relative_to(root)}: private resource id '{rid}' is also a public resource")
            else:
                self.resources[rid] = r
        self.projects = project_files.load(root)                       # SPEC §17.13 (public only)
        # labelled blocks in project write-ups (SPEC §17.13.2.3): project id -> block ids
        self.project_blocks = {p.id: [d.id for d in divs_in(p.body, str(p.path)) if d.id]
                               for p in self.projects.values()}
        self.papers = paper_files.load(root)                           # SPEC §17.16
        for pid, pap in (paper_files.load(pdir, "private") if self.private else {}).items():
            if pid in self.papers:
                self.clashes.append(f"{pap.path.relative_to(root)}: private paper note id '{pid}' is also a public one")
            else:
                self.papers[pid] = pap
        # labelled blocks in paper write-ups (SPEC §17.16.2 item 3): paper note id -> block ids
        self.paper_blocks = {p.id: [d.id for d in divs_in(p.body, str(p.path)) if d.id]
                             for p in self.papers.values()}
        self.entities = self._index()
        self.parts = [(p["title"], [(b["id"], b["title"]) for b in p["branches"]]) for p in tax.get("parts", [])]
        # parts with `book: false` only group the navigation; their chapters are not in a book (SPEC §17.7)
        self.unbooked = {p["title"] for p in tax.get("parts", []) if p.get("book", True) is False}
        self.bad_book_flags = [p["title"] for p in tax.get("parts", []) if not isinstance(p.get("book", True), bool)]
        # optional `field:` above the parts (Mathematics, Computer Science): a navigation level only
        self.part_field = {p["title"]: p.get("field", "") for p in tax.get("parts", [])}
        # optional `group:` inside a field: groups the course filter only (SPEC §13 item 6)
        self.part_group = {p["title"]: p.get("group", "") for p in tax.get("parts", [])}
        self.fields: list[tuple[str, list[str]]] = []      # (field or "", consecutive part titles)
        for title, _ in self.parts:
            fld = self.part_field[title] if isinstance(self.part_field[title], str) else ""
            if fld and self.fields and self.fields[-1][0] == fld:
                self.fields[-1][1].append(title)
            else:
                self.fields.append((fld, [title]))
        self.branch_desc = {b["id"]: b.get("desc", "") for p in tax.get("parts", []) for b in p["branches"]}
        # explicit topic order of the notes in each branch (folder names)
        self.branch_order = {b["id"]: [str(x) for x in b.get("notes") or []]
                             for p in tax.get("parts", []) for b in p["branches"]}
        self.sources = Sources(self.resources)
        cdirs = [(META / "courses", "public")] + ([(pdir / "meta" / "courses", "private")] if self.private else [])
        self.courses = [Course(p, vis) for d, vis in cdirs if d.exists() for p in sorted(d.glob("*.yml"))]
        self.resolve_courses()
        self.paths = [LearningPath(p) for p in sorted((META / "paths").glob("*.yml"))]

    def _index(self) -> dict[str, Entity]:
        """The entity index (SPEC §17.3.5): id -> Entity, for every note, review
        folder and labelled block. Aliases are not in it (see alias_of)."""
        out: dict[str, Entity] = {}
        for n in self.notes.values():
            out[n.id] = Entity(n.id, "note", n.id, n.title, n.visibility)
        for rv in self.reviews.values():
            out[rv.id] = Entity(rv.id, "review", rv.id, "Synthesis problems", rv.visibility)
        for n in list(self.notes.values()) + list(self.reviews.values()):
            for bid, name in n.blocks.items():
                out.setdefault(bid, Entity(bid, bid.split("-", 1)[0], n.id, name, n.visibility))
        for r in self.resources.values():
            out.setdefault(r.id, Entity(r.id, "resource", r.id, r.title, r.visibility))
            for node in r.nodes.values():
                out.setdefault(node.id, Entity(node.id, "resource-node", r.id, node.title, r.visibility))
        for p in self.projects.values():
            out.setdefault(p.id, Entity(p.id, "project", p.id, p.title, p.visibility))
        for pap in self.papers.values():
            out.setdefault(pap.id, Entity(pap.id, "paper-note", pap.id, pap.title, pap.visibility))
        for b in self.banks.values():
            out.setdefault(b.id, Entity(b.id, "bank", b.id, "Question bank", "private"))
            for bid, name in b.blocks.items():
                out.setdefault(bid, Entity(bid, bid.split("-", 1)[0], b.id, name, "private"))
        for t in self.problem_types.values():
            out.setdefault(t.id, Entity(t.id, "problem-type", t.id, t.title, "private"))
        return out

    # ------------------------------------------------------------ scope (SPEC §13)
    def paper_scope(self, rid: str) -> list[str]:
        """What a paper resource `introduces` or `covers` (resource level and all
        nodes): the scope it gives a reading-course point (SPEC §17.16.10 item 2)."""
        r = self.resources.get(rid)
        if r is None:
            return []
        out = [str(x) for x in (r.meta.get("introduces") or []) + (r.meta.get("covers") or [])]
        for node in r.nodes.values():
            out += [str(x) for x in node.extra.get("covers") or []]
        return list(dict.fromkeys(out))

    def resolve_papers(self, c: Course) -> None:
        """Reading courses (SPEC §17.16.10): check `paper` points, default their
        titles and add the paper's derived scope to their covers."""
        if c.kind not in ("course", READING):
            c.problems.append(("error", f"kind '{c.kind}' must be course or {READING}"))
        placed: dict[str, str] = {}
        for p in c.points:
            if not p.paper:
                if c.reading and not p.covers:
                    c.problems.append(("error", f"point {p.id} has neither paper nor covers"))
                continue
            if not c.reading:
                c.problems.append(("error", f"point {p.id}: paper is only allowed in a course of kind: {READING}"))
                continue
            r = self.resources.get(p.paper)
            if r is None:
                c.problems.append(("error", f"point {p.id}: unknown paper '{p.paper}'"))
                continue
            if r.kind != "paper":
                c.problems.append(("error", f"point {p.id}: '{p.paper}' is not a resource of kind paper ('{r.kind}')"))
                continue
            if p.paper in placed:
                c.problems.append(("error", f"point {p.id}: paper '{p.paper}' is already placed at point {placed[p.paper]}"))
                continue
            placed[p.paper] = p.id
            if not p.title:
                pap = next((x for x in self.papers.values() if x.about == p.paper), None)
                p.title = pap.title if pap else r.title
            derived = self.paper_scope(p.paper)
            if not derived:
                c.problems.append(("warning", f"point {p.id}: paper '{p.paper}' introduces and covers nothing, so it adds no scope"))
            p.covers = list(dict.fromkeys(derived + p.covers))
        # reading order (item 4): the earlier work comes first
        for rid, pid in placed.items():
            for older in self.resources[rid].meta.get("builds-on") or []:
                if older in placed and c.points.index(self.point(c, placed[older])) > c.points.index(self.point(c, pid)):
                    c.problems.append(("warning", f"point {pid}: '{rid}' builds on '{older}', which comes later "
                                                  f"(point {placed[older]})"))

    @staticmethod
    def point(c: Course, pid: str) -> Point:
        return next(p for p in c.points if p.id == pid)

    def resolve_courses(self) -> None:
        for c in self.courses:
            self.resolve_papers(c)
            seen_points = set()
            for p in c.points:
                if p.id in seen_points:
                    c.problems.append(("error", f"duplicate point id '{p.id}'"))
                seen_points.add(p.id)
                if not p.covers and not (c.reading and p.paper):
                    c.problems.append(("warning", f"point {p.id} covers nothing"))
                for ref in p.covers:
                    if ref in self.notes:
                        nid = ref
                        c.whole.add(ref)
                    elif ref in self.owner:
                        nid = self.owner[ref]
                        c.parts.add(ref)
                    else:
                        c.problems.append(("error", f"point {p.id}: unknown note or block '{ref}'"))
                        continue
                    if nid not in (n for n, _ in c.order):
                        c.order.append((nid, p))
            for b in c.exclude:
                if b not in self.owner:
                    c.problems.append(("error", f"exclude: unknown block '{b}'"))
                elif self.owner[b] not in c.whole:
                    c.problems.append(("warning", f"exclude: '{b}' is not inside a covered note"))
            if c.reading:                       # their own group (SPEC §17.16.10 item 5.3)
                c.field, c.group = READING_FIELD, ""
                continue
            c.field = c.field_set if isinstance(c.field_set, str) and c.field_set else self.course_field(c)
            c.group = self.course_group(c)

    def course_field(self, c: Course) -> str:
        """The field holding most of the notes c's `covers` reaches (a covered block
        counts for its note); a tie goes to the field first in taxonomy order (§13 item 6)."""
        part_of = {b: t for t, bs in self.parts for b, _ in bs}
        count: dict[str, int] = {}
        for nid, _ in c.order:
            n = self.notes.get(nid)
            fld = self.part_field.get(part_of.get(n.branch, ""), "") if n else ""
            if isinstance(fld, str) and fld:
                count[fld] = count.get(fld, 0) + 1
        ranked = self.field_order()
        return max(ranked, key=lambda f: (count.get(f, 0), -ranked.index(f))) if count else ""

    def course_group(self, c: Course) -> str:
        """The group (a part's `group:`) of c's field holding most of the notes c's
        `covers` reaches; a tie goes to the group first in taxonomy order (§13 item 6)."""
        part_of = {b: t for t, bs in self.parts for b, _ in bs}
        count: dict[str, int] = {}
        for nid, _ in c.order:
            n = self.notes.get(nid)
            t = part_of.get(n.branch, "") if n else ""
            g = self.part_group.get(t, "")
            if isinstance(g, str) and g and self.part_field.get(t) == c.field:
                count[g] = count.get(g, 0) + 1
        ranked = self.group_order()
        return max(ranked, key=lambda g: (count.get(g, 0), -ranked.index(g))) if count else ""

    def group_order(self) -> list[str]:
        """Course-filter groups in taxonomy order, each once."""
        return list(dict.fromkeys(g for t, _ in self.parts
                                  if isinstance(g := self.part_group.get(t, ""), str) and g))

    def bank_node(self, bank: Note):
        """(resource, node) a bank folder is named after (SPEC §17.15.10), or None."""
        nid = "res-" + bank.id.split("/", 1)[1]
        return next(((r, r.nodes[nid]) for r in self.resources.values() if nid in r.nodes), None)

    def bank_chapters(self, c: Course) -> dict[int, list[Note]]:
        """Bank folders of course c by chapter number: a folder belongs to chapter n
        when its resource lists c under `courses:` and its node's top-level node
        has locator n in the current edition. Folders in resource node order."""
        out: dict[int, list[tuple[int, Note]]] = {}
        nums = {str(ch["num"]): ch["num"] for ch in c.chapters}
        for b in self.banks.values():
            found = self.bank_node(b)
            if not found:
                continue
            r, node = found
            if c.id not in (r.meta.get("courses") or []):
                continue
            top = node
            while top.parent in r.nodes:
                top = r.nodes[top.parent]
            num = nums.get(r.locator(top.id))
            if num is not None:
                out.setdefault(num, []).append((list(r.nodes).index(node.id), b))
        return {n: [b for _, b in sorted(v, key=lambda x: x[0])] for n, v in out.items()}

    def field_order(self) -> list[str]:
        """Fields in taxonomy order, each once, then fields named only by a course's
        `field:` (§17.15.2), in course order."""
        return list(dict.fromkeys([f for f, _ in self.fields if f] +
                                  [c.field_set for c in self.courses
                                   if not c.reading and isinstance(c.field_set, str) and c.field_set] +
                                  [READING_FIELD for c in self.courses if c.reading]))

    def in_scope(self, c: Course, nid: str, bid: str | None = None) -> bool:
        """Is block `bid` of note `nid` (or the note itself, bid=None) in course c?"""
        if bid is None:
            return nid in c.whole or any(self.owner.get(b) == nid for b in c.parts)
        if bid in c.excluded:
            return False
        return nid in c.whole or bid in c.parts

    def review_courses(self, bid: str, pid: str) -> list[str]:
        """A synthesis problem of branch bid is in a course when some note of the
        branch is, unless the course excludes the problem."""
        return [c.id for c in self.courses if pid not in c.excluded
                and any(self.in_scope(c, n.id) for n in self.notes.values() if n.branch == bid)]

    def note_courses(self, n: "Note") -> list[str]:
        return [c.id for c in self.courses if self.in_scope(c, n.id)]

    def block_courses(self, n: "Note", bid: str | None) -> list[str]:
        """Courses whose scope includes this block. A block without an id
        (prose, a proof with nothing before it) follows its note."""
        return [c.id for c in self.courses
                if (self.in_scope(c, n.id) if bid is None else self.in_scope(c, n.id, bid))]

    def branch_members(self, bid: str) -> list[Note]:
        """Notes of a branch in topic order: the order listed in taxonomy.yml.
        Unlisted notes (an error in check.py) go last, by source key."""
        order = {slug: k for k, slug in enumerate(self.branch_order.get(bid, []))}
        return sorted((n for n in self.notes.values() if n.branch == bid),
                      key=lambda n: (order.get(n.slug, len(order)), sort_key(n.front.get("sources") or []), n.id))

    def number_notes(self) -> dict[str, int]:
        """Topic numbering (outline.topic): sets note.num; returns branch -> number."""
        import outline
        o = outline.topic(self)
        o.apply()
        return {ch.key: int(ch.num) for ch in o.chapters}

    # ------------------------------------------------------------ prerequisites (SPEC §4)
    def topic_order(self) -> list[str]:
        """All notes in website order: parts, branches, then each branch's list."""
        return [n.id for _, bs in self.parts for bid, _ in bs for n in self.branch_members(bid)]

    def requires(self, nid: str) -> list[str]:
        return [r for r in self.notes[nid].front.get("requires") or [] if r in self.notes]

    def dependents(self, nid: str) -> list[str]:
        """Notes that list nid as a direct prerequisite, in topic order. The
        inverse index is built once (per page it made the site build O(n²))."""
        index: dict[str, list[str]] | None = self.__dict__.get("_dependents")
        if index is None:
            index = {}
            for m in self.topic_order():
                for r in dict.fromkeys(self.requires(m)):
                    index.setdefault(r, []).append(m)
            self.__dict__["_dependents"] = index
        return list(index.get(nid, []))

    def ancestors(self, nid: str) -> set[str]:
        seen: set[str] = set()
        stack = list(self.requires(nid))
        while stack:
            x = stack.pop()
            if x not in seen:
                seen.add(x)
                stack += self.requires(x)
        return seen

    @functools.cached_property
    def _homework(self) -> dict[str, list[tuple[int, str, str]]]:
        """Homework node -> (question number, note id, problem id) of the public exercises citing it."""
        out: dict[str, list[tuple[int, str, str]]] = {}
        for n in self.notes.values():
            if n.visibility != "public":
                continue
            for x in n.problems:
                src = x.attrs.get("source", "")
                res = self.sources.resolve(src) if src and not x.has("coding") else None
                if res and x.id:
                    out.setdefault(res.node, []).append((res.question or 0, n.id, x.id))
        return out

    def homework_exercises(self, node: str) -> list[tuple[str, str]]:
        """The questions of a homework as (note id, problem id), by question number (SPEC §17.17.2)."""
        return [(nid, pid) for _, nid, pid in sorted(self._homework.get(node, []))]

    def path_problems(self, p: LearningPath) -> list[tuple[str, Path, str]]:
        """What is wrong with a learning path, as (level, file, message) (SPEC §17.17.6)."""
        out = [("error", f, m) for f, m in p.errors]

        def bad(msg: str, file: Path = p.path, level: str = "error") -> None:
            out.append((level, file, msg))
        if p.id != f"path-{p.slug}":
            bad(f"id must be path-{p.slug}")
        if not p.title or not p.main:
            bad("a path needs a title and stages")
        if p.status not in ("draft", "confirmed"):
            bad("status must be draft or confirmed")
        if not (isinstance(p.goal, int) or (isinstance(p.goal, str) and p.goal)):
            bad("goal must be a rating or the name of the last task")
        public = {c.id for c in self.courses if c.visibility == "public"}
        for cid in p.courses:
            if cid not in public:
                bad(f"'{cid}' is not a public course")
        nodes = {n.id: (r, n) for r in self.resources.values() for n in r.nodes.values() if n.kind == "problem"}
        stages: set[str] = set()
        seen: dict[str, str] = {}                     # problem -> the first note of the topic that has it
        for st in p.stages:
            if not re.fullmatch(r"[a-z]+(?:-[a-z]+)*", st.id):
                bad(f"stage id '{st.id}' must be lowercase words joined by hyphens, without numbers")
            elif st.id in stages:
                bad(f"stage {st.id} is listed twice")
            stages.add(st.id)
            if not st.title:
                bad(f"{st.id}: a stage needs a title")
            if st.file is None or st.study:
                continue
            if not st.topics:
                bad("a stage file needs topics", st.file)
            read: set[str] = set()                    # notes of the problem line so far
            for i, t in enumerate(st.topics):
                if not t.read:
                    bad("a topic needs notes to read", st.file)
                    continue
                name = t.read[0]
                missing = [n for n in t.read if (note := self.notes.get(n)) is None or note.visibility != "public"]
                for nid in missing:
                    bad(f"'{nid}' is not a public note", st.file)
                if missing:
                    continue
                read |= set(t.read)
                for u in st.topics[i + 1:]:
                    for later in (n for n in u.read if n not in read):
                        for nid in (n for n in t.read if later in self.ancestors(n)):
                            bad(f"{nid} comes before {later}, which it requires", st.file)
                for x in t.problems:
                    if x not in nodes or nodes[x][0].visibility != "public":
                        bad(f"{name}: '{x}' is not a practice problem", st.file)
                    elif not set(t.read) & {str(y) for y in nodes[x][1].extra.get("practises") or []}:
                        bad(f"{x} does not practise {' or '.join(t.read)}", st.file)
                    if x in seen:
                        bad(f"{x} is listed twice ({seen[x]}, {name})", st.file)
                    seen[x] = name
                for x in t.optional:
                    if x not in t.problems:
                        bad(f"{name}: optional '{x}' is not one of its problems", st.file)
                if t.problems and not t.required:
                    bad(f"{name}: every problem is optional", st.file)
                if not 8 <= len(t.problems) <= 10:
                    bad(f"{name}: {len(t.problems)} problems (8 to 10 expected)", st.file, "warning")
        listed: dict[str, str] = {}                   # note, method, block or homework -> the stage that has it
        self._course_stage_problems(p, bad, listed)
        self._theory_problems(p, bad, listed)
        # the mark of a method is its id (cpp:<id>), so two paths cannot share one
        def methods(q: LearningPath) -> set[str]:
            return {m.id for st in q.stages for t in [*st.study, *st.theory] for _, _, m in t.methods}
        for q in self.paths:
            if q.path < p.path:
                for mid in sorted(methods(p) & methods(q)):
                    bad(f"method '{mid}' is also in {q.id}")
        return out

    def _topic_items(self, t: CourseTopic, st: PathStage, once, bad) -> set[str]:
        """The notes and methods of one topic of a course stage or a theory line; returns the block ids of
        the notes it reads."""
        blocks: set[str] = set()
        for nid in t.read:
            once(nid, nid)
            note = self.notes.get(nid)
            if note is None or note.visibility != "public":
                bad(f"'{nid}' is not a public note", st.file)
            else:
                blocks |= set(note.blocks)
        for _, mark, m in t.methods:
            once(mark, f"method '{m.id}'")
            if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", m.id):
                bad(f"method id '{m.id}' must be lowercase words and digits joined by hyphens", st.file)
            if not m.title:
                bad(f"method '{m.id}' needs a title", st.file)
            if m.block not in blocks:
                bad(f"{m.id}: block '{m.block}' is in no note its topic reads", st.file)
        return blocks

    def _theory_problems(self, p: LearningPath, bad, listed: dict[str, str]) -> None:
        """The theory lines of a path (SPEC §17.17.3 items 8, 10 and 11, §17.17.6)."""
        for st in p.stages:
            def once(key: str, name: str) -> None:
                if key in listed:
                    bad(f"{name} is listed twice ({listed[key]}, {st.id})", st.file)
                listed[key] = st.id

            # within a stage, a note comes after the notes it names in `requires`
            order = [nid for t in st.theory for nid in t.read]
            for i, nid in enumerate(order):
                direct = set(self.requires(nid)) if nid in self.notes else set()
                for later in (n for n in order[i + 1:] if n in direct):
                    bad(f"theory: {nid} comes before {later}, which it requires", st.file, "warning")
            for t in st.theory:
                if not t.title or not t.read:
                    bad("a topic of the theory line needs a title and notes to read", st.file)
                blocks = self._topic_items(t, st, once, bad)
                notes = [self.notes[n] for n in t.read if n in self.notes]
                proved = {bid for n in notes for bid, d in n.units() if d.has("proof") and not d.has("remark")}
                exercises = {pr.id for n in notes for pr in n.problems}
                for x in t.prove:
                    once(x, x)
                    if x not in blocks:
                        bad(f"prove: block '{x}' is in no note its topic reads", st.file)
                    elif x.split("-", 1)[0] not in kinds.RESULT_PREFIXES:
                        bad(f"prove: '{x}' is not a theorem, proposition or lemma", st.file)
                    elif x not in proved:
                        bad(f"prove: '{x}' has no proof in its note", st.file)
                for x in t.homework:
                    once(x, x)
                    if x not in exercises:
                        bad(f"homework: '{x}' is no exercise of a note its topic reads", st.file)

    def _course_stage_problems(self, p: LearningPath, bad, listed: dict[str, str]) -> None:
        """The course stages of a path (SPEC §17.17.3 items 7 and 8, §17.17.6)."""
        nodes = {n.id: (r, n) for r in self.resources.values() if r.visibility == "public" for n in r.nodes.values()}
        for st in p.stages:
            if not st.study:
                continue

            def once(key: str, name: str) -> None:
                if key in listed:
                    bad(f"{name} is listed twice ({listed[key]}, {st.id})", st.file)
                listed[key] = st.id

            order = [nid for t in st.study for nid in t.read]
            for i, nid in enumerate(order):
                before = self.ancestors(nid) if nid in self.notes else set()
                for later in order[i + 1:]:
                    if later in before:
                        bad(f"{nid} comes before {later}, which it requires", st.file)
            for t in st.study:
                if not t.read and not (t.title and t.projects):
                    bad("a topic of a course stage needs notes to read, or a title and a project", st.file)
                self._topic_items(t, st, once, bad)
                for x in [*t.homework, *t.optional]:
                    once(x, x)
                    node = nodes.get(x)
                    if node is None or node[1].kind != "homework":
                        bad(f"'{x}' is not a homework node", st.file)
                    elif x in t.homework and not self.homework_exercises(x):
                        bad(f"{x}: no public exercise cites it", st.file)
                    elif x in t.optional and not node[1].extra.get("url"):
                        bad(f"{x}: an optional homework needs a url", st.file)
                for x, _ in t.projects:
                    once(x, x)
                    node = nodes.get(x)
                    if node is None or node[1].kind != "project":
                        bad(f"'{x}' is not a project node", st.file)
                    elif not node[1].extra.get("url"):
                        bad(f"{x}: a project needs a url", st.file)

    def requires_problems(self) -> list[tuple[str, str]]:
        """(level, message): cycles are errors; prerequisites that come later in
        topic order, or are implied by another prerequisite, are warnings."""
        out = []
        pos = {nid: k for k, nid in enumerate(self.topic_order())}
        for nid in self.notes:
            reqs = self.requires(nid)
            if nid in self.ancestors(nid):
                out.append(("error", f"{nid}: requires leads back to itself (cycle)"))
            for r in reqs:
                if pos.get(r, -1) > pos.get(nid, -1):
                    out.append(("warning", f"{nid}: prerequisite {r} comes later in topic order"))
                if any(r in self.ancestors(q) for q in reqs if q != r):
                    out.append(("warning", f"{nid}: prerequisite {r} is already implied by another one"))
            if len(set(reqs)) != len(reqs):
                out.append(("warning", f"{nid}: a prerequisite is listed twice"))
        # gaps in the graph (learning paths are read from it): a note without prerequisites
        # that is not the first of its branch, and a note nothing connects to at all
        needed = {r for nid in self.notes for r in self.requires(nid)}
        for nid, n in self.notes.items():
            if self.requires(nid) or n.visibility != "public":
                continue
            if self.branch_order.get(n.branch, [])[:1] != [n.slug]:
                out.append(("warning", f"{nid}: no prerequisites, but it is not the first note of its branch"))
            if nid not in needed:
                out.append(("warning", f"{nid}: isolated in the prerequisite graph (no requires, required by none)"))
        return out

    def taxonomy_problems(self) -> list[str]:
        """Notes missing from, or listed but absent in, meta/taxonomy.yml."""
        out = [f"part '{t}': book must be true or false" for t in self.bad_book_flags]
        out += [f"part '{t}': field must be a text" for t, f in self.part_field.items() if not isinstance(f, str)]
        seen = [fld for fld, _ in self.fields if fld]
        out += [f"field '{fld}': its parts must be listed together" for fld in sorted({x for x in seen if seen.count(x) > 1})]
        for bid, slugs in self.branch_order.items():
            have = {n.slug for n in self.notes.values() if n.branch == bid}
            for s in slugs:
                if s not in have:
                    out.append(f"{bid}: lists '{s}', but notes/{bid}/{s}/note.md does not exist")
            if len(set(slugs)) != len(slugs):
                out.append(f"{bid}: a note is listed twice")
        for n in self.notes.values():
            if n.branch not in self.branch_order:
                out.append(f"{n.id}: its branch '{n.branch}' is not in meta/taxonomy.yml")
            elif n.slug not in self.branch_order[n.branch]:
                out.append(f"{n.id}: not listed under its branch in meta/taxonomy.yml (notes:)")
        return out


@dataclass
class ProblemType:
    """A problem type (题型, SPEC §17.15.11): private/meta/problem-types.yml."""
    id: str
    title: str
    title_zh: str
    note: str
    problems: list[str] = field(default_factory=list)    # found while loading


PT_ID = re.compile(r"pt-[a-z0-9]+(?:-[a-z0-9]+)*")


def load_problem_types(pdir: Path) -> dict[str, ProblemType]:
    path = pdir / "meta" / "problem-types.yml"
    out: dict[str, ProblemType] = {}
    if not path.exists():
        return out
    for k, d in enumerate(yaml.safe_load(path.read_text(encoding="utf-8")) or []):
        d = d if isinstance(d, dict) else {}
        t = ProblemType(str(d.get("id", "")), str(d.get("title", "") or ""), str(d.get("title_zh", "") or ""),
                        str(d.get("note", "") or ""))
        if not PT_ID.fullmatch(t.id):
            t.problems.append(f"entry {k + 1}: id '{t.id}' must be pt- and lowercase words joined by hyphens")
        if set(d) - {"id", "title", "title_zh", "note"}:
            t.problems.append(f"{t.id}: unknown field(s) {', '.join(sorted(set(d) - {'id', 'title', 'title_zh', 'note'}))}")
        for key in ("title", "title_zh", "note"):
            if not getattr(t, key):
                t.problems.append(f"{t.id}: missing {key}")
        if t.id in out:
            t.problems.append(f"{t.id}: id used twice")
            out[f"{t.id}#{k}"] = t
        else:
            out[t.id] = t
    return out


def merge_parts(public: list[dict], private: list[dict]) -> list[dict]:
    """The topic outline of a private build (SPEC §17.14.2): public parts in their
    order; a private part goes after the last public part of its field, or at the end."""
    out = list(public)
    for p in private:
        at = max((k for k, q in enumerate(out) if p.get("field") and q.get("field") == p.get("field")),
                 default=len(out) - 1)
        out.insert(at + 1, p)
    return out


def load() -> Repo:
    return Repo()
