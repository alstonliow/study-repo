// note-source: b145cdb6
// Bellman–Ford, the usual implementation (notes/cs/graph-algorithms/bellman-ford-in-place): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';

type Result = {dist: Record<string, number>; negative: boolean};

/** The digraph of the note's example (CLRS 24.4), with the edges in the order the passes use. */
export const example: WeightedGraph = {
  nodes: ['s', 't', 'x', 'y', 'z'],
  edges: [
    ['t', 'x', 5], ['t', 'y', 8], ['t', 'z', -4], ['x', 't', -2], ['y', 'x', -3],
    ['y', 'z', 9], ['z', 'x', 7], ['z', 's', 2], ['s', 't', 6], ['s', 'y', 7],
  ],
  source: 's',
};

export default defineAlgorithm<WeightedGraph, GraphEvent, Result>({
  example,

  *run(g) {
    const d: Record<string, number> = {}, parent: Record<string, string | null> = {};
    for (const v of g.nodes) (d[v] = Infinity), (parent[v] = null);
    d[g.source] = 0;
    yield {t: 'init', value: {...d}};
    for (let i = 1; i < g.nodes.length; i++) {
      let changed = 0;
      for (const [u, v, w] of g.edges) {
        yield {t: 'consider', u, v, w, via: d[u] + w, old: d[v]};
        if (d[u] + w < d[v]) {
          const old = d[v];
          d[v] = d[u] + w;
          parent[v] = u;
          changed++;
          yield {t: 'improve', u, v, value: d[v], old};
        } else yield {t: 'keep', u, v, value: d[v]};
      }
      yield {t: 'round', i, changed};
    }
    const negative = g.edges.some(([u, v, w]) => d[u] + w < d[v]);
    yield {t: 'finish', value: {...d}, parent: {...parent}};
    return {dist: d, negative};
  },

  // Floyd–Warshall-free check: the distance by the shortest walk of at most n - 1 edges, layer by layer
  reference(g) {
    let cur: Record<string, number> = {};
    for (const v of g.nodes) cur[v] = Infinity;
    cur[g.source] = 0;
    for (let k = 1; k < g.nodes.length; k++) {
      const next = {...cur};
      for (const [u, v, w] of g.edges) if (cur[u] + w < next[v]) next[v] = cur[u] + w;
      cur = next;
    }
    return {dist: cur, negative: g.edges.some(([u, v, w]) => cur[u] + w < cur[v])};
  },

  // layered passes can only be slower than in-place ones, so compare when no negative cycle exists
  agree: (got, want) => want.negative || Object.keys(want.dist).every(v => got.dist[v] === want.dist[v]),

  random(rand) {
    const n = 3 + Math.floor(rand() * 4);
    const nodes = Array.from({length: n}, (_, i) => 'v' + i);
    const edges: [string, string, number][] = [];
    for (const u of nodes) for (const v of nodes) if (u !== v && rand() < 0.35) edges.push([u, v, Math.floor(rand() * 10) - 2]);
    return {nodes, edges, source: nodes[0]};
  },

  input: {
    schema: {kind: 'graph', directed: true, weights: {min: -9, max: 99, int: true}, maxNodes: 7, source: true},
    check: g => {
      const seen = new Set<string>();
      return g.edges.flatMap(([u, v]) => (seen.has(u + '>' + v) ? [`the edge ${u} → ${v} is given twice`] : (seen.add(u + '>' + v), [])));
    },
    layout: ringLayout,
  },
});
