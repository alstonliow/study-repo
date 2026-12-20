// note-source: 4dfe2de6
// Shortest paths by repeated squaring on the five-vertex digraph of exm-squaring-five-vertices
// (notes/cs/graph-algorithms/shortest-paths-by-squaring): D ← D ⊗ D until m ≥ n − 1. A few entries of each squaring are shown in
// full (the sums along their row and column, and the minimum); the other changed entries follow at once.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {type APEvent, type Digraph, FIVE, type Mat, join, referenceAllPairs, randomDigraph, sameMat, walksOf, weights} from '../src/lib/scenes/allpairs-events.ts';

export interface Input extends Digraph {
  /** The entries shown in full in each squaring (1-based [u, v]); distinct rows and columns, so a sample never reads another's result. */
  samples?: [number, number][][];
}
export const example: Input = {...FIVE, samples: [[[1, 4], [3, 5], [2, 3]], [[1, 3], [3, 5]]]};

export default defineAlgorithm<Input, APEvent, Mat>({
  example,
  *run(g) {
    const n = g.n;
    let d = weights(g), walk = walksOf(d);
    yield {t: 'init', d: d.map(r => [...r])};
    let m = 1, i = 0, shown = 0;
    while (m < n - 1) {
      i++;
      yield {t: 'square', i, m};
      const nd = d.map(r => [...r]), nw = walk.map(r => r.map(w => [...w]));
      const sums = (u: number, v: number) => d[u].map((x, k) => x + d[k][v]);
      for (let u = 0; u < n; u++)
        for (let v = 0; v < n; v++) {
          const s = sums(u, v), best = s.indexOf(Math.min(...s));
          nd[u][v] = s[best];
          if (nd[u][v] < d[u][v]) nw[u][v] = join(walk[u][best], walk[best][v]); // best is neither u nor v: the sum is a strict gain
        }
      // the samples: the given ones, or the first changed entries with distinct rows and columns
      let picked = g.samples?.[i - 1];
      if (!picked) {
        const found: [number, number][] = [];
        for (let u = 0; u < n; u++)
          for (let v = 0; v < n; v++)
            if (nd[u][v] < d[u][v] && found.length < 2 && found.every(([a, b]) => a !== u + 1 && b !== v + 1)) found.push([u + 1, v + 1]);
        picked = found;
      }
      const done = new Set(picked.map(([u, v]) => `${u},${v}`));
      for (const [u, v] of picked) {
        const s = sums(u - 1, v - 1), best = s.indexOf(Math.min(...s));
        yield {t: 'sample', u, v, sums: s, best: best + 1, value: nd[u - 1][v - 1], old: d[u - 1][v - 1], walk: nw[u - 1][v - 1], fast: shown++ > 0};
      }
      const entries: {u: number; v: number; old: number; value: number}[] = [];
      for (let u = 0; u < n; u++)
        for (let v = 0; v < n; v++) if (nd[u][v] !== d[u][v] && !done.has(`${u + 1},${v + 1}`)) entries.push({u: u + 1, v: v + 1, old: d[u][v], value: nd[u][v]});
      if (entries.length) yield {t: 'rest', entries};
      d = nd;
      walk = nw;
      m *= 2;
      yield {t: 'again', m, n};
    }
    yield {t: 'finish', d: d.map(r => [...r])};
    return d;
  },
  reference: referenceAllPairs,
  agree: sameMat,
  random: randomDigraph,
});
