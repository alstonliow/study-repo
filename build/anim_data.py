"""Animation data (meta/SPEC.md §18.3, §18.7).

For every `.animation` block of the public notes, writes anim/gen/<id>.json with
what its scene needs from the note: the note id, the block caption, and the
algorithm block it shows: its LaTeX source and the same typeset as lines
(build/algorithmic.py), never a copy kept by hand.
Files of blocks that no longer exist are removed. anim/gen/ is built, not
committed.

    python3 build/anim_data.py              # write anim/gen/
    python3 build/anim_data.py --coverage   # algorithms with an animation or exempt, per branch
    python3 build/anim_data.py --gallery    # anim/gallery/gallery.json for the gallery scene
    python3 build/anim_data.py --stamp [id ...]   # record the note's pseudocode in the scenes (all when none given)

Staleness (SPEC §18.7): each scene's `<id>.algo.ts` carries `// note-source: <8 hex>`, a hash of the
algorithm block it was written from; `stale` (a `make check` warning) lists the scenes whose block changed
since, to be reviewed and re-stamped with --stamp.

Everything is read through build/model.py; build/check.py uses `problems` and
`coverage` from here for its `animations` rule.
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
import textwrap
from collections import Counter
from pathlib import Path

import yaml

import algorithmic
from model import ROOT, Animation, Repo, load

GEN = ROOT / "anim" / "gen"
SCENES = ROOT / "anim" / "scenes"
DIST = ROOT / "anim" / "dist"            # player.js, scenes/<id>.js, chunks/ (make anim)
OUTPUT = ROOT / "anim" / "output"        # <id>/{light,dark}/NN.png and manifest.json (make anim)
PLAYER_CSS = ROOT / "anim" / "src" / "player" / "player.css"
EXEMPT = ROOT / "anim" / "exempt.yml"     # algorithm blocks without an animation, with reasons
COMPARE = ROOT / "anim" / "compare.yml"   # compare-mode pairs of the player (SPEC §18.5)
SYNC = ("step", "key", "time")
GALLERY = ROOT / "anim" / "gallery"       # the gallery scene (no note): gallery.tex -> gallery.json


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
    the algorithm resolves, no widget for an animated figure, anim/exempt.yml resolves."""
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
        if a.also_named and a.also is None:
            out.append(f'{where}: animation {a.id}: no single other algorithm in this file with "{a.also_named}" in its caption')
        if a.id in widget_ids:
            out.append(f"{where}: figure {a.id} has both an animation and a widget; remove the widget")
    for sid in sorted(have - seen):
        out.append(f"anim/scenes/{sid}.tsx: scene without an animation block")
    return out + exempt_problems(repo) + compare_problems(repo)


def compare_pairs() -> list[dict]:
    """The pairs of anim/compare.yml (left, right, by, demo)."""
    if not COMPARE.exists():
        return []
    return (yaml.safe_load(COMPARE.read_text(encoding="utf-8")) or {}).get("pairs") or []


def compare_problems(repo: Repo) -> list[str]:
    """anim/compare.yml: both sides are animation blocks (`gallery` only in a demo
    pair), `by` is step, key or time, and no pair is listed twice."""
    ids = {a.id for _, a in animations(repo)}
    out, seen = [], set()
    for k, p in enumerate(compare_pairs(), 1):
        at = f"anim/compare.yml: pair {k}"
        if not isinstance(p, dict):
            out.append(f"{at}: not a mapping")
            continue
        for side in ("left", "right"):
            v = p.get(side)
            if v == "gallery" and not p.get("demo"):
                out.append(f"{at}: {side} is the gallery, which is only for a demo pair (demo: true)")
            elif v != "gallery" and v not in ids:
                out.append(f"{at}: {side} {v!r} is not an animation block")
        if p.get("left") == p.get("right"):
            out.append(f"{at}: a scene compared with itself")
        if p.get("by", "step") not in SYNC:
            out.append(f"{at}: by must be one of {', '.join(SYNC)}")
        key = frozenset((p.get("left"), p.get("right")))
        if key in seen:
            out.append(f"{at}: listed twice")
        seen.add(key)
    return out


