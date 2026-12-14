"""Contact sheets of an animation's key frames, for review.

    python3 build/anim_sheet.py anim/output-gallery/gallery OUT_DIR

Writes OUT_DIR/day-night.png (each key frame light | dark, side by side)
and OUT_DIR/deutan.png (the light frames as a deuteranope sees them,
Machado et al. 2009, severity 1). Tiles are 960x540.
"""
import os
import sys

from PIL import Image, ImageDraw

W, H = 960, 540
# Machado, Oliveira and Fernandes (2009), deuteranomaly, severity 1.0,
# applied in linear RGB.
DEUTAN = (0.367322, 0.860646, -0.227968,
          0.280085, 0.672501, 0.047413,
          -0.011820, 0.042940, 0.968881)


def _lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _srgb(c):
    c = max(0.0, min(1.0, c))
    c = 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055
    return round(c * 255)


def deutan(im):
    lin = [_lin(i) for i in range(256)]
    r, g, b = (band.point(lambda v: v) for band in im.split())
    # per-pixel matrix on linear values; images are small (960x540)
    px = list(zip(r.getdata(), g.getdata(), b.getdata()))
    out: list[tuple[int, int, int]] = []
    cache: dict[tuple[int, int, int], tuple[int, int, int]] = {}
    m = DEUTAN
    for p in px:
        q = cache.get(p)
        if q is None:
            x, y, z = lin[p[0]], lin[p[1]], lin[p[2]]
            q = (_srgb(m[0] * x + m[1] * y + m[2] * z),
                 _srgb(m[3] * x + m[4] * y + m[5] * z),
                 _srgb(m[6] * x + m[7] * y + m[8] * z))
            cache[p] = q
        out.append(q)
    res = Image.new('RGB', im.size)
    res.putdata(out)
    return res


def frames(d, theme):
    p = os.path.join(d, theme)
    return sorted(f for f in os.listdir(p) if f.endswith('.png')) if os.path.isdir(p) else []


def tile(path):
    return Image.open(path).convert('RGB').resize((W, H))


def sheet(tiles, cols):
    rows = (len(tiles) + cols - 1) // cols
    s = Image.new('RGB', (cols * W, rows * H), 'white')
    dr = ImageDraw.Draw(s)
    for i, (name, im) in enumerate(tiles):
        x, y = (i % cols) * W, (i // cols) * H
        s.paste(im, (x, y))
        dr.text((x + 8, y + 4), name, fill='red')
    return s


def main(argv):
    if len(argv) != 3:
        sys.exit(__doc__)
    d, out = argv[1], argv[2]
    os.makedirs(out, exist_ok=True)
    light, dark = frames(d, 'light'), frames(d, 'dark')
    pairs = []
    for f in sorted(set(light) | set(dark)):
        for theme, have in (('light', light), ('dark', dark)):
            if f in have:
                pairs.append((f'{f} {theme}', tile(os.path.join(d, theme, f))))
    sheet(pairs, 2).save(os.path.join(out, 'day-night.png'))
    cb = [(f'{f} deutan', deutan(tile(os.path.join(d, 'light', f)))) for f in light]
    sheet(cb, 4).save(os.path.join(out, 'deutan.png'))
    print(f'{out}: {len(pairs)} day-night tiles, {len(cb)} deutan tiles')


if __name__ == '__main__':
    main(sys.argv)
