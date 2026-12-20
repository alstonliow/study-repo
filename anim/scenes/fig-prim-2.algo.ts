// note-source: e82646d4
// Prim's algorithm (notes/cs/graph-algorithms/prim): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';

type Result = {weight: number; parent: Record<string, string | null>; order: string[]};

/** The graph of fig-minimum-spanning-trees-1 (undirected, each edge once); the tree grows from a. */
export const example: WeightedGraph = {
  nodes: ['a', 'b', 'c', 'd', 'e', 'f'],
  edges: [
    ['a', 'b', 4], ['a', 'd', 2], ['b', 'c', 6], ['b', 'e', 3], ['d', 'e', 5],
    ['c', 'e', 4], ['c', 'f', 3], ['e', 'f', 7], ['a', 'e', 8], ['b', 'd', 9],
  ],
  source: 'a',
};

/** Neighbours with weights, in the order of `nodes`. */
export const around = (g: WeightedGraph, u: string): [string, number][] =>
  g.edges.flatMap(([a, b, w]): [string, number][] => (a === u ? [[b, w]] : b === u ? [[a, w]] : []))
    .sort((x, y) => g.nodes.indexOf(x[0]) - g.nodes.indexOf(y[0]));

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
      const u = g.nodes.filter(v => Q.has(v)).reduce((a, b) => (d[b] < d[a] ? b : a)); // ties: the earlier vertex
      if (d[u] === Infinity) break; // the rest is another component
      Q.delete(u);
      order.push(u);
      yield {t: 'pick', u, value: d[u]};
      yield {t: 'queue', entries: queue()};
      for (const [v, w] of around(g, u)) {
        if (!Q.has(v)) continue;
        yield {t: 'consider', u, v, w, via: w, old: d[v]};
        if (w < d[v]) {
          const old = d[v];
          d[v] = w;
          parent[v] = u;
          yield {t: 'improve', u, v, value: w, old};
          yield {t: 'queue', entries: queue()};
        } else yield {t: 'keep', u, v, value: d[v]};
      }
      yield {t: 'settle', u};
    }
    yield {t: 'finish', value: {...d}, parent: {...parent}};
    return {weight: order.reduce((s, v) => s + (parent[v] ? d[v] : 0), 0), parent, order};
  },

  // Kruskal's weight of a minimum spanning tree of the component of the source
  reference(g) {
    const seen = new Set([g.source]);
    let total = 0;
    for (;;) {
      let best: [string, string, number] | null = null;
      for (const [u, v, w] of g.edges)
        if (seen.has(u) !== seen.has(v) && (!best || w < best[2])) best = [u, v, w];
      if (!best) break;
      seen.add(best[0]);
      seen.add(best[1]);
      total += best[2];
    }
    return {weight: total, parent: {}, order: []};
  },

  agree: (got, want) => got.weight === want.weight,

  random(rand) {
    const n = 3 + Math.floor(rand() * 5);
    const nodes = Array.from({length: n}, (_, i) => 'v' + i);
    const edges: [string, string, number][] = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rand() < 0.45) edges.push([nodes[i], nodes[j], 1 + Math.floor(rand() * 9)]);
    return {nodes, edges, source: nodes[0]};
  },

  input: {
    schema: {kind: 'graph', directed: false, weights: {min: 1, max: 99, int: true}, maxNodes: 9, source: true},
    check: g => {
      const seen = new Set<string>();
      return g.edges.flatMap(([u, v]) => {
        const k = [u, v].sort().join('-');
        return seen.has(k) ? [`the edge ${u}–${v} is given twice`] : (seen.add(k), []);
      });
    },
    layout: ringLayout,
  },
});
