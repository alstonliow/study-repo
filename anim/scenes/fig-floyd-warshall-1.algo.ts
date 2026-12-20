// note-source: 62e3a9a5
// Floyd–Warshall on the five-vertex digraph of exm-floyd-warshall-five-vertices (notes/cs/algorithm-design/floyd-warshall):
// for k = 1..n the entries that improve through vertex k, each with the detour u → k → v that improves it.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {type APEvent, type Digraph, FIVE, type Mat, join, referenceAllPairs, randomDigraph, sameMat, walksOf, weights} from '../src/lib/scenes/allpairs-events.ts';

export type Input = Digraph;
export const example: Input = FIVE;

export default defineAlgorithm<Input, APEvent, Mat>({
  example,
  *run(g) {
    const n = g.n;
    const d = weights(g), walk = walksOf(d);
    yield {t: 'init', d: d.map(r => [...r])};
    let first = true, shownKeep = false;
    for (let k = 1; k <= n; k++) {
      // row k and column k do not change in round k, so the changes can be listed before they are made
      const changes: [number, number][] = [];
      let keep: [number, number] | undefined;
      for (let u = 1; u <= n; u++)
        for (let v = 1; v <= n; v++) {
          const via = d[u - 1][k - 1] + d[k - 1][v - 1];
          if (via < d[u - 1][v - 1]) changes.push([u, v]);
          else if (!keep && !shownKeep && u !== k && v !== k && u !== v && via < Infinity) keep = [u, v];
        }
      yield {t: 'round', k, changes: changes.length};
      if (keep) {
        shownKeep = true;
        const [u, v] = keep;
        yield {t: 'keep', k, u, v, a: d[u - 1][k - 1], b: d[k - 1][v - 1], value: d[u - 1][v - 1]};
      }
      for (const [u, v] of changes) {
        const a = d[u - 1][k - 1], b = d[k - 1][v - 1], old = d[u - 1][v - 1];
        d[u - 1][v - 1] = a + b;
        walk[u - 1][v - 1] = join(walk[u - 1][k - 1], walk[k - 1][v - 1]);
        yield {t: 'update', k, u, v, a, b, value: a + b, old, walk: walk[u - 1][v - 1], fast: !first};
        first = false;
      }
    }
    yield {t: 'finish', d: d.map(r => [...r])};
    // one shortest path with the most edges, read off the walks
    let best: [number, number] = [1, 1];
    for (let u = 1; u <= n; u++)
      for (let v = 1; v <= n; v++) if (walk[u - 1][v - 1].length >= walk[best[0] - 1][best[1] - 1].length) best = [u, v];
    yield {t: 'path', u: best[0], v: best[1], nodes: walk[best[0] - 1][best[1] - 1], weight: d[best[0] - 1][best[1] - 1]};
    return d;
  },
  reference: referenceAllPairs,
  agree: sameMat,
  random: randomDigraph,
});
