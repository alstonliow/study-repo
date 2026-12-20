// note-source: efcd0597
// Dynamic array insert_last (notes/cs/data-structures/dynamic-arrays): appending 1..5 to an empty array.
// The small blocks sit in the top row, the block of 8 in the bottom row; the variable A is a word of the middle row,
// whose arrow swings to the new block.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {MemEvent} from '../src/lib/families/memory-events.ts';

export const example = {items: [1, 2, 3, 4, 5]};
export const WORDS = 24;
export const VAR = 11; // the word that holds A: the middle row, so every arrow runs in the gap to the row above or below
const ROOM: Record<number, number> = {1: 0, 2: 2, 4: 4, 8: 16}; // where a block of each length sits

export default defineAlgorithm<typeof example, MemEvent, {n: number; m: number}>({
  example,
  *run({items}) {
    let n = 0, m = 0, at = 0, gen = 0, id = '';
    yield {t: 'alloc', id: 'A', at: VAR, n: 1, label: 'A'};
    yield {t: 'point', at: VAR, to: null};
    yield {t: 'var', name: 'n', value: 0};
    yield {t: 'var', name: 'm', value: 0};
    for (const x of items) {
      yield {t: 'op', op: {op: 'insert_last', args: [x]}};
      const full = n === m;
      yield {t: 'test', text: `n = ${n}, m = ${m}`, yes: full};
      if (full) {
        const cap = Math.max(1, 2 * m), nid = `B${++gen}`;
        const room = ROOM[cap];
        if (room === undefined) throw new Error(`no room for a block of ${cap}`);
        yield {t: 'alloc', id: nid, at: room, n: cap, label: 'B'};
        for (let i = 0; i < n; i++) yield {t: 'write', at: room + i, from: at + i};
        yield {t: 'point', at: VAR, to: room};
        yield {t: 'var', name: 'm', value: cap};
        if (id) yield {t: 'free', id};
        id = nid;
        at = room;
        m = cap;
      }
      yield {t: 'write', at: at + n, value: x};
      n++;
      yield {t: 'var', name: 'n', value: n};
    }
    yield {t: 'done'};
    return {n, m};
  },
  reference: ({items}) => ({n: items.length, m: items.length === 0 ? 0 : 2 ** Math.ceil(Math.log2(items.length))}),
  random: rand => ({items: Array.from({length: 1 + Math.floor(rand() * 7)}, (_, i) => i + 1)}),
});
