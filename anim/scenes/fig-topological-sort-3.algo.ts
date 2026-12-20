// note-source: 0a8f4e92
// Kahn's algorithm (notes/cs/graph-algorithms/topological-sort): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';
import {example} from './fig-topological-sort-1.algo.ts';
import {hasCycle} from '../src/lib/families/dfs-events.ts';

export {example};
type Result = {order: string[]; cycle: boolean};

export default defineAlgorithm<WeightedGraph, GraphEvent, Result>({
  example,

  *run(g) {
    const deg: Record<string, number> = {};
    for (const v of g.nodes) deg[v] = 0;
    for (const e of g.edges) deg[e[1]]++;
    yield {t: 'init', value: {...deg}};
    const Q = g.nodes.filter(v => deg[v] === 0);
    const queue = (): [string, number][] => Q.map(v => [v, 0]);
    yield {t: 'queue', entries: queue()};
    const order: string[] = [];
    while (Q.length) {
      const u = Q.shift()!;
      yield {t: 'pick', u, value: 0};
      yield {t: 'queue', entries: queue()};
      order.push(u);
      yield {t: 'order', u, at: 'back'};
      const out = g.edges.filter(e => e[0] === u).map(e => e[1]).sort((a, b) => g.nodes.indexOf(a) - g.nodes.indexOf(b));
      for (const v of out) {
        yield {t: 'consider', u, v, w: 1, via: deg[v] - 1, old: deg[v]};
        const old = deg[v]--;
        yield {t: 'improve', u, v, value: deg[v], old};
        if (deg[v] === 0) {
          Q.push(v);
          yield {t: 'queue', entries: queue()};
        }
      }
      yield {t: 'settle', u};
    }
    yield {t: 'finish', value: {...deg}, parent: {}};
    return {order, cycle: order.length < g.nodes.length};
  },

  reference: g => ({order: [], cycle: hasCycle(g)}),
  agree: (got, want, ) => got.cycle === want.cycle,

  random(rand) {
    const n = 3 + Math.floor(rand() * 5);
    const nodes = Array.from({length: n}, (_, i) => 'v' + i);
    const edges: [string, string, number][] = [];
    for (const u of nodes) for (const v of nodes) if (u !== v && rand() < 0.3) edges.push([u, v, 1]);
    return {nodes, edges, source: nodes[0]};
  },

  input: {
    schema: {kind: 'graph', directed: true, weights: {min: 1, max: 1, int: true}, maxNodes: 8, source: false},
    check: g => {
      const seen = new Set<string>();
      return g.edges.flatMap(([u, v]) => (seen.has(u + '>' + v) ? [`the edge ${u} → ${v} is given twice`] : (seen.add(u + '>' + v), [])));
    },
    layout: ringLayout,
  },
});
