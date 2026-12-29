/**
 * The layout skeleton of a 1920×1080 scene (meta/SPEC.md §18.4 item 6).
 * Coordinates are the canvas's: origin at the centre, y down; every edge is on
 * the 8 px grid. The pseudocode is always the full-height column on the right;
 * the title, the stage and two docks share the left column:
 *
 *   ┌ title ───────────────────┐ ┌ pseudocode ──┐
 *   │ stage                    │ │              │
 *   │ (A, B, C divide it)      │ │              │
 *   ├ vars dock ───────────────┤ │              │
 *   └ caption dock ────────────┘ └──────────────┘
 *
 *   A  one stage, an optional aux band under it   (graphs: Dijkstra with its table)
 *   B  a short wide stage over a tall aux band    (arrays with buckets, levels, a table)
 *   C  two linked stages                          (a heap as tree and array)
 *
 * A region a scene does not use is given to the stage, so no region is left
 * empty. Views size themselves in the canonical units below, times one of
 * three size tiers (`tier`), so a cell or a node has one of three sizes in
 * every scene; spacing spreads to fill the region.
 * Plain TS (no rendering imports): tested under node.
 */
export interface Box {
  x: number; // left
  y: number; // top
  w: number;
  h: number;
}

/** The 8 px grid and the spacing scale. */
export const GRID = 8;
export const SPACE = {xs: 8, s: 16, m: 24, l: 40, xl: 64} as const;

/**
 * Canonical sizes at tier 1: a cell's side, a node's radius, a tree level's
 * height, a key's width in a multi-key node, a table row, the gap between cells.
 */
export const UNIT = {cell: 72, node: 40, level: 112, keyW: 64, row: 56, gap: 16} as const;

/** The size tiers a view may take, largest first. Text never shrinks below tier 1. */
export const TIERS = [1.5, 1.25, 1] as const;

export const snap = (v: number) => Math.round(v / GRID) * GRID;

/** The canvas and its frame. */
export const CANVAS = {w: 1920, h: 1080} as const;
const LEFT = {x: -920, w: 1080};
const CODE: Box = {x: 200, y: -472, w: 720, h: 944};
/**
 * Where the web player crops the canvas (meta/SPEC.md §18.5): the fraction of
 * the 1920 px width left of the pseudocode column and of the rail that marks
 * its lit lines.
 * The website shows the pseudocode as HTML beside the cropped canvas; key
 * frames and the PDF keep the whole canvas.
 */
export const CODE_SPLIT = (CODE.x - 10 + 960) / 1920;
/** A label set beside a view ends left of this x: past it stands the pseudocode, and the web player's crop. */
export const LABEL_R = CODE.x - 24;
/**
 * The band of the 1080 px height the web player shows: from under the title to
 * above the caption dock, which the website sets as text (player.css, --cut-*).
 */
export const WEB_CUT = {top: 104, h: 796} as const;
const TITLE: [number, number] = [-920, -472];
const TOP = -424; // the stage's top edge, under the title
const CAPTION: Box = {...LEFT, y: 368, h: 104};
const VARS: Box = {...LEFT, y: 296, h: 56};

export interface StageLayout {
  name: 'A' | 'B' | 'C';
  title: [number, number]; // left end of the title line
  stage: Box; // the main view
  stage2?: Box; // C: the second, linked view
  aux?: Box; // A, B: a table, a queue, an order strip, buckets, levels
  code: Box; // the pseudocode column
  vars?: Box; // the variables dock
  caption: Box; // the narration dock: centred, at most two lines
}

export interface LayoutOptions {
  /** Height of the aux band (A default 152, B: what is left under the stage); false: none. */
  aux?: number | false;
  /** Leave room for the variables dock (default false: the stage takes it). */
  vars?: boolean;
  /** B: the stage's height (default 296). C: the first stage's share (default 0.6). */
  split?: number;
  /** A: a column of this width at the right of the stage (`stage2`, e.g. a call stack); the aux band keeps the full width. */
  side?: number;
}

/** The regions of layout `name`; see the module comment. */
export function layout(name: StageLayout['name'], o: LayoutOptions = {}): StageLayout {
  const bottom = (o.vars ? VARS.y : CAPTION.y) - SPACE.s; // last y the stage area may use
  const area = {...LEFT, y: TOP, h: bottom - TOP};
  const base = {name, title: TITLE, code: CODE, caption: CAPTION, ...(o.vars ? {vars: VARS} : {})};
  const cut = (h: number): [Box, Box] => {
    const top = {...area, h: snap(h)};
    return [top, {...area, y: top.y + top.h + SPACE.s, h: area.h - top.h - SPACE.s}];
  };
  if (name === 'A') {
    if (o.aux === false) return {...base, stage: area};
    const [stage, aux] = cut(area.h - (o.aux ?? 152) - SPACE.s);
    if (o.side) {
      const w = snap(o.side);
      return {...base, stage: {...stage, w: stage.w - w - SPACE.s}, stage2: {...stage, x: stage.x + stage.w - w, w}, aux};
    }
    return {...base, stage, aux};
  }
  if (name === 'B') {
    if (o.aux === false) return {...base, stage: area};
    const [stage, aux] = cut(o.split ?? 296);
    return {...base, stage, aux};
  }
  const [stage, stage2] = cut((area.h - SPACE.s) * (o.split ?? 0.6));
  return {...base, stage, stage2};
}

export const centre = (b: Box): [number, number] => [b.x + b.w / 2, b.y + b.h / 2];

