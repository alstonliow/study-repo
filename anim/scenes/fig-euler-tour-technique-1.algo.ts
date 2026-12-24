// note-source: 1dc3f26e
// Euler tour and subtree sum (notes/cs/tree-algorithms/euler-tour-technique, exm-euler-tour-1): the eight-vertex tree, the DFS that writes
// tin, tout and the array B, then the sum over the subtree of 5 as one range of B.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';

export interface Input {
  parent: number[]; // parent[v] for v = 1..n (parent[1] = 0, the root), children visited in increasing order
  a: number[]; // a[v - 1]
  q: number; // the vertex whose subtree is summed
}
export interface Result {
  tin: number[];
  tout: number[];
  sum: number;
}

export const example: Input = {parent: [0, 1, 1, 2, 2, 3, 5, 5], a: [3, 1, 4, 1, 5, 9, 2, 6], q: 5};

export const vid = (v: number) => `v${v}`;
export const vnum = (id: string) => Number(id.slice(1));

export function shape(parent: number[]): TreeShape {
  const n = parent.length;
  const kids = (v: number) => Array.from({length: n}, (_, k) => k + 1).filter(u => parent[u - 1] === v);
  const nodes: TreeShape['nodes'] = {};
  for (let v = 1; v <= n; v++) nodes[vid(v)] = {keys: [v], children: kids(v).map(vid)};
  return {root: vid(1), nodes};
}

export default defineAlgorithm<Input, TreeEvent, Result>({
  example,
  *run({parent, a, q}) {
    const n = parent.length;
    const tree = shape(parent);
    const tin = Array<number>(n).fill(0), tout = Array<number>(n).fill(0), B: number[] = [];
    yield {t: 'build', tree};
    const dfs = function* (v: number): Generator<TreeEvent, void, void> {
      tin[v - 1] = B.length;
      B.push(a[v - 1]);
      yield {t: 'visit', id: vid(v)};
      for (const u of tree.nodes[vid(v)].children) yield* dfs(vnum(u!));
      tout[v - 1] = B.length;
      yield {t: 'field', id: vid(v), name: 'tin', value: `[${tin[v - 1]}, ${tout[v - 1]})`};
    };
    yield* dfs(1);
    yield {t: 'op', op: {op: 'sum', args: [q]}};
    yield {t: 'found', id: vid(q)};
    yield {t: 'done'};
    let sum = 0;
    for (let i = tin[q - 1]; i < tout[q - 1]; i++) sum += B[i];
    return {tin, tout, sum};
  },
  reference({parent, a, q}) {
    const n = parent.length;
    const kids = (v: number) => Array.from({length: n}, (_, k) => k + 1).filter(u => parent[u - 1] === v);
    const tin = Array<number>(n).fill(0), tout = Array<number>(n).fill(0);
    let c = 0;
    const go = (v: number) => {
      tin[v - 1] = c++;
      kids(v).forEach(go);
      tout[v - 1] = c;
    };
    go(1);
    const sub = (v: number): number => a[v - 1] + kids(v).reduce((s, u) => s + sub(u), 0);
    return {tin, tout, sum: sub(q)};
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 9);
    const parent = [0, ...Array.from({length: n - 1}, (_, k) => 1 + Math.floor(rand() * (k + 1)))];
    return {parent, a: Array.from({length: n}, () => 1 + Math.floor(rand() * 9)), q: 1 + Math.floor(rand() * n)};
  },
});
