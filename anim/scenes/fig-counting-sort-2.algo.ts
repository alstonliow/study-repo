// note-source: e9590718
// Counting sort with prefix sums (notes/cs/sorting/counting-sort): exm-counting-sort-prefix-sums, keys 2 5 3 0 2 3 0 3 in {0..5}.
import {defineAlgorithm} from '../src/lib/algo.ts';

export const example = {A: [2, 5, 3, 0, 2, 3, 0, 3], u: 6};

/** Events of this scene: the counts, the prefix sums, the placements. */
export type CountEvent =
  | {t: 'count'; i: number; key: number; value: number} // C[key] ← value after reading A[i]
  | {t: 'start'; k: number; value: number; sum: number} // C[k] ← value (the first output slot of key k); s is now `sum`
  | {t: 'place'; i: number; key: number; slot: number; next: number} // B[slot] ← A[i]; C[key] ← next
  | {t: 'done'; values: number[]};

export default defineAlgorithm<typeof example, CountEvent, number[]>({
  example,
  *run({A, u}) {
    const C = Array(u).fill(0);
    for (const [i, k] of A.entries()) yield {t: 'count', i, key: k, value: ++C[k]};
    let s = 0;
    for (let k = 0; k < u; k++) {
      const t = C[k];
      C[k] = s;
      s += t;
      yield {t: 'start', k, value: C[k], sum: s};
    }
    const B: number[] = Array(A.length).fill(0);
    for (const [i, k] of A.entries()) {
      B[C[k]] = k;
      yield {t: 'place', i, key: k, slot: C[k], next: C[k] + 1};
      C[k]++;
    }
    yield {t: 'done', values: [...B]};
    return B;
  },
  reference: ({A}) => [...A].sort((x, y) => x - y),
  random(rand) {
    const u = 2 + Math.floor(rand() * 5);
    return {A: Array.from({length: 2 + Math.floor(rand() * 7)}, () => Math.floor(rand() * u)), u};
  },
});
