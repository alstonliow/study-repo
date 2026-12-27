// note-source: 914651b7
// Heavy-light decomposition of the eleven-vertex tree of exm-hld-2 (notes/cs/tree-algorithms/heavy-light-decomposition): sizes and heavy
// children level by level (deepest first), then the heavy-first numbering, one heavy path at a time.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';

export interface Input {
  parent: number[]; // parent[v - 1] for v = 1..n, 0 for the root; children are taken in increasing order
  a: number[]; // values, used by the path-maximum scene
}
export interface Layout {
  size: number[];
  heavy: number[]; // 0: none
  head: number[];
  pos: number[];
  depth: number[];
}

export const example: Input = {parent: [0, 1, 1, 2, 2, 3, 4, 11, 6, 6, 9], a: [4, 7, 2, 3, 1, 6, 5, 2, 8, 3, 1]};

export const vid = (v: number) => `v${v}`;
export const vnum = (id: string) => Number(id.slice(1));
export const kidsOf = (parent: number[], v: number) => parent.map((p, k) => (p === v ? k + 1 : 0)).filter(Boolean);

export function shape(parent: number[]): TreeShape {
  const nodes: TreeShape['nodes'] = {};
  for (let v = 1; v <= parent.length; v++) nodes[vid(v)] = {keys: [v], children: kidsOf(parent, v).map(vid)};
  return {root: vid(1), nodes};
}

/** The decomposition by its definition: sizes, the first child of the largest size, heavy-first numbering. */
export function layout(parent: number[]): Layout {
  const n = parent.length;
  const size = Array<number>(n).fill(1), heavy = Array<number>(n).fill(0), head = Array<number>(n).fill(0), pos = Array<number>(n).fill(0), depth = Array<number>(n).fill(0);
  const sz = (v: number, d: number): number => {
    depth[v - 1] = d;
    size[v - 1] = 1 + kidsOf(parent, v).reduce((s, u) => s + sz(u, d + 1), 0);
    for (const u of kidsOf(parent, v)) if (!heavy[v - 1] || size[u - 1] > size[heavy[v - 1] - 1]) heavy[v - 1] = u;
    return size[v - 1];
  };
  sz(1, 0);
  let c = 0;
  const dec = (v: number, h: number) => {
    head[v - 1] = h;
    pos[v - 1] = c++;
    if (heavy[v - 1]) dec(heavy[v - 1], h);
    for (const u of kidsOf(parent, v)) if (u !== heavy[v - 1]) dec(u, u);
  };
  dec(1, 1);
  return {size, heavy, head, pos, depth};
}

export default defineAlgorithm<Input, TreeEvent, Layout>({
  example,
  *run({parent}) {
    const L = layout(parent), n = parent.length;
    yield {t: 'build', tree: shape(parent)};
    const maxD = Math.max(...L.depth);
    for (let d = maxD; d >= 0; d--) {
      const first = L.depth.findIndex(x => x === d) + 1;
      yield {t: 'field', id: vid(first), name: 'size', value: L.size[first - 1]};
    }
    const chain = function* (v: number, h: number): Generator<TreeEvent, void, void> {
      if (v === h) yield {t: 'visit', id: vid(v)};
      if (L.heavy[v - 1]) yield* chain(L.heavy[v - 1], h);
      for (const u of kidsOf(parent, v)) if (u !== L.heavy[v - 1]) yield* chain(u, u);
    };
    yield* chain(1, 1);
    yield {t: 'done'};
    void n;
    return L;
  },
  reference({parent}) {
    return layout(parent);
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 11);
    return {parent: [0, ...Array.from({length: n - 1}, (_, k) => 1 + Math.floor(rand() * (k + 1)))], a: Array.from({length: n}, () => 1 + Math.floor(rand() * 9))};
  },
});
