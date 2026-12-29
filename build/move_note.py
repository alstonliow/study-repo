#!/usr/bin/env python3
"""Move a knowledge point, or a whole folder of them, to a new id (path).

    python3 build/move_note.py OLD NEW [--dry-run]

OLD is a note id (math/discrete/sets/subsets) or a folder that contains notes
(math/discrete/graph). Every note at or under OLD moves to the same place under
NEW. The script then keeps everything working (meta/SPEC.md §2.6):

- @sec- references in all notes, `requires`, course files (`covers`), resource
  files, anim/exempt.yml, learning paths (meta/paths, site/paths) and the taxonomy (branch
  ids and note order) are rewritten to the new ids;
- each moved note records its old id under `aliases` in its YAML, so the website
  keeps a redirect page at the old address and progress marks follow the note.
  A note may move back to one of its own old ids, which then leaves `aliases`.

Block ids (def-, thm-, rmk-, fig-, ...) never change, even when they contain the
old folder name. The script moves folders with the file system; it never runs
git. Run `make check` afterwards.
"""

from __future__ import annotations

import argparse
import re
import shutil
import sys
from pathlib import Path

from model import META, NOTES, load, taxonomy_files
from taxonomy import append_to_branch, remove_from_branch, rename_in_branch

ID_RE = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*(?:/[a-z0-9]+(?:-[a-z0-9]+)*)*")


def sec(nid: str) -> str:
    return "sec-" + nid.replace("/", "-")


