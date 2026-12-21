/**
 * Systems of difference constraints as graph events (meta/SPEC.md §18.4 item 5): the constraint graph and its checks. The shortest
 * path run itself is Bellman–Ford, whose events the scenes take from fig-bellman-ford-2; this file has the input type, the graph,
 * the negative-cycle walk and the references. Plain TS, run under node by the tests.
 */
import type {WeightedGraph} from './graph-events.ts';

/** The unknowns x_1..x_n and constraints [i, j, c] meaning x_j − x_i ≤ c. */
export interface DiffSystem {
  n: number;
  cons: [number, number, number][];
}
export interface DiffResult {
  feasible: boolean;
  x: number[];
  /** The returned x satisfies every constraint (true when infeasible). */
  valid: boolean;
}

/** The constraint graph of the note: an edge i → j of weight c per constraint, then 0 → i of weight 0 for every i. */
export function constraintGraph(s: DiffSystem): WeightedGraph {
  const nodes = Array.from({length: s.n + 1}, (_, i) => String(i));
  return {
    nodes,
    edges: [...s.cons.map(([i, j, c]) => [String(i), String(j), c] as [string, string, number]), ...nodes.slice(1).map(v => ['0', v, 0] as [string, string, number])],
    source: '0',
  };
}

export const satisfies = (s: DiffSystem, x: number[]) => s.cons.every(([i, j, c]) => x[j - 1] - x[i - 1] <= c);

/** A negative cycle found after the passes: relax once more; the last vertex that changes leads back into a cycle. Null if none. */
export function negativeCycle(g: WeightedGraph, d0: Record<string, number>, parent0: Record<string, string | null>): string[] | null {
  const d = {...d0}, parent = {...parent0};
  let last: string | null = null;
  for (const [u, v, w] of g.edges) if (d[u] + w < d[v]) {
    d[v] = d[u] + w;
    parent[v] = u;
    last = v;
    break;
  }
  if (!last) return null;
  for (let k = 0; k < g.nodes.length; k++) last = parent[last!]!;
  const cycle = [last!];
  for (let v = parent[last!]!; v !== last; v = parent[v]!) cycle.push(v);
  return cycle.reverse();
}

/** Feasible exactly when the constraint graph has no negative cycle: Floyd–Warshall on the constraint edges. */
export function feasibleReference(s: DiffSystem): boolean {
  const n = s.n + 1;
  const D = Array.from({length: n}, (_, i) => Array.from({length: n}, (_, j) => (i === j ? 0 : Infinity)));
  for (const [i, j, c] of s.cons) D[i][j] = Math.min(D[i][j], c);
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) D[i][j] = Math.min(D[i][j], D[i][k] + D[k][j]);
  return D.every((row, i) => row[i] >= 0);
}

export function randomDiff(rand: () => number): DiffSystem {
  const n = 2 + Math.floor(rand() * 3);
  const cons: [number, number, number][] = [];
  for (let k = 1 + Math.floor(rand() * 6); k > 0; k--) {
    const i = 1 + Math.floor(rand() * n), j = 1 + Math.floor(rand() * n);
    if (i !== j) cons.push([i, j, Math.floor(rand() * 7) - 2]);
  }
  return {n, cons};
}
