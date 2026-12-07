"""Text edits of the taxonomy's `notes:` lists that keep each file's style
(used by build/move_note.py and build/new_note.py). Reading the taxonomy is model.py's job
(taxonomy_files, load_taxonomy, taxonomy_file_of)."""
from __future__ import annotations

import re


def edit_notes(tax: str, bid: str, fn) -> str:
    """Apply fn to the `notes:` list of branch bid in taxonomy.yml, keeping its style:
    a flow list (notes: [a, b]   # comment) or a block list (notes: then - a lines)."""
    m = re.search(r"^\s*- id: " + re.escape(bid) + r"\s*$", tax, re.M)
    if not m:
        raise SystemExit(f"error: branch '{bid}' not found in its taxonomy file")
    nm = re.compile(r"^        notes:(.*)\n((?:          - .*\n)*)", re.M).search(tax, m.end())
    nxt = re.compile(r"^\s*- (id|title): ", re.M).search(tax, m.end())
    if not nm or (nxt and nm.start() > nxt.start()):
        raise SystemExit(f"error: branch '{bid}' has no notes: list in its taxonomy file")
    flow = re.fullmatch(r"\s*\[(.*?)\](.*)", nm.group(1))
    if flow:
        slugs = [x.strip() for x in flow.group(1).split(",") if x.strip()]
        text = f"        notes: [{', '.join(fn(slugs))}]{flow.group(2)}\n"
    else:
        slugs = [line.strip()[2:].strip() for line in nm.group(2).splitlines()]
        text = f"        notes:{nm.group(1)}\n" + "".join(f"          - {x}\n" for x in fn(slugs))
    return tax[:nm.start()] + text + tax[nm.end():]


def rename_in_branch(tax: str, bid: str, old: str, new: str) -> str:
    return edit_notes(tax, bid, lambda xs: [new if x == old else x for x in xs])


def remove_from_branch(tax: str, bid: str, slug: str) -> str:
    return edit_notes(tax, bid, lambda xs: [x for x in xs if x != slug])


def append_to_branch(tax: str, bid: str, slug: str) -> str:
    return edit_notes(tax, bid, lambda xs: xs + [slug])


def insert_in_branch(tax: str, bid: str, slug: str, after: str | None = None) -> str:
    """Add slug to branch bid's notes: list, after `after` when given (else at the end)."""
    def fn(xs: list[str]) -> list[str]:
        if slug in xs:
            return xs
        if after is None:
            return xs + [slug]
        if after not in xs:
            raise SystemExit(f"error: '{after}' is not in branch '{bid}'")
        k = xs.index(after) + 1
        return xs[:k] + [slug] + xs[k:]
    return edit_notes(tax, bid, fn)
