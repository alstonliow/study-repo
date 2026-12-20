// note-source: c15a23bf
// Permute-by-sorting (notes/cs/algorithms/random-permutations): six items with fixed random priorities, sorted by priority.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

/** Items a..f with priorities from {1, ..., n³} (fixed for the animation). */
export const example = {items: ['a', 'b', 'c', 'd', 'e', 'f'], priorities: [42, 17, 91, 63, 28, 75]};

export default defineAlgorithm<typeof example, ArrayEvent, string[]>({
  example,
  *run({items, priorities}) {
    const A = items.map((x, i) => `${x}:${priorities[i]}`);
    for (let i = 0; i < A.length; i++) yield {t: 'write', i, value: A[i]};
    const pr = (s: string) => Number(s.split(':')[1]);
    for (let i = 1; i < A.length; i++) {
      yield {t: 'range', lo: 0, hi: i};
      let j = i;
      while (j > 0) {
        const less = pr(A[j]) < pr(A[j - 1]);
        yield {t: 'compare', i: j, j: j - 1, op: '<', result: less};
        if (!less) break;
        yield {t: 'swap', i: j, j: j - 1};
        [A[j], A[j - 1]] = [A[j - 1], A[j]];
        j--;
      }
    }
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'done', values: [...A]};
    return A.map(s => s.split(':')[0]);
  },
  reference: ({items, priorities}) => items.map((x, i) => [x, priorities[i]] as [string, number]).sort((p, q) => p[1] - q[1]).map(p => p[0]),
  random(rand) {
    const n = 2 + Math.floor(rand() * 5);
    return {items: Array.from({length: n}, (_, i) => String.fromCharCode(97 + i)), priorities: Array.from({length: n}, (_, i) => i * 7 + Math.floor(rand() * 7) + 1).sort(() => rand() - 0.5)};
  },
});
