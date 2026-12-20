// note-source: 23872edc
// Stacking blocks (notes/cs/algorithm-design/lis, section Stacking blocks).
// ANIMATION-ONLY INPUT (owner approved, 2026-12-15): the note has no numeric example, so this animation uses two boxes,
// (6,5,3) and (4,3,2), in all their rotations (each dimension once as the height, base l >= w). The note itself is not changed.
// The 3n = 6 oriented boxes are sorted by decreasing base area; x(i) is the tallest tower with oriented box i on top,
// computed from the first box on; a box sits on an earlier one whose base is larger in both directions.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {type ChainEvent, chainRun} from '../src/lib/scenes/lis-events.ts';

export type Input = [number, number, number][];
export const example: Input = [[6, 5, 3], [4, 3, 2]];

interface Oriented {l: number; w: number; h: number}
export function orient(boxes: Input): Oriented[] {
  const out: Oriented[] = [];
  for (const [a, b, c] of boxes) {
    for (const [p, q, h] of [[a, b, c], [b, c, a], [a, c, b]]) out.push({l: Math.max(p, q), w: Math.min(p, q), h});
  }
  return out.sort((u, v) => v.l * v.w - u.l * u.w || v.l - u.l || v.h - u.h);
}

export default defineAlgorithm<Input, ChainEvent, number>({
  example,
  run(boxes) {
    const b = orient(boxes), n = b.length;
    return chainRun({
      n, weight: i => b[i].h, order: Array.from({length: n}, (_, i) => i),
      cands: i => Array.from({length: i}, (_, j) => j),
      ok: (i, j) => b[j].l > b[i].l && b[j].w > b[i].w,
      why: (i, j, ok, sum) => (ok ? `${b[j].l}×${b[j].w} is larger than ${b[i].l}×${b[i].w}: ${b[i].h} + x(${j}) = ${sum}` : `${b[j].l}×${b[j].w} does not cover ${b[i].l}×${b[i].w}`),
      rows: [b.map(o => `${o.l}×${o.w}`), b.map(o => String(o.h)), Array(n).fill('')], xRow: 2,
      label: (i, first) => `${first ? '' : '+'}${b[i].h}`,
    });
  },
  reference(boxes) {
    const b = orient(boxes);
    // an independent check: the tallest tower by recursion over "what can sit on what", no sorting assumed
    const memo = new Map<number, number>();
    const top = (i: number): number => {
      if (!memo.has(i)) memo.set(i, b[i].h + Math.max(0, ...b.map((o, j) => (b[i].l < o.l && b[i].w < o.w ? top(j) : 0))));
      return memo.get(i)!;
    };
    return Math.max(...b.map((_, i) => top(i)));
  },
  random(rand) {
    return Array.from({length: 1 + Math.floor(rand() * 3)}, (): [number, number, number] => [1 + Math.floor(rand() * 6), 1 + Math.floor(rand() * 6), 1 + Math.floor(rand() * 6)]);
  },
});
