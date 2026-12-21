// note-source: 36cfaad6
// Rotation by three reversals (notes/cs/algorithm-patterns/array-techniques): 1..7 rotated right by 3.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example = {A: [1, 2, 3, 4, 5, 6, 7], k: 3};

export default defineAlgorithm<typeof example, ArrayEvent, number[]>({
  example,
  *run({A: input, k: shift}) {
    const A = [...input];
    const n = A.length;
    const k = shift % n;
    function* reverse(lo: number, hi: number, tag: string): Generator<ArrayEvent> {
      if (lo >= hi) return;
      yield {t: 'range', lo, hi, tag};
      for (let a = lo, b = hi; a < b; a++, b--) {
        yield {t: 'swap', i: a, j: b};
        [A[a], A[b]] = [A[b], A[a]];
      }
    }
    yield* reverse(0, n - 1, 'all');
    yield* reverse(0, k - 1, 'head');
    yield* reverse(k, n - 1, 'tail');
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'done', values: [...A]};
    return A;
  },
  reference({A, k}) {
    const s = k % A.length;
    return [...A.slice(A.length - s), ...A.slice(0, A.length - s)];
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 8);
    return {A: Array.from({length: n}, (_, i) => i + 1), k: Math.floor(rand() * 12)};
  },
});
