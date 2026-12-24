// note-source: a18a7224
// Randomized selection (notes/cs/selection/randomized-selection): exm-rselect-sixth, S = 2 8 7 1 3 5 6 4, i = 6, pivots 4, 8, 6.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';
import {partition, slotOf} from '../src/lib/scenes/partition.ts';

export const example = {A: [2, 8, 7, 1, 3, 5, 6, 4], i: 6, pivots: [4, 8, 6]};

export default defineAlgorithm<typeof example, ArrayEvent, number>({
  example,
  *run({A: input, i: rank, pivots}) {
    const A = [...input];
    let used = 0;
    function* sel(lo: number, hi: number, i: number): Generator<ArrayEvent, number, void> {
      yield {t: 'call', fn: 'rselect', args: [lo, hi, i]};
      yield {t: 'var', name: 'i', value: i};
      yield {t: 'range', lo, hi};
      const at = yield* partition(A, lo, hi, slotOf(A, lo, hi, pivots[used++]));
      const k = at - lo + 1;
      yield {t: 'var', name: 'k', value: k};
      let r: number;
      if (i === k) {
        yield {t: 'final', i: [at]};
        r = A[at];
      } else if (i < k) r = yield* sel(lo, at - 1, i);
      else r = yield* sel(at + 1, hi, i - k);
      yield {t: 'return', value: r};
      return r;
    }
    const r = yield* sel(0, A.length - 1, rank);
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'done', values: [...A]};
    return r;
  },
  reference: ({A, i}) => [...A].sort((x, y) => x - y)[i - 1],
  agree: (got, want) => got === want,
  random(rand) {
    const n = 2 + Math.floor(rand() * 8);
    const A = Array.from({length: n}, (_, i) => i + 1).sort(() => rand() - 0.5);
    return {A, i: 1 + Math.floor(rand() * n), pivots: Array.from({length: n}, () => 1 + Math.floor(rand() * n))};
  },
});
