// note-source: 1c416cbf
// Breadth-first search with a queue (notes/cs/graph-algorithms/breadth-first-search): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';

type Result = {dist: Record<string, number>; order: string[]};

/** The graph of fig-breadth-first-search-1; undirected, each edge listed once, every weight 1. */
export const example: WeightedGraph = {
  nodes: ['s', 'a', 'b', 'c', 'd', 'e', 'f'],
  edges: [
    ['s', 'a', 1], ['s', 'b', 1], ['a', 'b', 1], ['a', 'c', 1], ['b', 'c', 1],
    ['b', 'd', 1], ['c', 'e', 1], ['d', 'e', 1], ['d', 'f', 1], ['e', 'f', 1],
  ],
  source: 's',
};

/** Neighbours in alphabetical order, as in the note's figure. */
export const adjacent = (g: WeightedGraph, u: string) =>
  g.edges.flatMap(([a, b]) => (a === u ? [b] : b === u ? [a] : [])).sort();

export default defineAlgorithm<WeightedGraph, GraphEvent, Result>({
  example,

  *run(g) {
    const d: Record<string, number> = {}, parent: Record<string, string | null> = {};
    for (const v of g.nodes) (d[v] = Infinity), (parent[v] = null);
    d[g.source] = 0;
    yield {t: 'init', value: {...d}};
    const Q = [g.source];
    const queue = (): [string, number][] => Q.map(v => [v, d[v]]);
    yield {t: 'queue', entries: queue()};
    const order: string[] = [];
    while (Q.length) {
      const u = Q.shift()!;
      order.push(u);
      yield {t: 'pick', u, value: d[u]};
      yield {t: 'queue', entries: queue()};
      for (const v of adjacent(g, u)) {
        yield {t: 'consider', u, v, w: 1, via: d[u] + 1, old: d[v]};
        if (d[v] === Infinity) {
          d[v] = d[u] + 1;
          parent[v] = u;
          Q.push(v);
          yield {t: 'improve', u, v, value: d[v], old: Infinity};
          yield {t: 'queue', entries: queue()};
        } else yield {t: 'keep', u, v, value: d[v]};
      }
      yield {t: 'settle', u};
    }
    yield {t: 'finish', value: {...d}, parent: {...parent}};
    return {dist: d, order};
  },

  // the distances by relaxing every edge n - 1 times
  reference(g) {
    const d: Record<string, number> = {};
    for (const v of g.nodes) d[v] = Infinity;
    d[g.source] = 0;
    for (let k = 1; k < g.nodes.length; k++)
      for (const [u, v] of g.edges) {
        if (d[u] + 1 < d[v]) d[v] = d[u] + 1;
        if (d[v] + 1 < d[u]) d[u] = d[v] + 1;
      }
    return {dist: d, order: [...g.nodes]};
  },

  // the same distances; each reached vertex leaves the queue once, in layer order
  agree(got, want) {
    const reached = Object.keys(want.dist).filter(v => want.dist[v] !== Infinity);
    return Object.keys(want.dist).every(v => got.dist[v] === want.dist[v])
      && got.order.length === reached.length && new Set(got.order).size === reached.length
      && got.order.every((v, i) => i === 0 || got.dist[got.order[i - 1]] <= got.dist[v]);
  },

  random(rand) {
    const n = 3 + Math.floor(rand() * 6);
    const nodes = Array.from({length: n}, (_, i) => 'v' + i);
    const edges: [string, string, number][] = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rand() < 0.3) edges.push([nodes[i], nodes[j], 1]);
    return {nodes, edges, source: nodes[0]};
  },

  input: {
    schema: {kind: 'graph', directed: false, weights: {min: 1, max: 1, int: true}, maxNodes: 9, source: true},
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
