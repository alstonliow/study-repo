/**
 * The three standard layouts of a 1920×1080 scene (meta/SPEC.md §18.4 item 6).
 * A scene picks one by name and places its views in the named regions, so no
 * scene hand-places panels. Coordinates are the canvas's: origin at the
 * centre, y down. Boxes are given by their top-left corner and size.
 *
 *   A  stage left, pseudocode right                 (graphs: Dijkstra)
 *   B  wide stage on top, pseudocode lower right    (arrays)
 *   C  two linked stages left, pseudocode right     (a heap as tree + array)
 *
 * Plain TS (no rendering imports): tested under node.
 */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface StageLayout {
  name: 'A' | 'B' | 'C';
  title: [number, number]; // left end of the title line
  stage: Box; // the main view
  stage2?: Box; // C only: the second, linked view
  code: Box; // pseudocode: top-left corner and width; height is what it needs
  panel: Box; // variables, queue, table: under the stage (A, C) or left of the code (B)
  caption: [number, number]; // centre of the narration line
}

export const LAYOUTS: Record<StageLayout['name'], StageLayout> = {
  A: {
    name: 'A',
    title: [-900, -470],
    stage: {x: -900, y: -420, w: 940, h: 620},
    code: {x: 80, y: -440, w: 820, h: 860},
    panel: {x: -900, y: 215, w: 940, h: 215},
    caption: [0, 480],
  },
  B: {
    name: 'B',
    title: [-900, -470],
    stage: {x: -900, y: -420, w: 1800, h: 400},
    code: {x: 300, y: -10, w: 600, h: 440},
    panel: {x: -900, y: 0, w: 1150, h: 420},
    caption: [0, 480],
  },
  C: {
    name: 'C',
    title: [-900, -470],
    stage: {x: -900, y: -420, w: 940, h: 450},
    stage2: {x: -900, y: 60, w: 940, h: 180},
    code: {x: 80, y: -440, w: 820, h: 860},
    panel: {x: -900, y: 270, w: 940, h: 160},
    caption: [0, 480],
  },
};

export function layout(name: StageLayout['name']): StageLayout {
  return LAYOUTS[name];
}

export const centre = (b: Box): [number, number] => [b.x + b.w / 2, b.y + b.h / 2];

/** A box shrunk by `p` on every side. */
export const inset = (b: Box, p: number): Box => ({x: b.x + p, y: b.y + p, w: b.w - 2 * p, h: b.h - 2 * p});

/**
 * Map points in any units (a figure's TikZ coordinates, y up) into a box,
 * keeping their proportions, centred, with `pad` px kept free on each side.
 * `yUp` (default true) flips y, as TikZ and maths draw it.
 */
export function fit(
  box: Box,
  pts: Record<string, [number, number]>,
  o: {pad?: number; yUp?: boolean; maxScale?: number} = {},
): Record<string, [number, number]> {
  const pad = o.pad ?? 60, flip = o.yUp ?? true ? -1 : 1;
  const xs = Object.values(pts).map(p => p[0]), ys = Object.values(pts).map(p => p[1] * flip);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const sx = x1 > x0 ? (box.w - 2 * pad) / (x1 - x0) : Infinity;
  const sy = y1 > y0 ? (box.h - 2 * pad) / (y1 - y0) : Infinity;
  let s = Math.min(sx, sy, o.maxScale ?? Infinity);
  if (!isFinite(s)) s = 1;
  const [cx, cy] = centre(box);
  const out: Record<string, [number, number]> = {};
  for (const [k, [x, y]] of Object.entries(pts))
    out[k] = [cx + (x - (x0 + x1) / 2) * s, cy + (y * flip - (y0 + y1) / 2) * s];
  return out;
}
