#!/usr/bin/env python3
"""The fonts of the printed pages (meta/SPEC.md §15.1).

    python3 scripts/make_print_fonts.py

Subsets New Computer Modern (Latin, Greek, punctuation, arrows, operators) from the local
TeX Live to site/_assets/fonts/study-cm-*.woff, with TrueType outlines: Chrome writes CFF
outlines into a PDF as Type 3 fonts, which look uneven on a screen. Needs fontTools. The
subsets are renamed, as the GUST Font License asks of changed fonts; the notice is in NOTICES.md.
"""
from __future__ import annotations

import subprocess
from pathlib import Path

from fontTools import subset
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont, newTable

OUT = Path(__file__).resolve().parent.parent / "site" / "_assets" / "fonts"
FACES = {"regular": "NewCM10-Regular", "italic": "NewCM10-Italic", "bold": "NewCM10-Bold",
         "bolditalic": "NewCM10-BoldItalic", "mono": "NewCMMono10-Book"}
UNICODES = ("U+0020-007E,U+00A0-017F,U+02C6-02DD,U+0370-03FF,U+2010-2027,U+2030-203A,U+2070-209F,U+20AC,"
            "U+2100-214F,U+2190-21FF,U+2200-22FF,U+25A0-25FF,U+2713,U+FB00-FB04")


def truetype(font: TTFont) -> None:
    """Replace the font's cubic (CFF) outlines by quadratic (glyf) ones, 0.5 units exact."""
    order, shapes, glyphs = font.getGlyphOrder(), font.getGlyphSet(), {}
    for name in order:
        pen = TTGlyphPen(shapes)
        shapes[name].draw(Cu2QuPen(pen, 0.5, reverse_direction=True))
        glyphs[name] = pen.glyph()
    font["loca"] = newTable("loca")
    font["glyf"] = glyf = newTable("glyf")
    glyf.glyphOrder, glyf.glyphs = order, glyphs
    for name in order:                                  # the left bearing is the outline's
        glyphs[name].recalcBounds(glyf)
        font["hmtx"][name] = (font["hmtx"][name][0], getattr(glyphs[name], "xMin", 0))
    maxp = font["maxp"]
    maxp.tableVersion = 0x00010000
    for key in ("maxTwilightPoints", "maxStorage", "maxFunctionDefs", "maxInstructionDefs", "maxStackElements", "maxSizeOfInstructions"):
        setattr(maxp, key, 0)
    maxp.maxZones = 1
    font["post"].formatType = 3.0
    del font["CFF "]
    font.sfntVersion = "\x00\x01\x00\x00"


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for face, name in FACES.items():
        src = subprocess.run(["kpsewhich", f"{name}.otf"], capture_output=True, text=True, check=True).stdout.strip()
        font = TTFont(src)
        opts = subset.Options(layout_features=["kern", "liga", "mark", "mkmk", "locl", "smcp"], drop_tables=["FFTM", "PfEd"])
        s = subset.Subsetter(opts)
        s.populate(unicodes=subset.parse_unicodes(UNICODES))
        s.subset(font)
        for rec in font["name"].names:
            if rec.nameID in (1, 3, 4, 6, 16):
                rec.string = f"StudyCM-{face}" if rec.nameID in (3, 6) else f"Study CM {face}"
        truetype(font)
        font.flavor = "woff"
        font.save(OUT / f"study-cm-{face}.woff")
        print(f"study-cm-{face}.woff  {(OUT / f'study-cm-{face}.woff').stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
