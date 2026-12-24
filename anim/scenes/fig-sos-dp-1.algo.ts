// note-source: 0aa109d3
// Sum over subsets (notes/cs/dp-intervals-trees-subsets/sos-dp, exm-sos-2): the array 1, 2, 3, 5, 5, 7 over three bits as the counts a = [0,1,1,1,0,2,0,1],
// the zeta transform in three rounds (bit 0, 1, 2), then the Möbius transform in three rounds that gives a back.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {type MaskEvent, maskRounds} from '../src/lib/families/masks-events.ts';

export interface Input {
  n: number;
  a: number[];
}

export const example: Input = {n: 3, a: [0, 1, 1, 1, 0, 2, 0, 1]};

export default defineAlgorithm<Input, MaskEvent, number[]>({
  example,
  *run({n, a}) {
    yield {t: 'init', n, values: a};
    const hat = yield* maskRounds(n, a, 1);
    const back = yield* maskRounds(n, hat, -1);
    yield {t: 'done', values: back};
    if (back.some((v, S) => v !== a[S])) throw new Error('the Möbius transform did not give a back');
    return hat;
  },
  reference({n, a}) {
    return Array.from({length: 1 << n}, (_, S) => a.reduce((s, v, T) => ((T & S) === T ? s + v : s), 0));
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 4);
    return {n, a: Array.from({length: 1 << n}, () => Math.floor(rand() * 5))};
  },
  agree: (got, want) => JSON.stringify(got) === JSON.stringify(want),
});
