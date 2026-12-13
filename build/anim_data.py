"""Animation data (meta/SPEC.md §18.3, §18.7).

For every `.animation` block of the public notes, writes anim/gen/<id>.json with
what its scene needs from the note: the note id, the block caption, and the
algorithm block it shows: its LaTeX source and the same typeset as lines
(build/algorithmic.py), never a copy kept by hand.
Files of blocks that no longer exist are removed. anim/gen/ is built, not
committed.

    python3 build/anim_data.py              # write anim/gen/
    python3 build/anim_data.py --coverage   # algorithms with an animation, per branch

Everything is read through build/model.py; build/check.py uses `problems` and
`coverage` from here for its `animations` rule.
"""
from __future__ import annotations

import json
import sys
import textwrap
from collections import Counter
from pathlib import Path

import algorithmic
from model import ROOT, Animation, Repo, load

GEN = ROOT / "anim" / "gen"
SCENES = ROOT / "anim" / "scenes"
DIST = ROOT / "anim" / "dist"            # player.js, scenes/<id>.js, chunks/ (make anim)
OUTPUT = ROOT / "anim" / "output"        # <id>/{light,dark}/NN.png and manifest.json (make anim)
PLAYER_CSS = ROOT / "anim" / "src" / "player" / "player.css"


def key_frames(block_id: str, player: bool = True) -> list[dict] | None:
    """The key frames of a built animation (manifest figures: file, title,
    caption, frame), or None when it is not built: no key frames, or, with
    `player`, no scene bundle. Pages show an animation only once it is built."""
    man = OUTPUT / block_id / "manifest.json"
    if not man.exists() or (player and not (DIST / "scenes" / f"{block_id}.js").exists()):
        return None
    return json.loads(man.read_text(encoding="utf-8")).get("figures") or None


def frame_size(block_id: str, file: str) -> tuple[int, int] | None:
    """Width and height in px of a built key frame, read from its PNG header, for
    the page's <img> attributes (so the page keeps their space before they load);
    None if the file is not a PNG."""
    head = (OUTPUT / block_id / "light" / file).read_bytes()[:24]
    if not head.startswith(b"\x89PNG\r\n\x1a\n") or len(head) < 24:
        return None
    return int.from_bytes(head[16:20], "big"), int.from_bytes(head[20:24], "big")


def animations(repo: Repo) -> list[tuple[str, Animation]]:
    """(note id, animation) for every animation block of the public notes."""
    return [(n.id, a) for n in repo.notes.values() for a in n.animations()]


def scenes() -> set[str]:
    """Block ids that have a scene file anim/scenes/<id>.tsx."""
    return {p.stem for p in SCENES.glob("*.tsx")} if SCENES.is_dir() else set()


def problems(repo: Repo, widget_ids: set[str]) -> list[str]:
    """Errors of SPEC §18.7 item 2: every block has a scene and every scene a block,
    the algorithm resolves, no widget for an animated figure."""
    out = []
    have = scenes()
    seen: set[str] = set()
    for nid, a in animations(repo):
        where = f"notes/{nid}/{a.file}:{a.line}"
        if not a.id.startswith("fig-"):
            out.append(f"{where}: an animation needs a figure id (fig-<folder>-<n>)")
            continue
        seen.add(a.id)
        if a.id not in have:
            out.append(f"{where}: animation {a.id} has no scene anim/scenes/{a.id}.tsx")
        if a.algorithm is None:
            out.append(f"{where}: animation {a.id}: " + (f'no algorithm captioned "{a.named}" in this note'
                                                         if a.named else "no algorithm block before it in this file"))
        else:
            try:
                algorithmic.typeset(a.algorithm.source)
            except algorithmic.Unsupported as exc:
                out.append(f"notes/{nid}/{a.algorithm.file}:{a.algorithm.line}: pseudocode of {a.id}: {exc}")
        if a.id in widget_ids:
            out.append(f"{where}: figure {a.id} has both an animation and a widget; remove the widget")
    for sid in sorted(have - seen):
        out.append(f"anim/scenes/{sid}.tsx: scene without an animation block")
    return out


def coverage(repo: Repo) -> dict[str, tuple[int, int]]:
    """Branch -> (algorithms with an animation, algorithms)."""
    shown = {(nid, a.algorithm.file, a.algorithm.line) for nid, a in animations(repo) if a.algorithm}
    total: Counter[str] = Counter()
    done: Counter[str] = Counter()
    for n in repo.notes.values():
        for al in n.algorithms():
            total[n.branch] += 1
            done[n.branch] += (n.id, al.file, al.line) in shown
    return {b: (done[b], total[b]) for b in sorted(total)}


def export(repo: Repo) -> list[Path]:
    """Write anim/gen/<id>.json for every resolved animation; remove stale files."""
    GEN.mkdir(parents=True, exist_ok=True)
    written = []
    for nid, a in animations(repo):
        if not a.id or a.algorithm is None:
            continue
        try:
            typeset = algorithmic.typeset(a.algorithm.source)
        except algorithmic.Unsupported:
            continue
        data = {"id": a.id, "note": nid, "caption": a.caption,
                "algorithm": {"caption": a.algorithm.caption, "title": typeset["caption"],
                              "file": a.algorithm.file, "line": a.algorithm.line,
                              "source": textwrap.dedent(a.algorithm.source).strip(), "lines": typeset["lines"]}}
        p = GEN / f"{a.id}.json"
        text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
        if not p.exists() or p.read_text(encoding="utf-8") != text:
            p.write_text(text, encoding="utf-8")
        written.append(p)
    for p in GEN.glob("*.json"):
        if p not in written:
            p.unlink()
    return written


def main() -> None:
    repo = load()
    if "--coverage" in sys.argv:
        cov = coverage(repo)
        for b, (d, t) in cov.items():
            print(f"{d:4}/{t:<4} {b}")
        d, t = sum(v[0] for v in cov.values()), sum(v[1] for v in cov.values())
        print(f"{d:4}/{t:<4} algorithms with an animation")
        return
    out = export(repo)
    print(f"anim/gen: {len(out)} animation(s)")


if __name__ == "__main__":
    main()
