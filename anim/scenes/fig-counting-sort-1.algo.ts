// note-source: 3cc998e9
// Counting sort with chains (notes/cs/sorting/counting-sort): the keys 3, 1, 3, 0, 1 of the note's figure, letters tell equal keys apart.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';
import {bucketPass} from '../src/lib/scenes/digits.ts';

export const example: string[] = ['3a', '1b', '3c', '0d', '1e'];

export default defineAlgorithm<string[], ArrayEvent, string[]>({
  example,
  *run(items) {
    const out = yield* bucketPass(items, x => Number(x[0]), Math.max(...items.map(x => Number(x[0]))) + 1);
    yield {t: 'done', values: [...out]};
    return out;
  },
  reference: items => [...items].sort((x, y) => Number(x[0]) - Number(y[0])), // Array.prototype.sort is stable
  random(rand) {
    return Array.from({length: 2 + Math.floor(rand() * 6)}, (_, i) => `${Math.floor(rand() * 4)}${String.fromCharCode(97 + i)}`);
  },
});
