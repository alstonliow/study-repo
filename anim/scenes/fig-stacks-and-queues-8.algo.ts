// note-source: 0a52f870
// Sliding window maximum with a monotonic queue (animation-only input): A = 1 3 -1 -3 5 3 6 7, k = 3.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {MonoEvent} from '../src/lib/families/seq-events.ts';

export const example = {A: [1, 3, -1, -3, 5, 3, 6, 7], k: 3};

export default defineAlgorithm<typeof example, MonoEvent, number[]>({
  example,
  *run({A, k}) {
    const out: number[] = [];
    const Q: number[] = [];
    yield {t: 'init'};
    for (let i = 1; i <= A.length; i++) {
      yield {t: 'visit', i};
      for (;;) {
        const back = Q.length ? Q[Q.length - 1] : 0;
        const yes = back > 0 && A[back - 1] <= A[i - 1];
        yield {t: 'test', j: back, i, yes};
        if (!yes) break;
        Q.pop();
        yield {t: 'pop', j: back, i, end: 'back'};
      }
      Q.push(i);
      yield {t: 'push', i};
      const yes = Q[0] <= i - k;
      yield {t: 'expire', j: Q[0], i, yes};
      if (yes) {
        yield {t: 'pop', j: Q.shift()!, i, end: 'front'};
      }
      if (i >= k) {
        out.push(A[Q[0] - 1]);
        yield {t: 'out', i, at: i - k + 1, front: Q[0], value: A[Q[0] - 1]};
      }
    }
    yield {t: 'done'};
    return out;
  },
  reference: ({A, k}) => A.slice(k - 1).map((_, s) => Math.max(...A.slice(s, s + k))),
  random: rand => {
    const A = Array.from({length: 5 + Math.floor(rand() * 5)}, () => Math.floor(rand() * 20) - 5);
    return {A, k: 2 + Math.floor(rand() * 3)};
  },
});
