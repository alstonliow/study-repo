// note-source: 5c92c28c
// K smallest subset sums (notes/cs/algorithm-design/k-smallest-subset-sums, exm-k-subset-sums-1): a = 1, 3, 4, 6 and k = 8, the heap of
// subsets with their (sum, last index), a pop giving an extend child and a shift child.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {type SubsetEvent, subsetSums} from '../src/lib/families/subsetheap-events.ts';

export interface Input {
  a: number[]; // sorted, non-negative
  k: number;
}

export const example: Input = {a: [1, 3, 4, 6], k: 8};

export default defineAlgorithm<Input, SubsetEvent, number[]>({
  example,
  *run({a, k}) {
    return yield* subsetSums(a, k);
  },
  reference({a, k}) {
    // every subset sum, sorted
    let sums = [0];
    for (const v of a) sums = sums.concat(sums.map(s => s + v));
    return sums.sort((x, y) => x - y).slice(0, k);
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 6);
    const a = Array.from({length: n}, () => Math.floor(rand() * 9)).sort((x, y) => x - y);
    return {a, k: 1 + Math.floor(rand() * (1 << n))};
  },
});
