#!/usr/bin/env python3
"""Visual regression check: a few drawings and key frames against reference images.

The references are small PNGs in tests/visual/ref/ (480 px wide), listed in
tests/visual/refs.yml. Fresh output is scaled the same way and compared; the check
fails when the size differs (a drawing or frame laid out larger or smaller) or when
the mean difference, or the share of strongly different pixels, passes a limit.

  python3 build/visual_check.py            compare (CI)
  python3 build/visual_check.py --update   write the references from fresh output

Needs site/tikz and anim/output as `make_site.py` and `make anim` leave them,
rsvg-convert, Pillow and numpy. The compile step is not run: a drawing that is not
compiled is an error."""

from __future__ import annotations

import io
import subprocess
import sys
import textwrap
from pathlib import Path

import numpy as np
import yaml
from PIL import Image

import model
import tikz
from web import TIKZ

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "tests" / "visual" / "ref"
WIDTH = 480
MEAN_LIMIT = 0.012     # mean |difference| as a share of 255
STRONG_LIMIT = 0.02    # share of pixels that differ by more than a quarter of the range


def drawing_png(repo: model.Repo, note: str, n: int) -> bytes:
    body = repo.notes[note].body
    code = [textwrap.dedent(m.group(2)) for m in model.RAW.finditer(body)
            if not tikz.is_algorithm(m.group(2))][n]
    name = tikz.compile_svg(code, TIKZ)
    if not name:
        raise SystemExit(f"error: {note} drawing {n} is not compiled")
    r = subprocess.run(["rsvg-convert", "-w", str(WIDTH), "-b", "white", str(TIKZ / name)],
                       capture_output=True)
    if r.returncode:
        raise SystemExit(f"error: rsvg-convert failed on {name}: {r.stderr.decode()[:200]}")
    return r.stdout


def frame_png(anim: str, palette: str, file: str, out: str = "output") -> bytes:
    src = ROOT / "anim" / out / anim / palette / file
    if not src.exists():
        raise SystemExit(f"error: key frame {src.relative_to(ROOT)} is not built")
    im = Image.open(src).convert("RGB")
    im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "PNG", optimize=True)
    return buf.getvalue()


def wanted() -> dict[str, bytes]:
    spec = yaml.safe_load((ROOT / "tests" / "visual" / "refs.yml").read_text(encoding="utf-8"))
    repo = model.load()
    out: dict[str, bytes] = {}
    for d in spec["drawings"]:
        out[f"drawing-{d['note'].replace('/', '_')}-{d['n']}.png"] = drawing_png(repo, d["note"], d["n"])
    for f in spec["frames"]:
        out[f"frame-{f['anim']}-{f['palette']}-{f['file']}"] = frame_png(f["anim"], f["palette"], f["file"], f.get("out", "output"))
    return out


def compare(a: bytes, b: bytes) -> tuple[str, float, float]:
    x = Image.open(io.BytesIO(a)).convert("RGB")
    y = Image.open(io.BytesIO(b)).convert("RGB")
    if x.size != y.size:
        return f"size {y.size[0]}x{y.size[1]}, reference {x.size[0]}x{x.size[1]}", 1.0, 1.0
    d = np.abs(np.asarray(x, dtype=np.int16) - np.asarray(y, dtype=np.int16))
    return "", float(d.mean() / 255), float((d.max(axis=2) > 64).mean())


def main(argv: list[str]) -> int:
    fresh = wanted()
    if "--update" in argv:
        REF.mkdir(parents=True, exist_ok=True)
        for f in REF.glob("*.png"):
            f.unlink()
        for name, data in fresh.items():
            (REF / name).write_bytes(data)
        print(f"wrote {len(fresh)} reference images to {REF.relative_to(ROOT)}")
        return 0
    bad = 0
    for name, data in fresh.items():
        ref = REF / name
        if not ref.exists():
            print(f"FAIL {name}: no reference (run with --update)")
            bad += 1
            continue
        size, mean, strong = compare(ref.read_bytes(), data)
        ok = not size and mean <= MEAN_LIMIT and strong <= STRONG_LIMIT
        bad += not ok
        print(f"{'ok  ' if ok else 'FAIL'} {name}: {size or f'mean {mean:.4f}, strong {strong:.4f}'}")
    if bad:
        out = ROOT / "out" / "visual"
        out.mkdir(parents=True, exist_ok=True)
        for name, data in fresh.items():
            (out / name).write_bytes(data)
        print(f"{bad} image(s) differ; fresh output is in {out.relative_to(ROOT)}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
