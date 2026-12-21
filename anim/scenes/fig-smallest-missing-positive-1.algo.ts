// note-source: 957444ed
// Smallest missing positive (notes/cs/algorithm-patterns/smallest-missing-positive): the six numbers of the note's example.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: number[] = [2, 5, 1, -3, 4, 7];

export default defineAlgorithm<number[], ArrayEvent, number>({
  example,
  *run(input) {
    const A = [...input];
    const n = A.length;
    for (let i = 0; i < n; i++) {
      yield {t: 'pointer', name: 'i', i};
      while (true) {
        const v = A[i];
        if (v < 1) {
          yield {t: 'probe', i, key: 1, op: '<', result: true};
          break;
        }
        if (v > n) {
          yield {t: 'probe', i, key: n, op: '>', result: true};
          break;
        }
        if (A[v - 1] === v) {
          if (v - 1 === i) yield {t: 'final', i: [i]};
          else yield {t: 'compare', i, j: v - 1, op: '=', result: true};
          break;
        }
        yield {t: 'swap', i, j: v - 1};
        [A[i], A[v - 1]] = [A[v - 1], A[i]];
      }
    }
    for (let i = 0; i < n; i++) {
      const miss = A[i] !== i + 1;
      yield {t: 'pointer', name: 'i', i};
      yield {t: 'probe', i, key: i + 1, op: '≠', result: miss};
      if (miss) return i + 1;
    }
    return n + 1;
  },
  reference(A) {
    const s = new Set(A);
    let k = 1;
    while (s.has(k)) k++;
    return k;
  },
  random: rand => Array.from({length: 2 + Math.floor(rand() * 7)}, () => Math.floor(rand() * 11) - 3),
});
