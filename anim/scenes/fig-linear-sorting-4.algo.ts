// note-source: 80ce7d64
// Direct access array sort (notes/cs/sorting/linear-sorting): the distinct keys 5, 2, 7, 0, 3 with u = 8.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';
import {bucketPass} from '../src/lib/scenes/digits.ts';

export const example = {keys: [5, 2, 7, 0, 3], u: 8};

export default defineAlgorithm<typeof example, ArrayEvent, number[]>({
  example,
  *run({keys, u}) {
    const out = yield* bucketPass(keys, x => x, u);
    yield {t: 'done', values: [...out]};
    return out;
  },
  reference: ({keys}) => [...keys].sort((x, y) => x - y),
  random(rand) {
    const u = 4 + Math.floor(rand() * 5);
    return {keys: Array.from({length: u}, (_, i) => i).filter(() => rand() < 0.6), u};
  },
});
