// note-source: c7390344
// Subsets with sum at most t, by halves (notes/cs/algorithm-patterns/meet-in-the-middle): the items 1, 2, 3, 4 and t = 5.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example = {x: [1, 2, 3, 4], t: 5};

/** The sorted subset sums of each half: the scene shows A in its row and B in the second row. */
export function halves(x: number[]) {
  const sums = (xs: number[]) => xs.reduce((acc, v) => [...acc, ...acc.map(s => s + v)], [0]).sort((p, q) => p - q);
  const h = Math.floor(x.length / 2);
  return {A: sums(x.slice(0, h)), B: sums(x.slice(h))};
}

export default defineAlgorithm<typeof example, ArrayEvent, number>({
  example,
  *run({x, t}) {
    const {A, B} = halves(x);
    yield {t: 'copy', lo: 0, mid: 0, hi: A.length - 1};
    let q = B.length, count = 0, prev = -1;
    yield {t: 'var', name: 'count', value: 0};
    yield {t: 'pointer', name: 'q', i: q - 1, on: 'out'};
    for (let k = 0; k < A.length; k++) {
      if (prev >= 0) yield {t: 'mark', i: [prev], state: 'dim'};
      prev = k;
      yield {t: 'outmark', i: B.map((_, p) => p), state: 'idle'};
      if (q < B.length) yield {t: 'outmark', i: Array.from({length: B.length - q}, (_, p) => q + p), state: 'reject'}; // dropped for good: the bound only falls
      yield {t: 'pick', i: k, name: 'a'};
      yield {t: 'var', name: 'limit', value: t - A[k]};
      while (q > 0 && B[q - 1] > t - A[k]) {
        yield {t: 'outmark', i: [q - 1], state: 'reject'};
        q--;
        yield {t: 'pointer', name: 'q', i: q > 0 ? q - 1 : null, on: 'out'};
      }
      if (q > 0) yield {t: 'outmark', i: Array.from({length: q}, (_, p) => p), state: 'update'};
      count += q;
      yield {t: 'var', name: 'count', value: count};
      yield {t: 'copy', lo: k, mid: q, hi: k};
    }
    yield {t: 'final', i: A.map((_, k) => k)};
    return count;
  },
  reference({x, t}) {
    let n = 0;
    for (let m = 0; m < 1 << x.length; m++) {
      let s = 0;
      for (let i = 0; i < x.length; i++) if (m >> i & 1) s += x[i];
      if (s <= t) n++;
    }
    return n;
  },
  random: rand => ({x: Array.from({length: 2 + Math.floor(rand() * 6)}, () => Math.floor(rand() * 6)), t: Math.floor(rand() * 12)}),
});
