// note-source: a5efc81e
// Hierholzer's algorithm (notes/cs/graph-algorithms/eulerian-circuits): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';

type Result = {circuit: string[]};

/** The graph of the note's example (two triangles sharing vertex 3): edges 12, 23, 31, 34, 45, 53; the tour starts at 1. */
export const example: WeightedGraph = {
  nodes: ['1', '2', '3', '4', '5'],
  edges: [['1', '2', 1], ['2', '3', 1], ['3', '1', 1], ['3', '4', 1], ['4', '5', 1], ['5', '3', 1]],
  source: '1',
};

export default defineAlgorithm<WeightedGraph, GraphEvent, Result>({
  example,

  *run(g) {
    const used = g.edges.map(() => false);
    // the first unused edge at v, in the order the edges are listed
    const next = (v: string) => g.edges.findIndex((e, i) => !used[i] && (e[0] === v || e[1] === v));
    const S = [g.source], C: string[] = [];
    while (S.length) {
      const v = S[S.length - 1];
      const i = next(v);
      if (i >= 0) {
        used[i] = true;
        const u = g.edges[i][0] === v ? g.edges[i][1] : g.edges[i][0];
        S.push(u);
        yield {t: 'walk', u: v, v: u};
      } else {
        S.pop();
        C.push(v);
        yield {t: 'emit', u: v, copies: S.filter(x => x === v).length};
      }
    }
    yield {t: 'finish', value: {}, parent: {}, tree: g.edges.map(([a, b]) => [a, b] as [string, string])};
    return {circuit: C.reverse()};
  },

  // the edges, as sorted keys: a correct tour takes exactly these, each once, and starts and ends at its first vertex
  reference(g) {
    return {circuit: g.edges.map(e => [e[0], e[1]].sort().join('-')).sort()};
  },

  agree: (got, want) => {
    const c = got.circuit;
    if (c.length !== want.circuit.length + 1 || c[0] !== c[c.length - 1]) return false;
    const taken = c.slice(1).map((v, i) => [c[i], v].sort().join('-')).sort();
    return taken.every((k, i) => k === want.circuit[i]);
  },

  // a connected graph of even degrees: closed walks through vertex v0, glued at v0
  random(rand) {
    const n = 3 + Math.floor(rand() * 4);
    const nodes = Array.from({length: n}, (_, i) => 'v' + i);
    const edges: [string, string, number][] = [];
    const seen = new Set<string>();
    const add = (a: string, b: string) => {
      const k = [a, b].sort().join('-');
      if (a !== b && !seen.has(k)) (seen.add(k), edges.push([a, b, 1]));
    };
    for (let c = 0; c < 2; c++) {
      const pick = nodes.filter((v, i) => i === 0 || rand() < 0.6);
      const ring = pick.map((v, i) => [v, pick[(i + 1) % pick.length]]);
      if (pick.length < 3 || ring.some(([a, b]) => seen.has([a, b].sort().join('-')))) continue;
      ring.forEach(([a, b]) => add(a, b));
    }
    return {nodes, edges, source: nodes[0]};
  },

  input: {
    schema: {kind: 'graph', directed: false, weights: {min: 1, max: 1, int: true}, maxNodes: 7, source: true},
    check: g => {
      const deg: Record<string, number> = {};
      for (const [u, v] of g.edges) (deg[u] = (deg[u] ?? 0) + 1), (deg[v] = (deg[v] ?? 0) + 1);
      return Object.entries(deg).filter(([, d]) => d % 2).map(([v]) => `${v} has odd degree`);
    },
    layout: ringLayout,
  },
});
