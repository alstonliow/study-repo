// note-source: a1476697
// Tuple sort (notes/cs/sorting/radix-sort): the keys 17, 3, 24, 22, 12 of the note's figure as two base-5 digits, sorted by the last digit and then the first.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';
import {bucketPass, digitOf} from '../src/lib/scenes/digits.ts';

export const example: string[] = ['32', '03', '44', '42', '22'];

export default defineAlgorithm<string[], ArrayEvent, string[]>({
  example,
  *run(items) {
    let cur = [...items];
    for (let p = 0; p < 2; p++) {
      yield {t: 'var', name: 'j', value: 2 - p};
      cur = yield* bucketPass(cur, x => digitOf(x, p, 2), 5);
    }
    yield {t: 'done', values: [...cur]};
    return cur;
  },
  reference: items => [...items].sort(),
  random(rand) {
    return Array.from({length: 2 + Math.floor(rand() * 6)}, () => `${Math.floor(rand() * 5)}${Math.floor(rand() * 5)}`);
  },
});
