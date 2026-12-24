// note-source: 9b077881
// Radix sort (notes/cs/sorting/radix-sort): exm-radix-three-digit, 329 457 657 839 436 720 355, one stable counting sort per decimal digit.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';
import {bucketPass, digitOf} from '../src/lib/scenes/digits.ts';

export const example: string[] = ['329', '457', '657', '839', '436', '720', '355'];

export default defineAlgorithm<string[], ArrayEvent, string[]>({
  example,
  *run(items) {
    const width = Math.max(...items.map(x => x.length));
    let cur = [...items];
    for (let p = 0; p < width; p++) {
      yield {t: 'var', name: 'pass', value: p + 1};
      cur = yield* bucketPass(cur, x => digitOf(x, p, width), 10);
    }
    yield {t: 'done', values: [...cur]};
    return cur;
  },
  reference: items => [...items].sort((x, y) => Number(x) - Number(y)),
  random(rand) {
    return Array.from({length: 2 + Math.floor(rand() * 6)}, () => String(Math.floor(rand() * 1000)));
  },
});