/** A box shrunk by `p` on every side. */
export const inset = (b: Box, p: number): Box => ({x: b.x + p, y: b.y + p, w: b.w - 2 * p, h: b.h - 2 * p});

/** The k-th of n equal horizontal bands of a box (from the top), with `gap` between them. */
export function band(b: Box, k: number, n: number, gap: number = SPACE.s): Box {
  const h = (b.h - (n - 1) * gap) / n;
  return {x: b.x, y: snap(b.y + k * (h + gap)), w: b.w, h: snap(h)};
}

/** Boxes stacked from the top of `b`, of the heights given (0: what is left), with `gap` between them. */
export function stack(b: Box, heights: number[], gap: number = SPACE.s): Box[] {
  const fixed = heights.reduce((s, h) => s + h, 0) + gap * (heights.length - 1);
  let y = b.y;
  return heights.map(h => {
    const box = {x: b.x, y, w: b.w, h: h || b.h - fixed};
    y += box.h + gap;
    return box;
  });
}

/** The k-th of n equal vertical columns of a box (from the left), with `gap` between them. */
export function column(b: Box, k: number, n: number, gap: number = SPACE.s): Box {
  const w = (b.w - (n - 1) * gap) / n;
  return {x: snap(b.x + k * (w + gap)), y: b.y, w: snap(w), h: b.h};
}

/**
 * The size tier for content `w` × `h` px at tier 1 in `box`: the largest of
 * TIERS at which it fits (at most `max`). Content that does not fit at tier 1
 * is an error: the scene needs another layout or less content.
 */
export function tier(box: Box, w: number, h: number, what = 'content', max: number = TIERS[0], tiers: readonly number[] = TIERS): number {
  for (const k of tiers) if (k <= max && w * k <= box.w + 0.5 && h * k <= box.h + 0.5) return k;
  throw new Error(`${what} (${Math.round(w)}×${Math.round(h)} px) does not fit its region (${box.w}×${box.h})`);
}

/**
 * The size tier of a diagram of nodes at `pts` (scene coordinates): the largest
 * of TIERS at which two neighbours, each of radius UNIT.node times the tier,
 * still leave `gap` px between them (room for an edge, its weight and a tag).
 * Graphs and trees take it so that a sparse drawing on a large stage is not left
 * small (the nit of phase 0b). Never below 1.
 */
export function spreadTier(pts: Record<string, [number, number]>, gap: number = 3 * SPACE.l + SPACE.m, max: number = TIERS[0]): number {
  const p = Object.values(pts);
  let d = Infinity;
  for (let i = 0; i < p.length; i++)
    for (let j = i + 1; j < p.length; j++) d = Math.min(d, Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]));
  for (const k of TIERS) if (k <= max && 2 * UNIT.node * k + gap <= d) return k;
  return 1;
}

/**
 * `fit` for a diagram of nodes (graph, tree): the largest tier whose padding
 * (a node's radius plus the room for its tag) and node spacing both hold.
 * Returns the points and the tier, which the view takes as its `scale`.
 */
export function fitTier(
  box: Box,
  pts: Record<string, [number, number]>,
  o: {yUp?: boolean; maxScale?: number; room?: number | [number, number]} = {},
): {at: Record<string, [number, number]>; scale: number} {
  // `room`: px kept free beside a node at tier 1 besides its radius (default 62: a value tag); a scene that places its labels by
  // sidelabels.ts (bounded by the stage) needs only a margin
  const [rx, ry] = Array.isArray(o.room) ? o.room : [o.room ?? 62, o.room ?? 62];
  for (const k of TIERS) {
    const at = fit(box, pts, {...o, pad: [snap((UNIT.node + rx) * k), snap((UNIT.node + ry) * k)]});
    if (spreadTier(at, undefined, k) >= k) return {at, scale: k};
  }
  return {at: fit(box, pts, {...o, pad: [UNIT.node + rx, UNIT.node + ry]}), scale: 1};
}

/**
 * Map points in any units (a figure's TikZ coordinates, y up) into a box,
 * keeping their proportions, centred, with `pad` px kept free on each side.
 * `yUp` (default true) flips y, as TikZ and maths draw it. `maxScale` caps
 * the spread (px per unit), so a small graph is not blown up. Points land on
 * the 8 px grid.
 */
export function fit(
  box: Box,
  pts: Record<string, [number, number]>,
  o: {pad?: number | [number, number]; yUp?: boolean; maxScale?: number} = {},
): Record<string, [number, number]> {
  const [padX, padY] = Array.isArray(o.pad) ? o.pad : [o.pad ?? 64, o.pad ?? 64], flip = o.yUp ?? true ? -1 : 1;
  const xs = Object.values(pts).map(p => p[0]), ys = Object.values(pts).map(p => p[1] * flip);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const sx = x1 > x0 ? (box.w - 2 * padX) / (x1 - x0) : Infinity;
  const sy = y1 > y0 ? (box.h - 2 * padY) / (y1 - y0) : Infinity;
  let s = Math.min(sx, sy, o.maxScale ?? Infinity);
  if (!Number.isFinite(s)) s = 1;
  const [cx, cy] = centre(box);
  const out: Record<string, [number, number]> = {};
  for (const [k, [x, y]] of Object.entries(pts))
    out[k] = [snap(cx + (x - (x0 + x1) / 2) * s), snap(cy + (y * flip - (y0 + y1) / 2) * s)];
  return out;
}
