// note-source: 0d91c721
// Kruskal's algorithm (notes/cs/graph-algorithms/kruskal): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {ringLayout} from '../src/lib/input.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';
import {example, default as prim} from './fig-prim-2.algo.ts';

type Result = {weight: number; tree: [string, string][]};

export {example};

/** The edges in the order Kruskal reads them: by weight, ties in the order of the list. */
export const sorted = (g: WeightedGraph) => g.edges.map((e, i) => [e, i] as const).sort((a, b) => a[0][2] - b[0][2] || a[1] - b[1]).map(x => x[0]);

export default defineAlgorithm<WeightedGraph, GraphEvent, Result>({
  example,

  *run(g) {
    const set: Record<string, string> = {};
    for (const v of g.nodes) set[v] = v;
    const find = (v: string): string => (set[v] === v ? v : (set[v] = find(set[v])));
    const comps = () => {
      const by: Record<string, string[]> = {};
      for (const v of g.nodes) (by[find(v)] ??= []).push(v);
      return Object.values(by).filter(c => c.length > 1);
    };
    const tree: [string, string][] = [];
    let weight = 0;
    for (const [u, v, w] of sorted(g)) {
      if (find(u) !== find(v)) {
        set[find(u)] = find(v);
        tree.push([u, v]);
        weight += w;
        yield {t: 'accept', u, v, comps: comps()};
      } else yield {t: 'reject', u, v, comps: comps()};
    }
    yield {t: 'finish', value: {}, parent: {}, tree};
    return {weight, tree};
  },

  // the weight of a minimum spanning forest, by Prim's algorithm from every component
  reference(g) {
    const seen = new Set<string>();
    let weight = 0;
    for (const s of g.nodes) {
      if (seen.has(s)) continue;
      seen.add(s);
      for (;;) {
        let best: number | null = null;
        let pick = '';
        for (const [u, v, w] of g.edges)
          if (seen.has(u) !== seen.has(v) && (best === null || w < best)) (best = w), (pick = seen.has(u) ? v : u);
        if (best === null) break;
        seen.add(pick);
        weight += best;
      }
    }
    return {weight, tree: []};
  },

  agree: (got, want) => got.weight === want.weight,
  random: prim.random,
  input: prim.input as never,
});
