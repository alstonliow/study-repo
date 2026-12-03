"""The paper reader (meta/SPEC.md §17.16.11): where a paper's original is read
from, where each section sits in it, and the checks on both.

Nothing here fetches the original: the browser does that when the page is
opened (site/_assets/paper-reader.html). This module only reads the resource
file: an edition's `html` / `pdf` URLs, the node tree, and each node's
`reader` entry ({edition: {pages: 'a-b', anchor: 'S3'}}).
"""

from __future__ import annotations

import re
from pathlib import Path
from urllib.parse import urlparse

import yaml

PAGES = re.compile(r"(\d+)(?:-(\d+))?")
LOCATOR = re.compile(r"(\d+|[A-Z])(?:\.\d+)*")
SUB = ("SS", "SSS", "P")              # arXiv's LaTeXML ids below a section: S3.SS1.SSS2


def hosts(meta: Path) -> list[str]:
    path = meta / "reader-hosts.yml"
    data = (yaml.safe_load(path.read_text(encoding="utf-8")) or {}) if path.exists() else {}
    return [str(h) for h in data.get("hosts") or []]


def original(res) -> tuple[str, str, str]:
    """(edition, kind, url) of the current edition's original, html preferred;
    ('', '', '') when the paper has no reader."""
    ed = res.current
    o = res.originals.get(ed, {})
    for kind in ("html", "pdf"):
        if o.get(kind):
            return ed, kind, o[kind]
    return "", "", ""


def following(locator: str) -> str:
    """The next sibling's locator: 3.1 -> 3.2, A -> B."""
    head, _, last = locator.rpartition(".")
    nxt = str(int(last) + 1) if last.isdigit() else chr(ord(last) + 1) if len(last) == 1 else ""
    return (head + "." if head else "") + nxt


def has_reader(res) -> bool:
    return res.kind == "paper" and bool(original(res)[2])


def anchor(locator: str) -> str:
    """The arXiv HTML element id of a section: 3 -> S3, 3.1 -> S3.SS1,
    3.1.2 -> S3.SS1.SSS2, A -> A1, B -> A2, A.2 -> A1.SS2."""
    parts = locator.split(".")
    head = f"A{ord(parts[0]) - ord('A') + 1}" if parts[0].isalpha() else f"S{parts[0]}"
    return head + "".join(f".{SUB[min(i, len(SUB) - 1)]}{p}" for i, p in enumerate(parts[1:]))


def entry(res, node, edition: str) -> dict:
    r = node.extra.get("reader") or {}
    e = r.get(edition) if isinstance(r, dict) else None
    return e if isinstance(e, dict) else {}


def pages(res, node, edition: str) -> tuple[int, int] | None:
    m = PAGES.fullmatch(str(entry(res, node, edition).get("pages", "")))
    if not m:
        return None
    a = int(m.group(1))
    return a, int(m.group(2) or a)


def node_anchor(res, node, edition: str) -> str:
    return str(entry(res, node, edition).get("anchor") or "") or \
        (anchor(node.at[edition]) if LOCATOR.fullmatch(node.at.get(edition, "")) else "")


def tree(res) -> list[dict]:
    """The node tree for the page script: id, number, our title, anchor, pages, children."""
    ed = original(res)[0]

    def one(nid: str) -> dict:
        n = res.nodes[nid]
        pg = pages(res, n, ed)
        return {"id": nid, "num": n.at.get(ed, ""), "title": n.title, "anchor": node_anchor(res, n, ed),
                "pages": list(pg) if pg else None, "children": [one(c) for c in n.children]}
    return [one(r) for r in res.roots]


def problems(res, allowed: list[str]) -> list[tuple[str, str]]:
    """(level, message) for one resource's reader fields (SPEC §17.16.11 item 7)."""
    out: list[tuple[str, str]] = []
    for ed, o in res.originals.items():
        if ed not in res.editions:
            continue
        for kind, url in o.items():
            u = urlparse(url)
            host = u.hostname or ""
            if u.scheme != "https" or not any(host == h or host.endswith("." + h) for h in allowed):
                out.append(("error", f"edition {ed}: {kind} '{url}' must be https on a host in meta/reader-hosts.yml"))
    if res.originals and res.kind != "paper":
        out.append(("error", f"html and pdf are only for resources of kind paper, not '{res.kind}'"))
    for n in res.nodes.values():
        r = n.extra.get("reader")
        if r is None:
            continue
        if not isinstance(r, dict):
            out.append(("error", f"{n.id}: reader must map editions to {{pages, anchor}}"))
            continue
        for ed, e in r.items():
            if str(ed) not in res.editions:
                out.append(("error", f"{n.id}: reader names unknown edition '{ed}'"))
            elif not isinstance(e, dict) or set(e) - {"pages", "anchor"}:
                out.append(("error", f"{n.id}: reader entry for {ed} takes only pages and anchor"))
            elif "pages" in e:
                m = PAGES.fullmatch(str(e["pages"]))
                if not m or int(m.group(1)) < 1 or (m.group(2) and int(m.group(2)) < int(m.group(1))):
                    out.append(("error", f"{n.id}: pages '{e['pages']}' must be a page or a range a-b with 1 <= a <= b"))
    if not has_reader(res):
        return out
    ed, kind, _ = original(res)
    pdf_only = kind == "pdf"

    def level(ids: list[str]) -> None:
        last = None
        nums = []
        for nid in ids:
            n = res.nodes[nid]
            pg = pages(res, n, ed)
            if pdf_only and pg is None:
                out.append(("error", f"{nid}: pages are required, the edition {ed} has only a pdf"))
            if pg and last and pg[0] < last[0]:
                out.append(("error", f"{nid}: pages {pg[0]}-{pg[1]} come before those of the node above it"))
            last = pg or last
            nums.append(n.at.get(ed, ""))
            level(n.children)
        for a, b in zip(nums, nums[1:]):
            if a and b and b != following(a) and not (b == "A" and "." not in a and a.isdigit()):
                out.append(("warning", f"{res.id}: after section {a} comes {b}; a section may be missing"))

    level(res.roots)
    return out
