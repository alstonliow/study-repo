// note-source: f65ba057
// Randomize-in-place (notes/cs/algorithms/random-permutations): six items and fixed random choices of j in {i, ..., n}.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example = {A: [1, 2, 3, 4, 5, 6], picks: [4, 2, 6, 4, 5, 6]}; // picks: j for i = 1..6, 1-based as in the note

export default defineAlgorithm<typeof example, ArrayEvent, number[]>({
  example,
  *run({A, picks}) {
    const B = [...A];
    for (let i = 0; i < B.length; i++) {
      const j = picks[i] - 1;
      yield {t: 'pointer', name: 'i', i};
      yield {t: 'pick', i: j, name: 'j'};
      if (j !== i) {
        yield {t: 'swap', i, j};
        [B[i], B[j]] = [B[j], B[i]];
      }
      yield {t: 'mark', i: [j], state: 'idle'};
      yield {t: 'final', i: [i]};
    }
    yield {t: 'pointer', name: 'i', i: null};
    yield {t: 'pointer', name: 'j', i: null};
    yield {t: 'done', values: [...B]};
    return B;
  },
  // a permutation of the input
  reference: ({A}) => [...A],
  agree: (got, want) => [...got].sort((x, y) => x - y).join() === [...want].sort((x, y) => x - y).join(),
  random(rand) {
    const n = 2 + Math.floor(rand() * 7);
    return {A: Array.from({length: n}, (_, i) => i + 1), picks: Array.from({length: n}, (_, i) => i + 1 + Math.floor(rand() * (n - i)))};
  },
});
