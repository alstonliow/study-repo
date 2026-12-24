// note-source: 8e0d0e05
// LCA by binary lifting (notes/cs/tree-algorithms/lowest-common-ancestor): the ten-vertex tree of exm-lowest-common-ancestor-1
// and its two queries lca(10, 5) and lca(10, 9). Vertices are 1..n; parent[v] is p(v) with p(1) = 1.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeShape} from '../src/lib/families/tree-events.ts';

export interface Input {
  parent: number[]; // parent[v - 1] = p(v)
  queries: [number, number][];
}

export type LcaEvent =
  | {t: 'build'; tree: TreeShape; table: number[][]; depth: number[]} // table[v - 1][k] = A[v][k]
  | {t: 'query'; u: number; v: number} // a query begins: u and v are named
  | {t: 'depths'; u: number; v: number; swap: boolean} // if d(u) < d(v): swap
  | {t: 'lift'; k: number; u: number; v: number; ok: boolean; to: number} // if d(u) − 2^k ≥ d(v): u ← A[u][k]
  | {t: 'same'; u: number; v: number; eq: boolean} // if u = v
  | {t: 'down'; k: number; u: number; v: number; differ: boolean; to: [number, number]} // if A[u][k] ≠ A[v][k]: both jump
  | {t: 'answer'; u: number; v: number; lca: number; viaParent: boolean}
  | {t: 'done'};

export const example: Input = {parent: [1, 1, 1, 2, 2, 3, 4, 4, 6, 7], queries: [[10, 5], [10, 9]]};
export const vid = (v: number) => `v${v}`;

/** Columns of the table: the least K with 2^K above the greatest depth. */
export function lifting(parent: number[]) {
  const n = parent.length, depth: number[] = [];
  const d = (v: number): number => (depth[v - 1] ??= v === 1 ? 0 : d(parent[v - 1]) + 1);
  for (let v = 1; v <= n; v++) d(v);
  let K = 1;
  while (2 ** K <= Math.max(...depth)) K++;
  const table = parent.map(p => [p]);
  for (let k = 1; k < K; k++) for (let v = 1; v <= n; v++) table[v - 1][k] = table[table[v - 1][k - 1] - 1][k - 1];
  return {K, table, depth};
}

export function shapeOf(parent: number[]): TreeShape {
  const nodes: TreeShape['nodes'] = {};
  parent.forEach((_, k) => (nodes[vid(k + 1)] = {keys: [k + 1], children: []}));
  parent.forEach((p, k) => k > 0 && nodes[vid(p)].children.push(vid(k + 1)));
  return {root: vid(1), nodes};
}

export default defineAlgorithm<Input, LcaEvent, number[]>({
  example,
  *run({parent, queries}) {
    const {K, table, depth} = lifting(parent);
    const A = (v: number, k: number) => table[v - 1][k];
    const d = (v: number) => depth[v - 1];
    yield {t: 'build', tree: shapeOf(parent), table, depth};
    const out: number[] = [];
    for (const [u0, v0] of queries) {
      let u = u0, v = v0;
      yield {t: 'query', u, v};
      const swap = d(u) < d(v);
      if (swap) [u, v] = [v, u];
      yield {t: 'depths', u, v, swap};
      for (let k = K - 1; k >= 0; k--) {
        const ok = d(u) - 2 ** k >= d(v);
        const to = ok ? A(u, k) : u;
        yield {t: 'lift', k, u, v, ok, to};
        u = to;
      }
      const eq = u === v;
      yield {t: 'same', u, v, eq};
      if (eq) {
        yield {t: 'answer', u, v, lca: u, viaParent: false};
        out.push(u);
        continue;
      }
      for (let k = K - 1; k >= 0; k--) {
        const differ = A(u, k) !== A(v, k);
        const to: [number, number] = differ ? [A(u, k), A(v, k)] : [u, v];
        yield {t: 'down', k, u, v, differ, to};
        if (differ) [u, v] = to;
      }
      yield {t: 'answer', u, v, lca: A(u, 0), viaParent: true};
      out.push(A(u, 0));
    }
    yield {t: 'done'};
    return out;
  },
  reference({parent, queries}) {
    const up = (v: number) => {
      const path = [v];
      while (v !== 1) path.push((v = parent[v - 1]));
      return path;
    };
    return queries.map(([u, v]) => {
      const pu = new Set(up(u));
      return up(v).find(x => pu.has(x))!;
    });
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 14);
    const parent = [1];
    for (let v = 2; v <= n; v++) parent.push(1 + Math.floor(rand() * (v - 1)));
    const queries = Array.from({length: 4}, (): [number, number] => [1 + Math.floor(rand() * n), 1 + Math.floor(rand() * n)]);
    return {parent, queries};
  },
});
