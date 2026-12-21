// note-source: 06c61649
// Boyer–Moore majority vote (notes/cs/algorithm-patterns/boyer-moore-majority): the seven numbers of the note's example.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: number[] = [4, 1, 1, 4, 1, 2, 1];

export default defineAlgorithm<number[], ArrayEvent, number>({
  example,
  *run(A) {
    let x = A[0], c = 0;
    yield {t: 'var', name: 'x', value: '–'};
    yield {t: 'var', name: 'c', value: 0};
    for (let i = 0; i < A.length; i++) {
      if (c === 0) {
        x = A[i];
        yield {t: 'pick', i, name: 'x'};
        yield {t: 'var', name: 'x', value: x};
      }
      const same = A[i] === x;
      yield {t: 'probe', i, key: x, op: '=', result: same};
      c += same ? 1 : -1;
      yield {t: 'var', name: 'c', value: c};
    }
    yield {t: 'final', i: A.flatMap((v, i) => (v === x ? [i] : []))};
    return x;
  },
  reference(A) {
    const count = new Map<number, number>();
    for (const v of A) count.set(v, (count.get(v) ?? 0) + 1);
    return [...count.entries()].sort((p, q) => q[1] - p[1])[0][0];
  },
  random(rand) {
    // a majority value is guaranteed: more than half of the entries
    const n = 3 + Math.floor(rand() * 7), m = Math.floor(rand() * 4);
    const A = Array.from({length: n}, (_, i) => (i < Math.floor(n / 2) + 1 ? m : (m + 1 + Math.floor(rand() * 3)) % 5));
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [A[i], A[j]] = [A[j], A[i]];
    }
    return A;
  },
});
