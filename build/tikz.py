"""Drawings: raw LaTeX (TikZ, circuitikz, ...) compiled to SVG for the website,
cached by content hash. Uses the shared styles in build/figures.tex.

Each drawing gives two files: the day SVG, compiled by pdflatex + pdftocairo, and
a night SVG made from it by recolouring (dark_svg), named after the day file and
the night palette. Both are vector: a PDF that holds bitmap (Type 3) fonts or an
SVG that holds a raster image stops the build, since it would look blurred."""

from __future__ import annotations

import functools
import hashlib
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import model
import tokens

FIGURES = (Path(__file__).resolve().parent / "figures.tex").read_text(encoding="utf-8")
TIKZ_PREAMBLE = ("\\documentclass[varwidth=16cm,border=4pt]{standalone}\n"
                 "\\usepackage[utf8]{inputenc}\n" + FIGURES)


# Part of every drawing's cache key: bump it when the TeX or poppler setup changes
# what a compile produces, so every cached SVG is made again.
TOOLCHAIN = "2"   # 2: vector fonts only (CI had bitmap fonts, 2026-12-13)


class RasterFigure(RuntimeError):
    """A drawing compiled to something with bitmaps in it."""


def compile_svg(code: str, tikz_dir: Path) -> str | None:
    """The day SVG's file name (the night one is dark_name of it), or None if TeX fails."""
    code = re.sub(r"\\begin\{algorithm\}(\[[^\]]*\])?", r"\\begin{algorithm}[H]", code)
    src = TIKZ_PREAMBLE + "\\begin{document}\n" + code + "\n\\end{document}\n"
    key = hashlib.sha1((TOOLCHAIN + "\n" + src).encode()).hexdigest()[:16]
    out = tikz_dir / f"{key}.svg"
    if out.exists():
        write_dark(out)
        return out.name
    if not shutil.which("pdflatex"):   # CI's page job has no TeX: the drawings job made them
        print(f"  tikz compile skipped ({key}): no pdflatex", file=sys.stderr)
        return None
    with tempfile.TemporaryDirectory() as tmp:
        tex = Path(tmp) / "fig.tex"
        tex.write_text(src, encoding="utf-8")
        pdf = Path(tmp) / "fig.pdf"
        # CI saw rare failures with no TeX error, a different drawing each run: retry once
        for _ in range(2):
            r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "fig.tex"],
                               cwd=tmp, capture_output=True, text=True, errors="replace")
            if r.returncode == 0 and pdf.exists():
                break
        else:
            out_lines = [l for l in (r.stdout + r.stderr).splitlines() if l.strip()]
            err = [l for l in out_lines if l.startswith("!")][:2] or out_lines[-3:]
            print(f"  tikz compile failed ({key}, exit {r.returncode}): {' | '.join(err)}",
                  file=sys.stderr)
            return None
        fonts = subprocess.run(["pdffonts", str(pdf)], capture_output=True, text=True).stdout
        if "Type 3" in fonts:
            raise RasterFigure(f"drawing {key}: pdflatex used bitmap (Type 3) fonts; the TeX font "
                               f"maps are missing (run updmap-sys):\n{fonts}")
        svg = Path(tmp) / "fig.svg"
        r = subprocess.run(["pdftocairo", "-svg", str(pdf), str(svg)], capture_output=True, text=True)
        if r.returncode != 0:
            print(f"  pdftocairo failed ({key}): {r.stderr.strip()}", file=sys.stderr)
            return None
        if "<image" in svg.read_text(encoding="utf-8"):
            raise RasterFigure(f"drawing {key}: pdftocairo wrote a raster image into the SVG")
        svg.replace(out)
    write_dark(out)
    return out.name


# ---------------------------------------------------------------- night SVGs

