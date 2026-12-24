// note-source: 14e44dfc
// Long-path decomposition and ladders of the nine-vertex tree of exm-level-ancestors-1 (notes/cs/tree-algorithms/level-ancestors): heights level by
// level (deepest first), then the ladder of each long path, one path at a time.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';

export interface Input {
  parent: number[]; // parent[v - 1] for v = 1..n, 0 for the root; children in increasing order
}
export interface Decomposition {
  h: number[];
  long: number[]; // 0: none
  depth: number[];
  ladders: Record<number, number[]>; // by the top of the path
  tops: number[]; // in increasing order
}

export const example: Input = {parent: [0, 1, 2, 3, 4, 5, 3, 7, 4]};

export const vid = (v: number) => `v${v}`;
export const vnum = (id: string) => Number(id.slice(1));
export const kidsOf = (parent: number[], v: number) => parent.map((p, k) => (p === v ? k + 1 : 0)).filter(Boolean);

export function shape(parent: number[]): TreeShape {
  const nodes: TreeShape['nodes'] = {};
  for (let v = 1; v <= parent.length; v++) nodes[vid(v)] = {keys: [v], children: kidsOf(parent, v).map(vid)};
  return {root: vid(1), nodes};
}

/** By the definition: h = vertices on a longest downward path, the long child has the largest h (the first of equals). */
export function decompose(parent: number[]): Decomposition {
  const n = parent.length;
  const h = Array<number>(n).fill(1), long = Array<number>(n).fill(0), depth = Array<number>(n).fill(0);
  const go = (v: number, d: number): void => {
    depth[v - 1] = d;
    for (const u of kidsOf(parent, v)) {
      go(u, d + 1);
      if (!long[v - 1] || h[u - 1] > h[long[v - 1] - 1]) long[v - 1] = u;
    }
    h[v - 1] = long[v - 1] ? 1 + h[long[v - 1] - 1] : 1;
  };
  go(1, 0);
  const tops = [1];
  for (let v = 1; v <= n; v++) for (const u of kidsOf(parent, v)) if (u !== long[v - 1]) tops.push(u);
  tops.sort((a, b) => a - b);
  const ladders: Record<number, number[]> = {};
  for (const t of tops) {
    const P = [t];
    while (long[P[P.length - 1] - 1]) P.push(long[P[P.length - 1] - 1]);
    const A: number[] = [];
    for (let v = t, c = 0; parent[v - 1] && c < P.length; c++) (v = parent[v - 1]), A.unshift(v);
    ladders[t] = [...A, ...P];
  }
  return {h, long, depth, ladders, tops};
}

export default defineAlgorithm<Input, TreeEvent, Decomposition>({
  example,
  *run({parent}) {
    const D = decompose(parent);
    yield {t: 'build', tree: shape(parent)};
    for (let d = Math.max(...D.depth); d >= 0; d--) {
      const first = D.depth.findIndex(x => x === d) + 1;
      yield {t: 'field', id: vid(first), name: 'h', value: D.h[first - 1]};
    }
    for (const t of D.tops) yield {t: 'visit', id: vid(t)};
    yield {t: 'done'};
    return D;
  },
  reference({parent}) {
    return decompose(parent);
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 11);
    return {parent: [0, ...Array.from({length: n - 1}, (_, k) => 1 + Math.floor(rand() * (k + 1)))]};
  },
});
