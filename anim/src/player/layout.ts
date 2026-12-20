import type {Vector2} from '@motion-canvas/core';
import {blend, contrast} from '../lib/colour.ts';
import {FS} from '../lib/theme';

/** The smallest text allowed, in px on the 1920×1080 canvas: readable on a phone. */
export const MIN_FONT = FS.min;
/** Text against what is under it (WCAG AA). */
export const MIN_CONTRAST = 4.5;
/** A stage region's content spans at least this share of the region's width or height. */
export const MIN_FILL = 0.5;

type Rect4 = {x0: number; y0: number; x1: number; y1: number};

const rgba = (c: any): [number, number, number, number] | null => {
  if (!c || typeof c.rgba !== 'function') return null;
  const [r, g, b, a] = c.rgba();
  return [r, g, b, a ?? 1];
};
const hex = ([r, g, b, a]: [number, number, number, number]) =>
  '#' + [r, g, b, Math.round(a * 255)].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');

/** Opacity of a node as drawn: its own times its ancestors'. */
const opacity = (n: any) => {
  let o = 1;
  for (let p = n; p; p = p.parent?.()) o *= p.opacity?.() ?? 1;
  return o;
};

/** A node's box in world coordinates (canvas pixels, origin top left), from its local box. */
function worldBox(n: any): Rect4 | null {
  let b: {x: number; y: number; width: number; height: number};
  try {
    b = n.cacheBBox();
  } catch {
    return null;
  }
  // the glow shader pads the cache (glow.tsx): the halo is not the node's extent
  const p = n.cachePadding?.();
  if (b && p && (p.top || p.left)) b = {x: b.x + p.left, y: b.y + p.top, width: b.width - p.left - p.right, height: b.height - p.top - p.bottom};
  if (!b || !(b.width > 0 || b.height > 0)) return null;
  const m: DOMMatrix = n.localToWorld();
  const pts = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]
    .map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  return {x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys)};
}

const isText = (n: any) => typeof n.tex === 'function' || (typeof n.text === 'function' && !n.children?.().length);
const isShape = (n: any) => typeof n.text !== 'function' && typeof n.tex !== 'function' && typeof n.fill === 'function' &&
  typeof n.points !== 'function' && n.parent?.();
/** A text's colour: its own fill, or the fill it inherits from the Txt it belongs to. */
const inkOf = (n: any) => {
  for (let p = n; p && typeof p.text === 'function'; p = p.parent?.()) {
    const c = rgba(p.fill?.());
    if (c) return c;
  }
  return null;
};
/** A text's box from its size (tight around the glyphs), in world coordinates. */
function textBox(n: any): Rect4 {
  const s = n.size(), m: DOMMatrix = n.localToWorld();
  const pts = [[-s.x / 2, -s.y / 2], [s.x / 2, -s.y / 2], [-s.x / 2, s.y / 2], [s.x / 2, s.y / 2]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  return {x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys)};
}

/**
 * The checks of a key frame (meta/SPEC.md §18.7 item 3), at the current frame:
 *
 * - text that overlaps other text, leaves the canvas, or is smaller than MIN_FONT;
 * - text below MIN_CONTRAST against what is under it (the filled shape it sits
 *   on, else the background); text faded on purpose (dimmed by a focus) is not
 *   counted;
 * - content that leaves its region of the layout, and a stage region whose
 *   content spans less than MIN_FILL of it, or that is empty (src/lib/frame.tsx);
 * - an element shown empty that must not be (src/lib/checks.ts: a strip with
 *   no items, an index with no cell, a queue without ∅).
 *
 * Text nodes are Txt (a `text` signal, no children) and Latex (a `tex`
 * signal); a node counts while it is visible. Sizes are as drawn (scales applied).
 */
