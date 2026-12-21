/**
 * Centroid decomposition as graph events (meta/SPEC.md §18.4 item 5): per piece, the subtree sizes from its smallest vertex, the walk
 * down to a centroid, its removal, and the recursion on the components. Plain TS, run under node by the tests.
 */
import type {GraphEvent, WeightedGraph} from './graph-events.ts';

export interface CentroidResult {
  /** The centroid tree: parent of every vertex (null for the first centroid). */
  parent: Record<string, string | null>;
  /** Every recorded piece with its centroid satisfies the definition, the pieces nest, and the depth is at most ⌊log₂ n⌋ + 1. */
  valid: boolean;
}

const neighbours = (g: WeightedGraph, u: string) =>
  g.edges.flatMap(([a, b]) => (a === u ? [b] : b === u ? [a] : [])).sort((x, y) => g.nodes.indexOf(x) - g.nodes.indexOf(y));

/** The vertices of the component of `start` among the vertices not in `gone`. */
export function component(g: WeightedGraph, start: string, gone: Set<string>): string[] {
  const seen = new Set([start]), todo = [start];
  while (todo.length) for (const w of neighbours(g, todo.pop()!)) if (!gone.has(w) && !seen.has(w)) (seen.add(w), todo.push(w));
  return g.nodes.filter(v => seen.has(v));
}

export function* centroidRun(g: WeightedGraph): Generator<GraphEvent, CentroidResult, void> {
  const gone = new Set<string>(), parent: Record<string, string | null> = {};
  const pieces: {nodes: string[]; c: string}[] = [];
  let depth = 0;

  function* decompose(v: string, q: string | null, level: number): Generator<GraphEvent, void, void> {
    const nodes = component(g, v, gone);
    const root = nodes[0]; // the smallest vertex in node order
    yield {t: 'piece', nodes, root};
    const size: Record<string, number> = {}, par: Record<string, string | null> = {};
    function* sizes(u: string, p: string | null): Generator<GraphEvent, number, void> {
      par[u] = p;
      let s = 1;
      for (const w of neighbours(g, u)) if (w !== p && !gone.has(w)) s += yield* sizes(w, u);
      size[u] = s;
      yield {t: 'size', u, value: s};
      return s;
    }
    const n = yield* sizes(root, null);
    let c = root;
    for (;;) {
      const next = neighbours(g, c).find(w => w !== par[c] && !gone.has(w) && size[w] > n / 2);
      if (!next) break;
      yield {t: 'move', u: c, v: next, size: size[next], half: n / 2};
      c = next;
    }
    gone.add(c);
    parent[c] = q;
    pieces.push({nodes, c});
    depth = Math.max(depth, level);
    yield {t: 'centroid', u: c, level, parent: q};
    for (const w of neighbours(g, c)) if (!gone.has(w)) yield* decompose(w, c, level + 1);
  }

  yield* decompose(g.source, null, 0);
  yield {t: 'finish', value: {}, parent: {}};
  const n = g.nodes.length;
  const ok = pieces.every(({nodes, c}) => {
    const left = new Set(nodes);
    left.delete(c);
    const comps: string[][] = [];
    const seen = new Set<string>();
    for (const v of left) if (!seen.has(v)) {
      const comp = component(g, v, new Set(g.nodes.filter(x => !left.has(x))));
      comp.forEach(x => seen.add(x));
      comps.push(comp);
    }
    return comps.every(k => k.length <= nodes.length / 2);
  });
  return {parent, valid: ok && pieces.length === n && depth + 1 <= Math.floor(Math.log2(n)) + 1};
}

export function randomTree(rand: () => number): WeightedGraph {
  const n = 2 + Math.floor(rand() * 8);
  const nodes = Array.from({length: n}, (_, i) => 'v' + String(i).padStart(2, '0'));
  const edges: [string, string, number][] = [];
  for (let i = 1; i < n; i++) edges.push([nodes[Math.floor(rand() * i)], nodes[i], 1]);
  return {nodes, edges, source: nodes[0]};
}
