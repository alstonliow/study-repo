// note-source: 811eb587
// Strongly connected components, two passes (notes/cs/graph-algorithms/strongly-connected-components): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import {dfsRun, randomDigraph} from '../src/lib/families/dfs-events.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';

type Result = {components: string[][]};

/** G of the note's figure (fig-strongly-connected-components-1): SCCs abc, de, fg, h. */
export const example: WeightedGraph = {
  nodes: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'],
  edges: [
    ['a', 'b', 1], ['b', 'c', 1], ['c', 'a', 1], ['b', 'd', 1], ['d', 'e', 1], ['e', 'd', 1],
    ['c', 'f', 1], ['f', 'g', 1], ['g', 'f', 1], ['e', 'g', 1], ['e', 'h', 1], ['g', 'h', 1],
  ],
  source: 'a',
};

export const transposed = (g: WeightedGraph): WeightedGraph => ({...g, edges: g.edges.map(([u, v, w]) => [v, u, w] as [string, string, number])});

export default defineAlgorithm<WeightedGraph, GraphEvent, Result>({
  example,

  *run(g) {
    // pass 1: Full-DFS on G; the finishing order fills the stack (the `order` events)
    const first = dfsRun(g, {order: true});
    const f: Record<string, number> = {};
    for (let step = first.next(); ; step = first.next()) {
      if (step.done) {
        Object.assign(f, (step.value as {f: Record<string, number>}).f);
        break;
      }
      const e = step.value as GraphEvent;
      if (e.t !== 'finish') yield e;
    }
    const stack = [...g.nodes].sort((a, b) => f[b] - f[a]); // top first
    yield {t: 'transpose'};
    // pass 2: pop the stack, DFS in the transpose from each unvisited vertex
    const gt = transposed(g);
    const seen = new Set<string>();
    const components: string[][] = [];
    const adj = (u: string) => gt.edges.filter(e => e[0] === u).map(e => e[1]).sort((a, b) => g.nodes.indexOf(a) - g.nodes.indexOf(b));
    function* visit(u: string, comp: string[]): Generator<GraphEvent, void, void> {
      for (const v of adj(u)) {
        if (seen.has(v)) continue;
        seen.add(v);
        comp.push(v);
        yield {t: 'discover', u: v, from: u};
        yield* visit(v, comp);
      }
    }
    for (const s of stack) {
      if (seen.has(s)) continue;
      seen.add(s);
      const comp = [s];
      yield {t: 'discover', u: s};
      yield* visit(s, comp);
      components.push(comp);
      yield {t: 'component', nodes: [...comp], index: components.length};
    }
    return {components};
  },

  // mutual reachability, by Floyd–Warshall's closure
  reference(g) {
    const r: Record<string, Record<string, boolean>> = {};
    for (const u of g.nodes) {
      r[u] = {};
      for (const v of g.nodes) r[u][v] = u === v;
    }
    for (const [u, v] of g.edges) r[u][v] = true;
    for (const k of g.nodes) for (const i of g.nodes) for (const j of g.nodes) if (r[i][k] && r[k][j]) r[i][j] = true;
    const done = new Set<string>();
    const components: string[][] = [];
    for (const u of g.nodes) {
      if (done.has(u)) continue;
      const c = g.nodes.filter(v => r[u][v] && r[v][u]);
      c.forEach(v => done.add(v));
      components.push(c);
    }
    return {components};
  },

  agree: (got, want) => {
    const norm = (c: string[][]) => c.map(x => [...x].sort().join(',')).sort().join('|');
    return norm(got.components) === norm(want.components);
  },
  random: rand => randomDigraph(rand, 0.25),

  input: {
    schema: {kind: 'graph', directed: true, weights: {min: 1, max: 1, int: true}, maxNodes: 9, source: false, loops: true},
    check: g => {
      const seen = new Set<string>();
      return g.edges.flatMap(([u, v]) => (seen.has(u + '>' + v) ? [`the edge ${u} → ${v} is given twice`] : (seen.add(u + '>' + v), [])));
    },
    layout: ringLayout,
  },
});