def partner(block_id: str) -> tuple[str, str] | None:
    """The website's compare partner of a block and the sync (`by`), from the
    first non-demo pair naming it whose partner is built; None otherwise."""
    for p in compare_pairs():
        if p.get("demo"):
            continue
        for a, b in (("left", "right"), ("right", "left")):
            if p.get(a) == block_id and key_frames(p.get(b, "")):
                return p[b], p.get("by", "step")
    return None


def split(block_id: str) -> float | None:
    """Where the web player crops the canvas (manifest `split`, from src/lib/layouts.ts)."""
    man = OUTPUT / block_id / "manifest.json"
    v = json.loads(man.read_text(encoding="utf-8")).get("split") if man.exists() else None
    return float(v) if isinstance(v, (int, float)) and 0 < v <= 1 else None


def exempt() -> list[dict]:
    """Entries of anim/exempt.yml: {note, algorithm, reason} (SPEC §18.7 item 2)."""
    if not EXEMPT.exists():
        return []
    return yaml.safe_load(EXEMPT.read_text(encoding="utf-8")) or []


def exempt_problems(repo: Repo) -> list[str]:
    """An exempt entry names one algorithm block (note id and caption), has a
    reason, is listed once, and that block has no animation."""
    out = []
    shown = {(nid, a.algorithm.caption) for nid, a in animations(repo) if a.algorithm}
    seen: set[tuple[str, str]] = set()
    for k, e in enumerate(exempt(), 1):
        where = f"anim/exempt.yml: entry {k}"
        if not isinstance(e, dict) or set(e) != {"note", "algorithm", "reason"}:
            out.append(f"{where}: needs exactly note, algorithm and reason")
            continue
        key = (str(e["note"]), str(e["algorithm"]))
        n = repo.notes.get(key[0])
        if n is None:
            out.append(f"{where}: no note {key[0]}")
        elif sum(al.caption == key[1] for al in n.algorithms()) != 1:
            out.append(f'{where}: no single algorithm captioned "{key[1]}" in {key[0]}')
        if not str(e["reason"] or "").strip():
            out.append(f"{where}: the reason is empty")
        if key in seen:
            out.append(f'{where}: "{key[1]}" in {key[0]} is listed twice')
        if key in shown:
            out.append(f'{where}: "{key[1]}" in {key[0]} has an animation; remove it from the list')
        seen.add(key)
    return out


def coverage(repo: Repo) -> dict[str, tuple[int, int, int]]:
    """Branch -> (algorithms with an animation, algorithms exempt, algorithms)."""
    shown = {(nid, a.algorithm.file, a.algorithm.line) for nid, a in animations(repo) if a.algorithm}
    skip = {(str(e.get("note")), str(e.get("algorithm"))) for e in exempt() if isinstance(e, dict)}
    total: Counter[str] = Counter()
    done: Counter[str] = Counter()
    free: Counter[str] = Counter()
    for n in repo.notes.values():
        for al in n.algorithms():
            total[n.branch] += 1
            if (n.id, al.file, al.line) in shown:
                done[n.branch] += 1
            elif (n.id, al.caption) in skip:
                free[n.branch] += 1
    return {b: (done[b], free[b], total[b]) for b in sorted(total)}


STAMP = re.compile(r"^// note-source: ([0-9a-f]{8})[ \t]*$", re.M)


def source_hash(a: Animation) -> str | None:
    """Eight hex digits of the algorithm block(s) an animation shows (whitespace-insensitive)."""
    if a.algorithm is None:
        return None
    text = textwrap.dedent(a.algorithm.source).strip()
    if a.also_named and a.also is not None:
        text += "\n\n" + textwrap.dedent(a.also.source).strip()
    return hashlib.sha256(" ".join(text.split()).encode("utf-8")).hexdigest()[:8]


