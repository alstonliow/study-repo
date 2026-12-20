// note-source: 4eb500d2
// Longest increasing subsequence (notes/cs/algorithm-design/lis): x(i) for 5, 2, 8, 6, 3, 6, 9, 7 (the note's figure),
// computed from the right; each item looks at the later, larger items and follows the best one; the chain is read back from the best start.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {type ChainEvent, chainRun} from '../src/lib/scenes/lis-events.ts';

export type Input = number[];
export const example: Input = [5, 2, 8, 6, 3, 6, 9, 7];

export default defineAlgorithm<Input, ChainEvent, number>({
  example,
  run(A) {
    const n = A.length;
    return chainRun({
      n, weight: () => 1, order: Array.from({length: n}, (_, k) => n - 1 - k),
      cands: i => Array.from({length: n - 1 - i}, (_, k) => i + 1 + k),
      ok: (i, j) => A[j] > A[i],
      why: (i, j, ok, sum) => (ok ? `A[${j}] = ${A[j]} > ${A[i]}: 1 + x(${j}) = ${sum}` : `A[${j}] = ${A[j]} ≤ ${A[i]}`),
      rows: [A.map(String), Array(n).fill('')], xRow: 1,
      label: (i, first) => `${first ? '' : ', '}${A[i]}`,
    });
  },
  reference(A) {
    const L: number[] = [];
    let best = 0;
    for (let i = 0; i < A.length; i++) {
      L[i] = 1;
      for (let j = 0; j < i; j++) if (A[j] < A[i]) L[i] = Math.max(L[i], L[j] + 1);
      best = Math.max(best, L[i]);
    }
    return best;
  },
  random(rand) {
    return Array.from({length: 1 + Math.floor(rand() * 9)}, () => 1 + Math.floor(rand() * 9));
  },
});
