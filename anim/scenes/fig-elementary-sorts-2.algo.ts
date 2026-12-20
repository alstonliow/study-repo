// note-source: cdc5e532
// Insertion sort (notes/cs/sorting/elementary-sorts): input and events. The array of the note's example: 5, 2, 4, 6, 1, 3.
// The note's inner loop swaps a neighbour at a time; the animation holds the key aside and slides the larger items right,
// which is the same run: every swap of the key with its neighbour is one slide, and the key lands where the swaps end.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: number[] = [5, 2, 4, 6, 1, 3];

export default defineAlgorithm<number[], ArrayEvent, number[]>({
  example,
  *run(input) {
    const A = [...input];
    for (let i = 1; i < A.length; i++) {
      yield {t: 'range', lo: 0, hi: i};
      yield {t: 'pointer', name: 'i', i};
      const key = A[i];
      yield {t: 'lift', i};
      let j = i;
      yield {t: 'pointer', name: 'j', i: j};
      while (j > 0) {
        const larger = A[j - 1] > key;
        yield {t: 'probe', i: j - 1, key, op: '>', result: larger};
        if (!larger) break;
        yield {t: 'shift', from: j - 1, to: j};
        A[j] = A[j - 1];
        j--;
        yield {t: 'pointer', name: 'j', i: j};
      }
      A[j] = key;
      yield {t: 'drop', i: j};
    }
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'pointer', name: 'i', i: null};
    yield {t: 'pointer', name: 'j', i: null};
    yield {t: 'done', values: [...A]};
    return A;
  },
  reference: input => [...input].sort((x, y) => x - y),
  random(rand) {
    return Array.from({length: 2 + Math.floor(rand() * 7)}, () => Math.floor(rand() * 20));
  },
});
