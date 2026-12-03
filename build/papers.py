"""Paper notes (meta/SPEC.md §17.16): one folder per paper note,
`papers/<slug>/paper.md`, a YAML header and a Markdown write-up in six fixed
sections, with figures beside it.

A public build reads only `papers/`; a private build also reads
`private/papers/` (SPEC §17.9). Checks that need the rest of the repository
(the resource named by `about`, block ids, references) are in check.py; this
module only validates the file on its own. Model code reads paper notes
through `load()`.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from pathlib import Path

import yaml

ID = re.compile(r"pap-[a-z0-9]+(?:-[a-z0-9]+)*")
STATUSES = ("draft", "reviewed")
FIELDS = {"id", "title", "about", "status"}
SECTIONS = ("Problem", "Key idea", "Method", "Results", "Limitations", "Impact")   # SPEC §17.16.4
FRONT = re.compile(r"\A---\n(.*?)\n---\n?(.*)\Z", re.S)
FENCE = re.compile(r"^(```|~~~).*?^\1", re.S | re.M)
H2 = re.compile(r"^## +(.+?)\s*(?:\{[^}]*\})?\s*$", re.M)


@dataclass
class PaperNote:
    id: str
    path: Path                         # papers/<slug>/paper.md
    title: str
    about: str                         # the paper's resource id (res-<slug>)
    status: str
    body: str = ""                     # the write-up (Markdown)
    problems: list[str] = field(default_factory=list)
    visibility: str = "public"         # follows from the location (SPEC §17.9.2)

    @property
    def slug(self) -> str:
        return self.id[len("pap-"):]


def headings(body: str) -> list[str]:
    """The level-2 headings of a write-up, outside code fences."""
    return [m.group(1).strip() for m in H2.finditer(FENCE.sub("", body))]


def key_idea(body: str) -> str:
    """The first paragraph of the Key idea section: a paper's one-line summary
    (SPEC §17.16.10 item 6). '' when there is none."""
    text = FENCE.sub("", body)
    m = re.search(r"^## +Key idea\s*(?:\{[^}]*\})?\s*$", text, re.M)
    if not m:
        return ""
    rest = text[m.end():]
    nxt = re.search(r"^## ", rest, re.M)
    section = rest[:nxt.start()] if nxt else rest
    return next((par.strip() for par in re.split(r"\n\s*\n", section) if par.strip()), "")


def parse(path: Path) -> PaperNote:
    problems: list[str] = []
    m = FRONT.match(path.read_text(encoding="utf-8"))
    if not m:
        problems.append("missing YAML header (--- ... ---)")
        d: dict = {}
        body = ""
    else:
        try:
            d = yaml.safe_load(m.group(1)) or {}
        except yaml.YAMLError as exc:
            problems.append(f"YAML error: {str(exc).splitlines()[0]}")
            d = {}
        body = m.group(2)
    if not isinstance(d, dict):
        problems.append("the YAML header must be a mapping")
        d = {}
    slug = path.parent.name
    pid = str(d.get("id", ""))
    if not ID.fullmatch(pid):
        problems.append(f"id '{pid}' must be pap-<lowercase words joined by hyphens>")
    elif pid != "pap-" + slug:
        problems.append(f"id '{pid}' must match the folder name (pap-{slug})")
    for key in sorted(set(d) - FIELDS):
        problems.append(f"unknown field '{key}' (SPEC §17.16.3)")
    for key in ("title", "about", "status"):
        if not d.get(key):
            problems.append(f"missing field '{key}'")
    if d.get("status") and d["status"] not in STATUSES:
        problems.append(f"status '{d['status']}' not in {' | '.join(STATUSES)}")
    about = str(d.get("about") or "")
    if about and about != "res-" + slug:
        problems.append(f"about '{about}' must be the resource with the same slug (res-{slug}), SPEC §17.16.2")
    if m and list(headings(body)) != list(SECTIONS):
        problems.append("the write-up needs exactly the sections " + ", ".join(SECTIONS)
                        + f" in this order (found: {', '.join(headings(body)) or 'none'}), SPEC §17.16.4")
    return PaperNote(pid or "pap-" + slug, path, str(d.get("title") or ""), about,
                     str(d.get("status") or ""), body, problems)


def load(root: Path, visibility: str = "public") -> dict[str, PaperNote]:
    """The paper notes in root/papers/<slug>/paper.md: the public ones under the
    repository root, the private ones under private/ (SPEC §17.16.2)."""
    folder = root / "papers"
    out = {}
    for p in sorted(folder.glob("*/paper.md")) if folder.exists() else []:
        pap = parse(p)
        pap.visibility = visibility
        out[pap.id] = pap
    return out
