/**
 * Colour arithmetic for the checks (meta/SPEC.md §18.7 item 3): hex parsing,
 * alpha blending, WCAG contrast, a deuteranopia simulation (Machado, Oliveira
 * and Fernandes 2009, severity 1, in linear RGB) and OKLab distance.
 * Plain TS (no rendering imports): used by tests and the key-frame checks.
 */
export type RGBA = [number, number, number, number]; // 0..1

export function parse(hex: string): RGBA {
  let h = hex.replace('#', '');
  if (h.length === 3 || h.length === 4) h = [...h].map(c => c + c).join('');
  const n = (i: number) => parseInt(h.slice(i, i + 2), 16) / 255;
  return [n(0), n(2), n(4), h.length >= 8 ? n(6) : 1];
}

const toHex = (c: number[]) => '#' + c.slice(0, 3).map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('');

/** `fg` (with its alpha, times `opacity`) over an opaque `bg`, as an opaque hex. */
export function blend(fg: string, bg: string, opacity = 1): string {
  const f = parse(fg), b = parse(bg), a = f[3] * opacity;
  return toHex([0, 1, 2].map(i => f[i] * a + b[i] * (1 - a)));
}

const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const gam = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

export function luminance(hex: string): number {
  const [r, g, b] = parse(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of two opaque colours. */
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const DEUTAN = [
  [0.367322, 0.860646, -0.227968],
  [0.280085, 0.672501, 0.047413],
  [-0.01182, 0.04294, 0.968881],
];

/** How an opaque colour looks to a deuteranope. */
export function deutan(hex: string): string {
  const c = parse(hex).slice(0, 3).map(lin);
  return toHex(DEUTAN.map(row => gam(Math.max(0, Math.min(1, row[0] * c[0] + row[1] * c[1] + row[2] * c[2])))));
}

function oklab(hex: string): [number, number, number] {
  const [r, g, b] = parse(hex).slice(0, 3).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
          1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
          0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}

/** Euclidean distance in OKLab (0 the same, about 0.02 just noticeable). */
export function oklabDistance(a: string, b: string): number {
  const [p, q] = [oklab(a), oklab(b)];
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}
