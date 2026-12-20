// note-source: 50e9478e
// Maximum subarray by divide and conquer (notes/cs/algorithms/maximum-subarray): the 8 differences of the first 9 prices of
// exm-maximum-subarray-prices (100, 113, 110, 85, 105, 102, 86, 63, 81) as the input array.
import {defineAlgorithm, fmt} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: number[] = [13, -3, -25, 20, -3, -16, -23, 18];

type Best = [number, number, number]; // i, j, sum

export default defineAlgorithm<number[], ArrayEvent, Best>({
  example,
  *run(A) {
    function* ms(lo: number, hi: number): Generator<ArrayEvent, Best, void> {
      yield {t: 'call', fn: 'maxsub', args: [lo, hi]};
      if (lo === hi) {
        yield {t: 'return', value: fmt(A[lo])};
        return [lo, lo, A[lo]];
      }
      yield {t: 'range', lo, hi, tag: 'call'};
      const mid = (lo + hi) >> 1;
      yield {t: 'var', name: 'mid', value: mid};
      const L = yield* ms(lo, mid);
      const R = yield* ms(mid + 1, hi);
      yield {t: 'range', lo, hi, tag: 'back'};
      let sum = 0, bl = -Infinity, bi = mid;
      yield {t: 'var', name: 'best', value: '−∞'};
      for (let i = mid; i >= lo; i--) {
        sum += A[i];
        yield {t: 'var', name: 'sum', value: fmt(sum)};
        yield {t: 'range', lo: i, hi: mid, tag: 'left'};
        if (sum > bl) {
          bl = sum;
          bi = i;
          yield {t: 'var', name: 'best', value: fmt(bl)};
        }
      }
      sum = 0;
      let br = -Infinity, bj = mid + 1;
      yield {t: 'var', name: 'best', value: '−∞'};
      for (let j = mid + 1; j <= hi; j++) {
        sum += A[j];
        yield {t: 'var', name: 'sum', value: fmt(sum)};
        yield {t: 'range', lo: mid + 1, hi: j, tag: 'right'};
        if (sum > br) {
          br = sum;
          bj = j;
          yield {t: 'var', name: 'best', value: fmt(br)};
        }
      }
      const X: Best = [bi, bj, bl + br];
      yield {t: 'range', lo: bi, hi: bj, tag: 'cross'};
      const w = [L, R, X].reduce((p, q) => (q[2] > p[2] ? q : p));
      yield {t: 'range', lo: w[0], hi: w[1], tag: 'best'};
      yield {t: 'return', value: fmt(w[2])};
      return w;
    }
    const r = yield* ms(0, A.length - 1);
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'final', i: Array.from({length: r[1] - r[0] + 1}, (_, k) => r[0] + k)};
    return r;
  },
  reference(A) {
    let best = -Infinity;
    for (let i = 0; i < A.length; i++) for (let j = i, s = 0; j < A.length; j++) best = Math.max(best, (s += A[j]));
    return [0, 0, best] as Best;
  },
  agree: (got, want) => got[2] === want[2],
  random(rand) {
    return Array.from({length: 2 + Math.floor(rand() * 7)}, () => Math.floor(rand() * 41) - 20);
  },
});