def stale(repo: Repo) -> list[str]:
    """Scenes whose algorithm block changed since they were stamped (or never were)."""
    out = []
    for nid, a in animations(repo):
        f = SCENES / f"{a.id}.algo.ts"
        want = source_hash(a)
        if not a.id or want is None or not f.exists():
            continue
        m = STAMP.search(f.read_text(encoding="utf-8"))
        if m is None:
            out.append(f"anim/scenes/{a.id}.algo.ts: no `// note-source:` stamp; review it against notes/{nid}, then python3 build/anim_data.py --stamp {a.id}")
        elif m.group(1) != want:
            out.append(f"anim/scenes/{a.id}.algo.ts: the algorithm block in notes/{nid} changed since the scene was written; "
                       f"review it, then python3 build/anim_data.py --stamp {a.id}")
    return out


def stamp(repo: Repo, ids: list[str]) -> list[Path]:
    """Write the current hash as the first line of the scenes' .algo.ts (replacing an old stamp)."""
    done = []
    for _nid, a in animations(repo):
        f = SCENES / f"{a.id}.algo.ts"
        want = source_hash(a)
        if (ids and a.id not in ids) or want is None or not f.exists():
            continue
        text = f.read_text(encoding="utf-8")
        line = f"// note-source: {want}"
        new = STAMP.sub(line, text, count=1) if STAMP.search(text) else line + "\n" + text
        if new != text:
            f.write_text(new, encoding="utf-8")
            done.append(f)
    return done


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
        lines, source = typeset["lines"], textwrap.dedent(a.algorithm.source).strip()
        if a.also_named:
            if a.also is None:
                continue
            # a second block under the first: its caption as a heading line, its own numbering
            try:
                more = algorithmic.typeset(a.also.source)
            except algorithmic.Unsupported:
                continue
            head = {"n": None, "depth": 0, "parts": [["bold" if k == "text" else k, t] for k, t in more["caption"]],
                    "text": "".join(t if k == "text" else f"${t}$" for k, t in more["caption"])}
            lines = lines + [head] + more["lines"]
            source += "\n\n" + textwrap.dedent(a.also.source).strip()
        data = {"id": a.id, "note": nid, "caption": a.caption,
                "algorithm": {"caption": a.algorithm.caption, "title": typeset["caption"],
                              "file": a.algorithm.file, "line": a.algorithm.line,
                              "source": source, "lines": lines}}
        p = GEN / f"{a.id}.json"
        text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
        if not p.exists() or p.read_text(encoding="utf-8") != text:
            p.write_text(text, encoding="utf-8")
        written.append(p)
    for p in GEN.glob("*.json"):
        if p not in written:
            p.unlink()
    return written


def gallery() -> Path:
    """anim/gallery/gallery.json: the gallery scene's data, in the shape of a
    block's, from the demonstration pseudocode gallery.tex (no note)."""
    src = (GALLERY / "gallery.tex").read_text(encoding="utf-8").strip()
    typeset = algorithmic.typeset(src)
    data = {"id": "gallery", "note": "", "caption": "Every view and motion of the animation library.",
            "algorithm": {"caption": "Gallery", "title": typeset["caption"], "file": "anim/gallery/gallery.tex", "line": 1,
                          "source": src, "lines": typeset["lines"]}}
    p = GALLERY / "gallery.json"
    p.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return p


def main() -> None:
    if "--gallery" in sys.argv:
        print(f"{gallery().relative_to(ROOT)}")
        return
    repo = load()
    if "--coverage" in sys.argv:
        cov = coverage(repo)
        print("done exempt / total")
        for b, (d, x, t) in cov.items():
            print(f"{d:4} {x:6} / {t:<5} {b}")
        d, x, t = (sum(v[i] for v in cov.values()) for i in range(3))
        print(f"{d:4} {x:6} / {t:<5} algorithms with an animation or exempt")
        return
    if "--stamp" in sys.argv:
        ids = [x for x in sys.argv[sys.argv.index("--stamp") + 1:] if not x.startswith("-")]
        done = stamp(repo, ids)
        print(f"stamped {len(done)} scene(s)")
        return
    out = export(repo)
    print(f"anim/gen: {len(out)} animation(s)")


if __name__ == "__main__":
    main()
