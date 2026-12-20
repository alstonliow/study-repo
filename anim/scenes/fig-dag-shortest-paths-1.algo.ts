// note-source: 909f570d
// DAG relaxation (notes/cs/graph-algorithms/dag-shortest-paths): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';

type Result = {dist: Record<string, number>};

/** The DAG of the note's figure (weighted-shortest-paths-1 there), with a negative edge. */
export const example: WeightedGraph = {
  nodes: ['s', 'a', 'b', 'c', 'd', 't'],
  edges: [
    ['s', 'a', 3], ['s', 'c', 1], ['c', 'a', 1], ['a', 'b', 2], ['c', 'd', 6],
    ['a', 'd', -2], ['b', 't', 4], ['d', 't', 1], ['b', 'd', 1],
  ],
  source: 's',
};

/** A topological order: Kahn's algorithm, ties to the earlier vertex of `nodes`. */
export function topo(g: WeightedGraph): string[] {
  const indeg: Record<string, number> = {};
  for (const v of g.nodes) indeg[v] = 0;
  for (const [, v] of g.edges) indeg[v]++;
  const out: string[] = [];
  const ready = g.nodes.filter(v => indeg[v] === 0);
  while (ready.length) {
    ready.sort((a, b) => g.nodes.indexOf(a) - g.nodes.indexOf(b));
    const u = ready.shift()!;
    out.push(u);
    for (const [a, v] of g.edges) if (a === u && --indeg[v] === 0) ready.push(v);
  }
  return out;
}

export default defineAlgorithm<WeightedGraph, GraphEvent, Result>({
  example,

  *run(g) {
    const d: Record<string, number> = {}, parent: Record<string, string | null> = {};
    for (const v of g.nodes) (d[v] = Infinity), (parent[v] = null);
    d[g.source] = 0;
    yield {t: 'init', value: {...d}};
    const order = topo(g);
    for (const u of order) yield {t: 'order', u, at: 'back'};
    for (const u of order) {
      yield {t: 'pick', u, value: d[u]};
      for (const [a, v, w] of g.edges.filter(e => e[0] === u).sort((x, y) => g.nodes.indexOf(x[1]) - g.nodes.indexOf(y[1]))) {
        yield {t: 'consider', u, v: v, w, via: d[u] + w, old: d[v]};
        if (d[u] + w < d[v]) {
          const old = d[v];
          d[v] = d[u] + w;
          parent[v] = a;
          yield {t: 'improve', u, v, value: d[v], old};
        } else yield {t: 'keep', u, v, value: d[v]};
      }
      yield {t: 'settle', u};
    }
    yield {t: 'finish', value: {...d}, parent: {...parent}};
    return {dist: d};
  },

  // Bellman–Ford: n - 1 passes over all edges
  reference(g) {
    const d: Record<string, number> = {};
    for (const v of g.nodes) d[v] = Infinity;
    d[g.source] = 0;
    for (let k = 1; k < g.nodes.length; k++) for (const [u, v, w] of g.edges) if (d[u] + w < d[v]) d[v] = d[u] + w;
    return {dist: d};
  },

  agree: (got, want) => Object.keys(want.dist).every(v => got.dist[v] === want.dist[v]),

  // a random DAG: edges only go forward in the order of `nodes`, weights may be negative
  random(rand) {
    const n = 3 + Math.floor(rand() * 5);
    const nodes = Array.from({length: n}, (_, i) => 'v' + i);
    const edges: [string, string, number][] = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rand() < 0.4) edges.push([nodes[i], nodes[j], Math.floor(rand() * 12) - 3]);
    return {nodes, edges, source: nodes[0]};
  },

  input: {
    schema: {kind: 'graph', directed: true, weights: {min: -9, max: 99, int: true}, maxNodes: 8, source: true},
    check: g => {
      const seen = new Set<string>();
      return g.edges.flatMap(([u, v]) => (seen.has(u + '>' + v) ? [`the edge ${u} → ${v} is given twice`] : (seen.add(u + '>' + v), [])));
    },
    layout: ringLayout,
  },
});
