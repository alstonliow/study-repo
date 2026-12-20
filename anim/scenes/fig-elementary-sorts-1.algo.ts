// note-source: 6a8875f5
// Selection sort (notes/cs/sorting/elementary-sorts): input and events. The note's figure: 7, 3, 5, 1, 4.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: number[] = [7, 3, 5, 1, 4];

export default defineAlgorithm<number[], ArrayEvent, number[]>({
  example,
  *run(input) {
    const A = [...input];
    for (let i = A.length - 1; i >= 1; i--) {
      yield {t: 'range', lo: 0, hi: i};
      let j = 0;
      yield {t: 'pointer', name: 'j', i: j};
      for (let k = 1; k <= i; k++) {
        yield {t: 'pointer', name: 'k', i: k};
        const bigger = A[j] < A[k];
        yield {t: 'compare', i: j, j: k, op: '<', result: bigger};
        if (bigger) {
          j = k;
          yield {t: 'pointer', name: 'j', i: j};
        }
      }
      if (j !== i) {
        yield {t: 'swap', i: j, j: i};
        [A[j], A[i]] = [A[i], A[j]];
      }
      yield {t: 'pointer', name: 'k', i: null};
      yield {t: 'pointer', name: 'j', i: null};
      yield {t: 'final', i: [i]};
    }
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'done', values: [...A]};
    return A;
  },
  reference: input => [...input].sort((x, y) => x - y),
  random(rand) {
    return Array.from({length: 2 + Math.floor(rand() * 7)}, () => Math.floor(rand() * 20));
  },
});
