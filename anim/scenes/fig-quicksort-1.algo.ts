// note-source: bfb48429
// Randomized quicksort (notes/cs/sorting/quicksort): the figure's array and a fixed run of random pivots, partitioned in place.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';
import {partition, slotOf} from '../src/lib/scenes/partition.ts';

export const example = {A: [6, 2, 9, 4, 7, 1, 8, 3, 5], pivots: [5, 3, 2, 7, 8]};

export default defineAlgorithm<typeof example, ArrayEvent, number[]>({
  example,
  *run({A: input, pivots}) {
    const A = [...input];
    let used = 0;
    function* sort(lo: number, hi: number): Generator<ArrayEvent, void, void> {
      yield {t: 'call', fn: 'qsort', args: [lo, hi]};
      if (hi - lo + 1 <= 1) {
        if (hi === lo) yield {t: 'mark', i: [lo], state: 'final'};
      } else {
        yield {t: 'range', lo, hi};
        const p = partition2(A, lo, hi, pivots[used++]);
        const at = yield* p;
        yield* sort(lo, at - 1);
        yield* sort(at + 1, hi);
      }
      yield {t: 'return'};
    }
    function partition2(B: number[], lo: number, hi: number, v: number | undefined) {
      return partition(B, lo, hi, slotOf(B, lo, hi, v));
    }
    yield* sort(0, A.length - 1);
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'done', values: [...A]};
    return A;
  },
  reference: ({A}) => [...A].sort((x, y) => x - y),
  random(rand) {
    const n = 2 + Math.floor(rand() * 8);
    const A = Array.from({length: n}, (_, i) => i + 1).sort(() => rand() - 0.5);
    return {A, pivots: Array.from({length: n}, () => 1 + Math.floor(rand() * n))};
  },
});