@functools.cache
def _palette() -> tuple[dict[str, str], list[tuple[float, float]], str, str]:
    """Night palette from tokens.json: exact colour swaps (figure tokens, white -> page
    background, black -> page ink), lightness anchors for every other colour (day L ->
    night L), the night ink for paths with no fill of their own, and a short hash of
    all of it, which names the night files. Read on first use, not on import."""
    t = tokens.load()
    swap = {tokens.color(t, v, "light"): tokens.color(t, v, "dark") for _, v in tokens.entries(t["figure"])}
    bg, ink = (tokens.color(t, t["page"][k], "dark") for k in ("bg", "ink"))
    swap.update({"#ffffff": bg, "#000000": ink})
    L = lambda h: tokens.hex_oklch(h)[0]
    mid = [(L(d), L(n)) for d, n in swap.items() if d not in ("#ffffff", "#000000")]
    fg = (sum(a for a, _ in mid) / len(mid), sum(b for _, b in mid) / len(mid))
    anchors = [(0.0, L(ink)), fg, (1.0, L(bg))]
    return swap, anchors, ink, hashlib.sha1(repr((swap, anchors, ink, 1)).encode()).hexdigest()[:6]

RGB = re.compile(r"rgb\(\s*([\d.]+)%\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*\)|#[0-9a-fA-F]{6}\b")


def dark_name(name: str) -> str:
    return name.removesuffix(".svg") + f"-{_palette()[3]}.svg"


def _night(day: str) -> str:
    """One day colour (hex) to night: an exact swap when it is a palette colour (to
    the nearest 1/255, as pdftocairo rounds), else OKLCH with the lightness taken
    through the lightness anchors and the hue and chroma kept."""
    swap, anchors, _, _ = _palette()
    rgb = [int(day[i:i + 2], 16) for i in (1, 3, 5)]
    for d, n in swap.items():
        if all(abs(a - int(d[i:i + 2], 16)) <= 1 for a, i in zip(rgb, (1, 3, 5))):
            return n
    L, C, h = tokens.hex_oklch(day)
    (x0, y0), (x1, y1) = next(((a, b) for a, b in zip(anchors, anchors[1:]) if L <= b[0]),
                              (anchors[-2], anchors[-1]))
    return tokens.oklch_hex(y0 + (y1 - y0) * (L - x0) / (x1 - x0), C, h)


def dark_svg(text: str) -> str:
    def sub(m: re.Match) -> str:
        if m.group(1) is None:
            return _night(m.group(0).lower())
        day = "#%02x%02x%02x" % tuple(round(float(g) * 2.55) for g in m.groups())
        return _night(day)
    text = RGB.sub(sub, text)
    return re.sub(r"<svg\b", f'<svg fill="{_palette()[2]}"', text, count=1)


def prune(tikz_dir: Path, used: set[str]) -> int:
    """Delete the drawings no page uses: every hash-named SVG, day or night, that is
    not in USED (day names) or the night file of one. The folder is a cache that
    only grows otherwise, and CI restores, uploads and hands every shard all of it.
    Returns how many files went."""
    keep = used | {dark_name(n) for n in used}
    gone = 0
    for f in tikz_dir.glob("*.svg"):
        if f.name not in keep and _HASHED.fullmatch(f.name):
            f.unlink(missing_ok=True)
            gone += 1
    return gone


_HASHED = re.compile(r"[0-9a-f]{16}(-[0-9a-f]{6})?\.svg")


def write_dark(day: Path) -> None:
    night = day.with_name(dark_name(day.name))
    if not night.exists():
        night.write_text(dark_svg(day.read_text(encoding="utf-8")), encoding="utf-8")



FIG_SCALE = 1.3  # figures are drawn at 10pt; scale up to sit with the larger body text



def svg_size(name: str, tikz_dir: Path) -> tuple[int, int]:
    """Display width and height in px for a compiled SVG: its natural size times
    FIG_SCALE. Both go on the page, so a lazily loaded figure keeps its space."""
    head = (tikz_dir / name).read_text(encoding="utf-8")[:600]
    def px(attr: str, default: float) -> int:
        m = re.search(rf'\b{attr}="([\d.]+)(pt|px)?"', head)
        v = float(m.group(1)) * (4 / 3 if (m.group(2) or "pt") == "pt" else 1) if m else default
        return round(v * FIG_SCALE)
    return px("width", 400), px("height", 300)



def is_algorithm(code: str) -> bool:
    """Raw LaTeX blocks in algorithmic syntax, rendered as HTML instead of SVG."""
    return model.is_algorithm(code)
