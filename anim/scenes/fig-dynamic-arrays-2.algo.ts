// note-source: 71c1615f
// Dynamic array delete_last with shrinking (notes/cs/data-structures/dynamic-arrays): a block of 16 words holding
// 5 items, two deletions. The array's block is in the rows below the variable A; the smaller block takes the top row.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {MemEvent} from '../src/lib/families/memory-events.ts';

export const example = {m: 16, items: [7, 2, 9, 4, 6], deletes: 2};
export const WORDS = 24;
const BIG = 8; // the first block: rows 1 and 2
const SMALL = 2; // the block after shrinking: the top row, right of the word A (word 0)

export default defineAlgorithm<typeof example, MemEvent, {n: number; m: number}>({
  example,
  *run({m: m0, items, deletes}) {
    let n = items.length, m = m0, at = BIG;
    yield {t: 'alloc', id: 'A', at: 0, n: 1, label: 'A'};
    yield {t: 'alloc', id: 'B0', at: BIG, n: m0, label: `${m0}`};
    for (let i = 0; i < n; i++) yield {t: 'write', at: BIG + i, value: items[i]};
    yield {t: 'point', at: 0, to: BIG};
    yield {t: 'var', name: 'n', value: n};
    yield {t: 'var', name: 'm', value: m};
    let id = 'B0';
    for (let d = 0; d < deletes; d++) {
      yield {t: 'op', op: {op: 'delete_last', args: []}};
      yield {t: 'read', at: at + n - 1};
      n--;
      yield {t: 'drop', at: at + n};
      yield {t: 'var', name: 'n', value: n};
      const shrink = 4 * n < m;
      yield {t: 'test', text: `${n} < ${m}/4`, yes: shrink};
      if (shrink) {
        if (2 * n > 6) throw new Error('the smaller block does not fit the top row');
        const nid = `B${d + 1}`;
        yield {t: 'alloc', id: nid, at: SMALL, n: 2 * n, label: `${2 * n}`};
        for (let i = 0; i < n; i++) yield {t: 'write', at: SMALL + i, from: at + i};
        yield {t: 'point', at: 0, to: SMALL};
        m = 2 * n;
        yield {t: 'var', name: 'm', value: m};
        yield {t: 'free', id};
        id = nid;
        at = SMALL;
      }
    }
    yield {t: 'done'};
    return {n, m};
  },
  reference: ({m, items, deletes}) => {
    let n = items.length, mm = m;
    for (let d = 0; d < deletes; d++) {
      n--;
      if (4 * n < mm) mm = 2 * n;
    }
    return {n, m: mm};
  },
  random: rand => {
    const L = 4 + Math.floor(rand() * 4);
    return {m: 16, items: Array.from({length: L}, (_, i) => i + 3), deletes: L === 4 ? 2 : 1 + Math.floor(rand() * 2)};
  },
});
