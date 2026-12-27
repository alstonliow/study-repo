// note-source: 8013aeb2
// Subarrays with sum t (notes/cs/algorithm-patterns/prefix-sums): the array of the note's figure and t = 5.
// The scene's second row holds the prefix sums seen so far (the keys of the counting table).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example = {A: [3, -1, 4, 1, 5, -2], t: 5};

export default defineAlgorithm<typeof example, ArrayEvent, number>({
  example,
  *run({A, t}) {
    const seen: number[] = [0]; // seen[p] = S_p
    let s = 0, ans = 0;
    const cells = new Set<number>();
    yield {t: 'var', name: 's', value: 0};
    yield {t: 'var', name: 'ans', value: 0};
    yield {t: 'out', i: 0, value: 0};
    for (let j = 1; j <= A.length; j++) {
      s += A[j - 1];
      yield {t: 'var', name: 's', value: s};
      const hits = seen.map((v, p) => (v === s - t ? p : -1)).filter(p => p >= 0);
      yield {t: 'outmark', i: seen.map((_, p) => p), state: 'idle'};
      if (hits.length) {
        yield {t: 'outmark', i: hits, state: 'update'};
        ans += hits.length;
        yield {t: 'var', name: 'ans', value: ans};
        for (const p of hits) for (let x = p; x < j; x++) cells.add(x);
      }
      yield {t: 'mark', i: A.map((_, x) => x), state: 'idle'};
      yield {t: 'pick', i: j - 1, name: 'j'};
      yield {t: 'out', i: j, value: s, from: j - 1};
      seen.push(s);
    }
    yield {t: 'pointer', name: 'j', i: null};
    yield {t: 'outmark', i: seen.map((_, p) => p), state: 'idle'};
    yield {t: 'final', i: [...cells].sort((x, y) => x - y)};
    return ans;
  },
  reference({A, t}) {
    let n = 0;
    for (let i = 0; i < A.length; i++) for (let j = i; j < A.length; j++) if (A.slice(i, j + 1).reduce((x, y) => x + y, 0) === t) n++;
    return n;
  },
  random: rand => ({A: Array.from({length: 2 + Math.floor(rand() * 7)}, () => Math.floor(rand() * 9) - 3), t: Math.floor(rand() * 7) - 1}),
});
