// note-source: 9478c5d1
// Prefix sums and a range sum (notes/cs/algorithm-patterns/prefix-sums): the array of the note's figure, range A[2..4].
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example = {A: [3, -1, 4, 1, 5, -2], i: 2, j: 4};

export default defineAlgorithm<typeof example, ArrayEvent, number>({
  example,
  *run({A, i, j}) {
    const S = [0];
    yield {t: 'out', i: 0, value: 0};
    for (let k = 1; k <= A.length; k++) {
      S.push(S[k - 1] + A[k - 1]);
      yield {t: 'pointer', name: 'k', i: k - 1};
      yield {t: 'out', i: k, value: S[k], from: k - 1};
    }
    yield {t: 'pointer', name: 'k', i: null};
    yield {t: 'mark', i: Array.from({length: j - i + 1}, (_, x) => i - 1 + x), state: 'update'};
    yield {t: 'outmark', i: [i - 1, j], state: 'current'};
    yield {t: 'var', name: 'sum', value: S[j] - S[i - 1]};
    yield {t: 'final', i: Array.from({length: j - i + 1}, (_, x) => i - 1 + x)};
    return S[j] - S[i - 1];
  },
  reference: ({A, i, j}) => A.slice(i - 1, j).reduce((x, y) => x + y, 0),
  random(rand) {
    const A = Array.from({length: 2 + Math.floor(rand() * 7)}, () => Math.floor(rand() * 11) - 4);
    const i = 1 + Math.floor(rand() * A.length);
    return {A, i, j: i + Math.floor(rand() * (A.length - i + 1))};
  },
});
