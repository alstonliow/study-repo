// note-source: c4cf8e5f
// Dijkstra's algorithm (notes/cs/graph-algorithms/dijkstra): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import {outEdges, type GraphEvent, type WeightedGraph} from '../src/lib/families/graph-events.ts';

type Result = {dist: Record<string, number>; order: string[]};

/** The graph of the note's figure (fig-dijkstra-1). */
export const example: WeightedGraph = {
  nodes: ['s', 'a', 'b', 'c', 'd'],
  edges: [
    ['s', 'a', 7], ['s', 'c', 2], ['c', 'a', 3], ['a', 'b', 1],
    ['c', 'd', 8], ['a', 'd', 4], ['b', 'd', 1], ['d', 'b', 2],
  ],
  source: 's',
};

/** Ties in the queue go to the earlier vertex of `nodes`, as in the figure. */
const minimum = (g: WeightedGraph, Q: Set<string>, d: Record<string, number>) =>
  g.nodes.filter(v => Q.has(v)).reduce((a, b) => (d[b] < d[a] ? b : a));

export default defineAlgorithm<WeightedGraph, GraphEvent, Result>({
  example,

  *run(g) {
    const d: Record<string, number> = {}, parent: Record<string, string | null> = {};
    for (const v of g.nodes) (d[v] = Infinity), (parent[v] = null);
    d[g.source] = 0;
    yield {t: 'init', value: {...d}};
    const Q = new Set(g.nodes);
    const queue = (): [string, number][] => g.nodes.filter(v => Q.has(v)).map(v => [v, d[v]]);
    yield {t: 'queue', entries: queue()};
    const order: string[] = [];
    while (Q.size) {
      const u = minimum(g, Q, d);
      Q.delete(u);
      order.push(u);
      yield {t: 'pick', u, value: d[u]};
      yield {t: 'queue', entries: queue()};
      for (const [v, w] of outEdges(g, u)) {
        const via = d[u] + w;
        yield {t: 'consider', u, v, w, via, old: d[v]};
        if (via < d[v]) {
          const old = d[v];
          d[v] = via;
          parent[v] = u;
          yield {t: 'improve', u, v, value: via, old};
          yield {t: 'queue', entries: queue()};
        } else {
          yield {t: 'keep', u, v, value: d[v]};
        }
      }
      yield {t: 'settle', u};
    }
    yield {t: 'finish', value: {...d}, parent: {...parent}};
    return {dist: d, order};
  },

  // Bellman–Ford as the direct check of the distances.
  reference(g) {
    const d: Record<string, number> = {};
    for (const v of g.nodes) d[v] = Infinity;
    d[g.source] = 0;
    for (let k = 1; k < g.nodes.length; k++)
      for (const [u, v, w] of g.edges) if (d[u] + w < d[v]) d[v] = d[u] + w;
    return {dist: d, order: [...g.nodes]};
  },

  // the same distances; every vertex leaves the queue once, in non-decreasing distance
  agree(got, want) {
    const vs = Object.keys(want.dist);
    return vs.every(v => got.dist[v] === want.dist[v])
      && got.order.length === vs.length && new Set(got.order).size === vs.length
      && got.order.every((v, i) => i === 0 || got.dist[got.order[i - 1]] <= got.dist[v]);
  },

  random(rand) {
    const n = 3 + Math.floor(rand() * 6);
    const nodes = Array.from({length: n}, (_, i) => 'v' + i);
    const edges: [string, string, number][] = [];
    for (const u of nodes) for (const v of nodes) if (u !== v && rand() < 0.35) edges.push([u, v, Math.floor(rand() * 10)]);
    return {nodes, edges, source: nodes[0]};
  },

  // a reader's own graph (reserved: src/lib/input.ts); weights must not be negative for Dijkstra
  input: {
    schema: {kind: 'graph', directed: true, weights: {min: 0, max: 99, int: true}, maxNodes: 8, source: true},
    check: g => {
      const seen = new Set<string>();
      return g.edges.flatMap(([u, v]) => (seen.has(u + '>' + v) ? [`the edge ${u} → ${v} is given twice`] : (seen.add(u + '>' + v), [])));
    },
    layout: ringLayout,
  },
});
