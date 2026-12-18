// Events and data of the all-pairs scenes (Floyd–Warshall, shortest paths by squaring): a digraph on vertices 1..n, its
// weight matrix, and the walks the entries stand for. Plain TS (no rendering imports), shared by two .algo.ts files.
export type Mat = number[][];

export interface Digraph {
  n: number;
  edges: [number, number, number][]; // [tail, head, weight], vertices 1..n
}

/** The five-vertex digraph of exm-floyd-warshall-five-vertices and exm-squaring-five-vertices (after CLRS 3e, Figure 25.1). */
export const FIVE: Digraph = {
  n: 5,
  edges: [[1, 2, 3], [1, 3, 8], [1, 5, -4], [2, 4, 1], [2, 5, 7], [3, 2, 4], [4, 1, 2], [4, 3, -5], [5, 4, 6]],
};

/** W: 0 on the diagonal, the weight of an edge, ∞ otherwise (rows and columns 0-based, vertices 1-based). */
export function weights({n, edges}: Digraph): Mat {
  const w: Mat = Array.from({length: n}, (_, u) => Array.from({length: n}, (_, v) => (u === v ? 0 : Infinity)));
  for (const [u, v, x] of edges) w[u - 1][v - 1] = Math.min(w[u - 1][v - 1], x);
  return w;
}

/** The walk each entry of W stands for: [u] on the diagonal, [u, v] for an edge, none (empty) otherwise. */
export function walksOf(w: Mat): number[][][] {
  return w.map((row, u) => row.map((x, v) => (u === v ? [u + 1] : x < Infinity ? [u + 1, v + 1] : [])));
}

/** The walk u → … → k followed by k → … → v (k counted once). */
export const join = (a: number[], b: number[]) => [...a, ...b.slice(1)];

export type APEvent =
  | {t: 'init'; d: Mat} // the matrix W is drawn
  // Floyd–Warshall
  | {t: 'round'; k: number; changes: number} // vertex k joins the allowed intermediate vertices; `changes` entries improve
  | {t: 'update'; k: number; u: number; v: number; a: number; b: number; value: number; old: number; walk: number[]; fast: boolean} // d(u,v) ← a + b
  | {t: 'keep'; k: number; u: number; v: number; a: number; b: number; value: number} // a + b is no better than d(u,v) = value
  // repeated squaring
  | {t: 'square'; i: number; m: number} // squaring i starts: D ← D ⊗ D, from walks of at most m edges to 2m
  | {t: 'sample'; u: number; v: number; sums: number[]; best: number; value: number; old: number; walk: number[]; fast: boolean} // one entry in full: k = best wins
  | {t: 'rest'; entries: {u: number; v: number; old: number; value: number}[]} // the other changed entries, all at once
  | {t: 'again'; m: number; n: number} // m ← 2m, then the test m < n − 1
  | {t: 'path'; u: number; v: number; nodes: number[]; weight: number} // one shortest path read off
  | {t: 'finish'; d: Mat};

/** Whether two matrices agree entry by entry (∞ equals ∞). */
export const sameMat = (a: Mat, b: Mat) => a.length === b.length && a.every((r, i) => r.every((x, j) => x === b[i][j]));

/** A random digraph without negative cycles: weights w(u,v) + h(u) − h(v) with w ≥ 0 and small potentials h. */
export function randomDigraph(rand: () => number): Digraph {
  const n = 2 + Math.floor(rand() * 5);
  const h = Array.from({length: n}, () => Math.floor(rand() * 7) - 3);
  const edges: [number, number, number][] = [];
  for (let u = 1; u <= n; u++)
    for (let v = 1; v <= n; v++)
      if (u !== v && rand() < 0.4) edges.push([u, v, Math.floor(rand() * 8) + h[u - 1] - h[v - 1]]);
  return {n, edges};
}

/** Independent reference: Bellman–Ford from every source (no negative cycles). */
export function referenceAllPairs(g: Digraph): Mat {
  const out: Mat = [];
  for (let s = 0; s < g.n; s++) {
    const d = Array(g.n).fill(Infinity);
    d[s] = 0;
    for (let r = 0; r < g.n; r++)
      for (const [u, v, x] of g.edges) if (d[u - 1] + x < d[v - 1]) d[v - 1] = d[u - 1] + x;
    out.push(d);
  }
  return out;
}
