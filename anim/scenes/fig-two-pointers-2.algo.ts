// note-source: 9f1fb357
// Pair with a given sum (notes/cs/algorithm-patterns/two-pointers): the sorted array of the note's figure, target 10.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example = {A: [1, 3, 4, 6, 8, 11], t: 10};

export default defineAlgorithm<typeof example, ArrayEvent, number | null>({
  example,
  *run({A, t}) {
    let l = 0, r = A.length - 1;
    yield {t: 'pointer', name: 'ℓ', i: l};
    yield {t: 'pointer', name: 'r', i: r};
    while (l < r) {
      yield {t: 'range', lo: l, hi: r};
      const sum = A[l] + A[r];
      yield {t: 'var', name: 'sum', value: sum};
      // op tells the scene which branch of the comparison with t runs
      yield {t: 'compare', i: l, j: r, op: sum === t ? '=' : sum < t ? '<' : '>', result: true};
      if (sum === t) {
        yield {t: 'final', i: [l, r]};
        yield {t: 'done', values: A};
        return A[l] + A[r]; // the pair found has this sum (the pair itself may not be unique)
      }
      if (sum < t) l++;
      else r--;
      yield {t: 'pointer', name: sum < t ? 'ℓ' : 'r', i: sum < t ? l : r};
    }
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'done', values: A};
    return null;
  },
  reference({A, t}) {
    for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) if (A[i] + A[j] === t) return t;
    return null;
  },
  random(rand) {
    const A = Array.from({length: 3 + Math.floor(rand() * 7)}, () => Math.floor(rand() * 20)).sort((x, y) => x - y);
    return {A, t: Math.floor(rand() * 38)};
  },
});
