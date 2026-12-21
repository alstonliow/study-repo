/**
 * Where a small label goes beside a node (plain TS, tested). Each label takes the first side of its node, in the given order,
 * where it crosses no edge, meets no other node and no label placed before it, and stays inside the bounds; if no side is clear it
 * takes the first side that only lacks an edge-free background (`plate`: the label sits on a patch in the page colour), and if
 * even that fails the first side, on a plate. Lifted from the tree scenes of round 9 (tourtree.tsx) for the graph badges of round 10.
 */
export interface Pt {x: number; y: number}
export interface Rect4 {x0: number; y0: number; x1: number; y1: number}
export interface LabelSpec {
  /** The node the label belongs to. */
  node: string;
  /** Size of the label. */
  w: number;
  h: number;
}
export interface Placed {x: number; y: number; plate: boolean}

/** The default order of sides: right, left, lower left, upper right, lower right, upper left (round 9). */
export const SIDES: [number, number][] = [[1, 0], [-1, 0], [-0.7, 0.7], [0.7, -0.7], [0.7, 0.7], [-0.7, -0.7]];

export interface PlaceOptions {
  nodes: Map<string, Pt>;
  /** Node radius. */
  r: number;
  /** Edges as pairs of node ids, taken as straight lines between node centres. */
  edges: [string, string][];
  labels: LabelSpec[];
  sides?: [number, number][];
  /** The region labels must stay in (x, y, w, h). */
  bounds?: {x: number; y: number; w: number; h: number};
  pad?: number;
}

/** The centre of a label of size w × h on side (sx, sy) of the node at p. Sides with sy = 0 or sx = 0 are straight; the others diagonal. */
export function sideCentre(p: Pt, r: number, w: number, h: number, [sx, sy]: [number, number]): Pt {
  if (sy === 0) return {x: p.x + sx * (r + 6 + w / 2), y: p.y};
  if (sx === 0) return {x: p.x, y: p.y + sy * (r + 6 + h / 2)};
  return {x: p.x + Math.sign(sx) * (r * 0.7 + 4 + w / 2), y: p.y + Math.sign(sy) * (r * 0.7 + 4 + h / 2)};
}

export function placeLabels(o: PlaceOptions): Placed[] {
  const {r, pad = 6} = o, sides = o.sides ?? SIDES;
  const ids = [...o.nodes.keys()];
  const placed: Rect4[] = [];
  const hit = (a: Rect4, b: Rect4) => a.x0 < b.x1 + pad && a.x1 > b.x0 - pad && a.y0 < b.y1 + pad && a.y1 > b.y0 - pad;
  const inBox = (b: Rect4, x: number, y: number) => x >= b.x0 - pad && x <= b.x1 + pad && y >= b.y0 - pad && y <= b.y1 + pad;
  const hitsEdge = (b: Rect4) =>
    o.edges.some(([a, c]) => {
      const A = o.nodes.get(a), C = o.nodes.get(c);
      if (!A || !C) return false;
      for (let t = 0; t <= 1; t += 0.04) if (inBox(b, A.x + (C.x - A.x) * t, A.y + (C.y - A.y) * t)) return true;
      return false;
    });
  const hitsNode = (b: Rect4, self: string) =>
    ids.some(q => {
      if (q === self) return false;
      const c = o.nodes.get(q)!;
      const dx = Math.max(b.x0 - c.x, 0, c.x - b.x1), dy = Math.max(b.y0 - c.y, 0, c.y - b.y1);
      return Math.hypot(dx, dy) < r + 4;
    });
  return o.labels.map(({node, w, h}) => {
    const p = o.nodes.get(node)!;
    let pick: Placed | undefined;
    for (const plate of [false, true]) {
      for (const s of sides) {
        if (pick) break;
        const {x: cx, y: cy} = sideCentre(p, r, w, h, s);
        const b = {x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2};
        const bd = o.bounds;
        if (bd && (b.x0 < bd.x + 8 || b.x1 > bd.x + bd.w - 8 || b.y0 < bd.y + 8 || b.y1 > bd.y + bd.h - 8)) continue;
        if ((!plate && hitsEdge(b)) || hitsNode(b, node) || placed.some(q => hit(q, b))) continue;
        pick = {x: cx, y: cy, plate};
        placed.push(b);
      }
    }
    if (!pick) {
      const {x: cx, y: cy} = sideCentre(p, r, w, h, sides[0]);
      pick = {x: cx, y: cy, plate: true};
      placed.push({x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2});
    }
    return pick;
  });
}
