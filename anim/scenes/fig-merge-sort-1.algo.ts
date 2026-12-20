// note-source: 01bc0261
// Merge sort (notes/cs/sorting/merge-sort): input and events. Ranges are half-open as in the note's algorithm.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

/** The array of exm-merge-eight-items: two equal 2s, so one merge ends in a tie (stability). */
export const example: number[] = [5, 2, 4, 7, 1, 3, 2, 6];

/** Events slots are 0-based; the scene shows them from 0, as the note's A[a..b-1] does. */
export default defineAlgorithm<number[], ArrayEvent, number[]>({
  example,

  *run(input) {
    const A = [...input];
    const n = A.length;
    function* sort(a: number, b: number): Generator<ArrayEvent, void, void> {
      if (b - a < 2) return; // a range of one item is sorted already: no frame, as the note's test `b - a >= 2` skips it
      yield {t: 'call', fn: 'msort', args: [a, b]};
      {
        const c = Math.ceil((a + b) / 2);
        yield {t: 'local', name: 'c', value: c};
        yield {t: 'split', lo: a, mid: c - 1, hi: b - 1};
        yield* sort(a, c);
        yield* sort(c, b);
        // L and R are the sorted halves; merge them back, ties from L
        const L = A.slice(a, c), R = A.slice(c, b);
        let i = 0, j = 0;
        yield {t: 'copy', lo: a, mid: c - 1, hi: b - 1};
        yield {t: 'var', name: 'i', value: 0};
        yield {t: 'var', name: 'j', value: 0};
        for (let k = a; k < b; k++) {
          const both = i < L.length && j < R.length;
          const left = j === R.length || (i < L.length && L[i] <= R[j]);
          if (both) yield {t: 'compare', i: a + i, j: c + j, op: '≤', result: left};
          yield {t: 'take', from: left ? a + i : c + j, to: k, side: left ? 'L' : 'R', tie: both && L[i] === R[j], rest: !both};
          if (left) A[k] = L[i++];
          else A[k] = R[j++];
          yield {t: 'var', name: left ? 'i' : 'j', value: left ? i : j};
        }
        yield {t: 'merged', lo: a, mid: c - 1, hi: b - 1, values: A.slice(a, b)};
      }
      yield {t: 'return'};
    }
    yield* sort(0, n);
    yield {t: 'done', values: [...A]};
    return A;
  },

  reference: input => [...input].sort((x, y) => x - y),

  random(rand) {
    const n = 2 + Math.floor(rand() * 7);
    return Array.from({length: n}, () => Math.floor(rand() * 9) + 1);
  },
});
