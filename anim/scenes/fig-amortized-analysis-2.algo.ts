// note-source: 934a4a74
// Increment a binary counter (notes/cs/data-structures/amortized-analysis): a 6-bit counter incremented eight times
// (six bits so that the row fills the stage; the note's figure shows four). Bit 0 is the least significant and stands on the left, as in the note.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example = {k: 6, count: 8};

export default defineAlgorithm<typeof example, ArrayEvent, number[]>({
  example,
  *run({k, count}) {
    const b = Array<number>(k).fill(0);
    let flips = 0;
    yield {t: 'var', name: 'value', value: 0};
    yield {t: 'var', name: 'flips', value: 0};
    for (let c = 1; c <= count; c++) {
      let i = 0;
      yield {t: 'pointer', name: 'i', i: 0};
      while (i < k && b[i] === 1) {
        b[i] = 0;
        flips++;
        yield {t: 'write', i, value: 0};
        yield {t: 'var', name: 'flips', value: flips};
        i++;
        if (i < k) yield {t: 'pointer', name: 'i', i};
      }
      if (i < k) {
        b[i] = 1;
        flips++;
        yield {t: 'write', i, value: 1};
        yield {t: 'var', name: 'flips', value: flips};
      }
      yield {t: 'var', name: 'value', value: c};
    }
    yield {t: 'done', values: b};
    return b;
  },
  reference: ({k, count}) => Array.from({length: k}, (_, i) => Math.floor(count / 2 ** i) % 2),
  random: rand => ({k: 3 + Math.floor(rand() * 3), count: 1 + Math.floor(rand() * 7)}),
});