export function layoutProblems(scene: any, size: Vector2): string[] {
  type Box = Rect4 & {what: string; px: number; node: any};
  const view = scene.getView();
  const bg = rgba(view.fill?.()) ?? [255, 255, 255, 1];
  const texts: Box[] = [];
  const shapes: {b: Rect4; fill: [number, number, number, number]; node: any}[] = [];
  const out: string[] = [];
  const walk = (n: any) => {
    const o = opacity(n);
    if (o <= 0.05) return;
    if (n.__empty?.()) out.push(`${n.__what} is shown empty`);
    if (isText(n)) {
      const tex = typeof n.tex === 'function';
      if ((tex || String(n.text()).trim())) {
        const b = textBox(n);
        const what = tex ? `$${String(n.tex()).replace(/^\{\\color\{[^}]*\}\s*|\}$/g, '')}$` : `"${n.text()}"`;
        const m: DOMMatrix = n.localToWorld();
        const px = (n.fontSize?.() ?? 0) * Math.min(Math.hypot(m.a, m.b), Math.hypot(m.c, m.d));
        if (b) texts.push({...b, what, px, node: n});
      }
      if (tex) return;
    } else if (isShape(n)) {
      const f = rgba(n.fill());
      const b = worldBox(n);
      if (f && f[3] > 0.02 && b) shapes.push({b, fill: f, node: n});
    }
    for (const c of n.children?.() ?? []) walk(c);
  };
  walk(view);

  const slack = 4; // world coordinates are canvas pixels, origin top left
  for (const b of texts)
    if (b.px && b.px < MIN_FONT - 0.5) out.push(`${b.what} is ${b.px.toFixed(1)} px, below ${MIN_FONT}`);
  for (const b of texts)
    if (b.x0 < -slack || b.x1 > size.x + slack || b.y0 < -slack || b.y1 > size.y + slack) out.push(`${b.what} leaves the canvas`);
  for (let i = 0; i < texts.length; i++)
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (ox > slack && oy > slack) out.push(`${a.what} overlaps ${b.what}`);
    }

  // contrast: the text's colour over the last filled shape drawn under its centre (shapes come in drawing order)
  const bgHex = hex(bg);
  for (const t of texts) {
    if (typeof t.node.tex === 'function' || opacity(t.node) < 0.95) continue;
    const ink = inkOf(t.node);
    if (!ink) continue;
    const cx = (t.x0 + t.x1) / 2, cy = (t.y0 + t.y1) / 2;
    let under = bgHex;
    for (const s of shapes)
      if (cx >= s.b.x0 && cx <= s.b.x1 && cy >= s.b.y0 && cy <= s.b.y1 && opacity(s.node) >= 0.95) under = blend(hex(s.fill), under);
    const c = contrast(blend(hex(ink), under), under);
    if (c < MIN_CONTRAST - 0.05) out.push(`${t.what} has contrast ${c.toFixed(2)}:1, below ${MIN_CONTRAST}`);
  }

  // regions of the layout: content stays inside; a stage region is filled enough
  const frame = view.__frame;
  if (frame) {
    const ox = size.x / 2, oy = size.y / 2;
    for (const r of frame.regions()) {
      const R = {x0: r.box.x + ox, y0: r.box.y + oy, x1: r.box.x + r.box.w + ox, y1: r.box.y + r.box.h + oy};
      let u: Rect4 | null = null;
      const leaves = (n: any) => {
        if (opacity(n) <= 0.05) return;
        const kids = n.children?.() ?? [];
        if (!kids.length || isText(n)) {
          const b = isText(n) ? textBox(n) : worldBox(n);
          if (b) u = u ? {x0: Math.min(u.x0, b.x0), y0: Math.min(u.y0, b.y0), x1: Math.max(u.x1, b.x1), y1: Math.max(u.y1, b.y1)} : b;
          if (isText(n)) return;
        }
        for (const c of kids) leaves(c);
      };
      for (const n of r.nodes()) leaves(n);
      const U = u as Rect4 | null;
      if (!U) {
        if (r.fill && !r.mayEmpty) out.push(`the ${r.name} region is empty`);
        continue;
      }
      const s = 8;
      if (U.x0 < R.x0 - s || U.x1 > R.x1 + s || U.y0 < R.y0 - s || U.y1 > R.y1 + s)
        out.push(`content leaves the ${r.name} region by ${Math.round(Math.max(R.x0 - U.x0, U.x1 - R.x1, R.y0 - U.y0, U.y1 - R.y1))} px`);
      if (r.fill && !r.mayEmpty) {
        const f = Math.max((U.x1 - U.x0) / (R.x1 - R.x0), (U.y1 - U.y0) / (R.y1 - R.y0));
        if (f < MIN_FILL) out.push(`the ${r.name} region is ${Math.round(f * 100)}% filled, below ${MIN_FILL * 100}%`);
      }
    }
  }
  return out;
}
