// note-source: 9b51ff9d
// Divide-and-conquer DP optimisation (notes/cs/dp-intervals-trees-subsets/divide-and-conquer-dp, exm-dc-opt-2): the second layer of splitting
// 1, 1, 2, 3, 1, 4, 4 into groups, cost (group sum)^2, by Solve(l, r, lo, hi) with the scan of the middle index only between its bounds.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {type DcEvent, plainScans} from '../src/lib/families/dcrange-events.ts';

export interface Input {
  x: number[];
  k: number; // the layer to compute, k >= 2
}

export const example: Input = {x: [1, 1, 2, 3, 1, 4, 4], k: 2};

type Result = Record<number, number>;

/** The layers f_1 .. f_k by the plain recurrence, for the starting layer and the reference. */
function plainLayers(x: number[], k: number) {
  const n = x.length, S = [0];
  for (const v of x) S.push(S[S.length - 1] + v);
  const c = (p: number, i: number) => (S[i] - S[p]) ** 2;
  let prev: number[] = Array.from({length: n + 1}, (_, i) => (i === 0 ? 0 : Infinity));
  const layers = [prev];
  for (let j = 1; j <= k; j++) {
    const cur: number[] = Array(n + 1).fill(Infinity);
    for (let i = j; i <= n; i++) for (let p = j - 1; p < i; p++) cur[i] = Math.min(cur[i], prev[p] + c(p, i));
    layers.push(cur);
    prev = cur;
  }
  return {S, c, layers};
}

export default defineAlgorithm<Input, DcEvent, Result>({
  example,
  *run({x, k}) {
    const n = x.length;
    const {c, layers} = plainLayers(x, k);
    const prev = layers[k - 1];
    const f: Result = {}, opt: Result = {};
    let scanned = 0, id = 0;
    yield {t: 'init', n, first: k, layer: k};
    function* solve(l: number, r: number, lo: number, hi: number, depth: number, parent?: string, side?: 'left' | 'right'): Generator<DcEvent, void, void> {
      if (l > r) return;
      const me = `s${id++}`;
      yield {t: 'call', id: me, parent, side, depth, l, r, lo, hi};
      const m = Math.floor((l + r) / 2), to = Math.min(m - 1, hi);
      const cands: {p: number; sum: number}[] = [];
      let best = lo, bv = Infinity;
      for (let p = lo; p <= to; p++) {
        const v = prev[p] + c(p, m);
        cands.push({p, sum: v});
        if (v < bv) (bv = v), (best = p);
      }
      scanned += cands.length;
      yield {t: 'scan', id: me, m, from: lo, to, cands, best};
      f[m] = bv, opt[m] = best;
      yield {t: 'fill', id: me, m, value: bv, opt: best};
      yield* solve(l, m - 1, lo, best, depth + 1, me, 'left');
      yield* solve(m + 1, r, best, hi, depth + 1, me, 'right');
    }
    yield* solve(k, n, k - 1, n - 1, 0);
    yield {t: 'done', f, opt, scanned, plain: plainScans(k, n)};
    return f;
  },
  reference({x, k}) {
    const n = x.length, {layers} = plainLayers(x, k);
    const out: Result = {};
    for (let i = k; i <= n; i++) out[i] = layers[k][i];
    return out;
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 7);
    return {x: Array.from({length: n}, () => 1 + Math.floor(rand() * 6)), k: 2 + Math.floor(rand() * Math.min(3, n - 1))};
  },
});
