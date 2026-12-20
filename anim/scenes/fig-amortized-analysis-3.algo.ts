// note-source: 936e2ad0
// Table insert and delete with doubling and halving (notes/cs/data-structures/amortized-analysis): a table of size 4
// holding 3 items; two insertions (the second doubles it), then three deletions (the last halves it).
// The word 0 holds T; the table is in the top row when it has 4 words and in the bottom row when it has 8.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {MemEvent} from '../src/lib/families/memory-events.ts';

export const example = {m: 4, items: [1, 2, 3], script: 'insert 4, insert 5, delete, delete, delete'};
export const WORDS = 16;
const ROOM: Record<number, number> = {4: 4, 8: 8};

export default defineAlgorithm<typeof example, MemEvent, {n: number; m: number}>({
  example,
  *run({m: m0, items, script}) {
    let n = items.length, m = m0, at = ROOM[m0], id = 't0', gen = 0;
    yield {t: 'alloc', id: 'T', at: 0, n: 1, label: 'T'};
    yield {t: 'alloc', id, at, n: m, label: `${m}`};
    for (let i = 0; i < n; i++) yield {t: 'write', at: at + i, value: items[i]};
    yield {t: 'point', at: 0, to: at};
    yield {t: 'var', name: 'n', value: n};
    yield {t: 'var', name: 'm', value: m};
    const move = function* (size: number): Generator<MemEvent, void, void> {
      const nid = `t${++gen}`, room = ROOM[size];
      yield {t: 'alloc', id: nid, at: room, n: size, label: `${size}`};
      for (let i = 0; i < n; i++) yield {t: 'write', at: room + i, from: at + i};
      yield {t: 'point', at: 0, to: room};
      m = size;
      yield {t: 'var', name: 'm', value: m};
      yield {t: 'free', id};
      id = nid;
      at = room;
    };
    for (const word of script.split(',').map(s => s.trim())) {
      if (word.startsWith('insert')) {
        const x = Number(word.split(/\s+/)[1]);
        yield {t: 'op', op: {op: 'insert', args: [x]}};
        yield {t: 'test', text: `${n} = ${m}`, yes: n === m};
        if (n === m) yield* move(2 * m);
        yield {t: 'write', at: at + n, value: x};
        n++;
        yield {t: 'var', name: 'n', value: n};
      } else {
        yield {t: 'op', op: {op: 'delete', args: []}};
        n--;
        yield {t: 'drop', at: at + n};
        yield {t: 'var', name: 'n', value: n};
        const half = m > 1 && 4 * n <= m;
        yield {t: 'test', text: `${n} ≤ ${m}/4`, yes: half};
        if (half) yield* move(m / 2);
      }
    }
    yield {t: 'done'};
    return {n, m};
  },
  reference: ({m, items, script}) => {
    let n = items.length, mm = m;
    for (const word of script.split(',').map(s => s.trim())) {
      if (word.startsWith('insert')) {
        if (n === mm) mm *= 2;
        n++;
      } else {
        n--;
        if (mm > 1 && 4 * n <= mm) mm /= 2;
      }
    }
    return {n, m: mm};
  },
  random: rand => {
    const ins = Math.floor(rand() * 3);
    return {m: 4, items: [1, 2, 3], script: [...Array(ins).fill('insert 9'), ...Array(Math.min(3, 3 + ins - 1)).fill('delete')].join(', ')};
  },
});