def replace_ids(text: str, mapping: dict[str, str]) -> str:
    """Replace whole note ids inside YAML lists ([a, b] or '- a') and as keys ({a: 1} or 'a: 1')."""
    for old, new in mapping.items():
        text = re.sub(r"(?<=[\[{\s,])" + re.escape(old) + r"(?=[\],\s]|:\s|$)", new, text, flags=re.M)
    return text


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter, allow_abbrev=False)
    ap.add_argument("old")
    ap.add_argument("new")
    ap.add_argument("--dry-run", action="store_true", help="show the changes, make none")
    args = ap.parse_args(argv)
    dry, old, new = args.dry_run, args.old.strip("/"), args.new.strip("/")
    if not ID_RE.fullmatch(new):
        print(f"error: '{new}' is not a valid id (lowercase words joined by hyphens, separated by /)")
        return 1
    repo = load()
    moved = {nid: new + nid[len(old):] for nid in repo.notes if nid == old or nid.startswith(old + "/")}
    if not moved:
        print(f"error: no note at or under '{old}'")
        return 1
    clash = [n for n in moved.values() if (NOTES / n).exists() or n in repo.notes]
    if clash:
        print(f"error: target already exists: {', '.join(clash)}")
        return 1
    clash = [w for o, w in moved.items() if repo.alias_of.get(w, o) != o]     # its own old id is free: it moves back
    if clash:
        print(f"error: target is an old id kept as an alias: {', '.join(clash)}")
        return 1

    changes: dict[Path, str] = {}

    def edit(path: Path, text: str) -> None:
        before = changes.get(path, path.read_text(encoding="utf-8"))
        if text != before:
            changes[path] = text

    # 1. references and requires in every note file
    for n in repo.all_notes:
        for f in n.files.values():
            text = changes.get(f.path, f.raw)
            for o, w in moved.items():
                text = re.sub(r"@" + re.escape(sec(o)) + r"(?![A-Za-z0-9-])", "@" + sec(w), text)
            if f.name == "note.md":
                m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
                if m:
                    head = re.sub(r"^(requires:.*)$", lambda r: replace_ids(r.group(1), moved),
                                  m.group(1), flags=re.M)
                    text = "---\n" + head + "\n---\n" + text[m.end():]
            edit(f.path, text)

    # 2. aliases in the moved notes
    for o, w in moved.items():
        path = NOTES / o / "note.md"
        text = changes.get(path, path.read_text(encoding="utf-8"))
        m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
        assert m, f"{path}: no YAML header"
        head = m.group(1)
        am = re.search(r"^aliases:\s*\[(.*?)\]\s*(#.*)?$", head, re.M)
        if am:
            items = [x.strip() for x in am.group(1).split(",") if x.strip() and x.strip() != w]
            note = "   " + am.group(2) if am.group(2) else ""
            head = head[:am.start()] + f"aliases: [{', '.join(items + [o])}]{note}" + head[am.end():]
        else:
            head = re.sub(r"^(requires:.*)$", lambda r: r.group(1) + f"\naliases: [{o}]   # old ids (moved)",
                          head, count=1, flags=re.M)
        edit(path, "---\n" + head + "\n---\n" + text[m.end():])

    # 3. course and project files
    for c in repo.courses:
        edit(c.path, replace_ids(c.path.read_text(encoding="utf-8"), moved))
    for prj in repo.projects.values():                          # applies and @-references (SPEC §17.13)
        edit(prj.path, replace_ids(changes.get(prj.path, prj.path.read_text(encoding="utf-8")), moved))

    for p in repo.paths:                                        # `note` and `read` in the stage files (SPEC §17.17)
        for file in p.files:
            edit(file, replace_ids(file.read_text(encoding="utf-8"), moved))

    root = NOTES.parent
    for path in [*sorted((root / "resources").glob("*.yml")), root / "anim" / "exempt.yml"]:     # `practises`, `covers`, `starts`, `frames`, `note`
        if path.exists():
            edit(path, replace_ids(path.read_text(encoding="utf-8"), moved))
    for path in sorted((root / "site" / "paths").glob("*.qmd")):                               # a learning path's JSON
        text = path.read_text(encoding="utf-8")
        for o, w in moved.items():
            text = text.replace(f'"{o}"', f'"{w}"')
        edit(path, text)

    # 4. taxonomy: branch ids, and note order lists (in whichever taxonomy file lists the branch)
    taxs = {tf: changes.get(tf, tf.read_text(encoding="utf-8")) for tf in taxonomy_files(META)}

    def in_branch(bid: str, fn) -> None:
        hit = next((tp for tp, s in taxs.items()
                  if re.search(r"^\s*- id: " + re.escape(bid) + r"\s*$", s, re.M)), None)
        if hit is None:
            raise SystemExit(f"error: branch '{bid}' not found in the taxonomy (meta/taxonomy.yml)")
        taxs[hit] = fn(taxs[hit])

    branches = set(repo.branch_order)
    for b in sorted(branches, key=len, reverse=True):          # whole branches that move
        if b == old or b.startswith(old + "/"):
            for tp in taxs:
                taxs[tp] = re.sub(r"^(\s*- id: )" + re.escape(b) + r"\s*$",
                                 lambda r: r.group(1) + new + b[len(old):], taxs[tp], flags=re.M)
    for o, w in moved.items():
        ob, os_ = o.rsplit("/", 1)
        nb, ns = w.rsplit("/", 1)
        if ob in branches and (ob == old or ob.startswith(old + "/")):
            continue                                            # moved with its whole branch: same slug
        if nb == ob:                                            # renamed inside its branch
            in_branch(ob, lambda s: rename_in_branch(s, ob, os_, ns))
        else:                                                   # to another, existing branch
            if nb not in branches:
                print(f"error: branch '{nb}' is not in meta/taxonomy.yml; add it there first")
                return 1
            in_branch(ob, lambda s: remove_from_branch(s, ob, os_))
            in_branch(nb, lambda s: append_to_branch(s, nb, ns))
    for tp, s in taxs.items():
        edit(tp, s)

    # report, then write and move
    for path in sorted(changes):
        print(("would update " if dry else "update ") + str(path.relative_to(NOTES.parent)))
    for o, w in moved.items():
        print(("would move " if dry else "move ") + f"notes/{o} -> notes/{w}")
    if dry:
        return 0
    for path, text in changes.items():
        path.write_text(text, encoding="utf-8")
    src, dst = NOTES / old, NOTES / new
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.move(str(src), str(dst))
    # remove folders left empty by the move
    p = src.parent
    while p != NOTES and p.exists() and not any(p.iterdir()):
        p.rmdir()
        p = p.parent
    print(f"moved {len(moved)} note(s). Now run: make check")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
