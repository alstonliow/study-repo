// note-source: 539ca15c
// Array sequence insert_at and delete_at (notes/cs/data-structures/linked-lists-and-dynamic-arrays): the array
// [9, 4, 7, 2], insert 5 at index 1, then delete the item at index 2. Every change allocates a new array and copies:
// the blocks alternate between the top row and the bottom row, the variable A is a word of the middle row.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Key, MemEvent} from '../src/lib/families/memory-events.ts';
import {parseOps} from '../src/lib/ops.ts';

export const example = {items: [9, 4, 7, 2] as number[], script: 'insert_at 1 5, delete_at 2'};
export const WORDS = 24;
export const VAR = 12;
const ROOM = [0, 16]; // top row, bottom row

export default defineAlgorithm<typeof example, MemEvent, number[]>({
  example,
  *run({items, script}) {
    const a: Key[] = [...items];
    let side = 0, at = ROOM[0], id = 'B0', gen = 0;
    yield {t: 'alloc', id: 'A', at: VAR, n: 1, label: 'A'};
    yield {t: 'alloc', id, at, n: a.length, label: `${a.length}`};
    for (let i = 0; i < a.length; i++) yield {t: 'write', at: at + i, value: a[i]};
    yield {t: 'point', at: VAR, to: at};
    yield {t: 'var', name: 'n', value: a.length};
    for (const op of parseOps(script)) {
      const n = a.length, i = Number(op.args[0]);
      yield {t: 'op', op};
      side = 1 - side;
      const room = ROOM[side], nid = `B${++gen}`;
      if (op.op === 'insert_at') {
        yield {t: 'alloc', id: nid, at: room, n: n + 1, label: `${n + 1}`};
        for (let j = 0; j < i; j++) yield {t: 'write', at: room + j, from: at + j};
        yield {t: 'write', at: room + i, value: op.args[1]};
        for (let j = i; j < n; j++) yield {t: 'write', at: room + j + 1, from: at + j};
        a.splice(i, 0, op.args[1]);
      } else {
        yield {t: 'read', at: at + i};
        yield {t: 'alloc', id: nid, at: room, n: n - 1, label: `${n - 1}`};
        for (let j = 0; j < i; j++) yield {t: 'write', at: room + j, from: at + j};
        for (let j = i + 1; j < n; j++) yield {t: 'write', at: room + j - 1, from: at + j};
        a.splice(i, 1);
      }
      yield {t: 'point', at: VAR, to: room};
      yield {t: 'free', id};
      yield {t: 'var', name: 'n', value: a.length};
      id = nid;
      at = room;
    }
    yield {t: 'done'};
    return a as number[];
  },
  reference: ({items, script}) => {
    const a = [...items];
    for (const op of parseOps(script)) {
      if (op.op === 'insert_at') a.splice(Number(op.args[0]), 0, Number(op.args[1]));
      else a.splice(Number(op.args[0]), 1);
    }
    return a;
  },
  random: rand => {
    const n = 2 + Math.floor(rand() * 3);
    const i = Math.floor(rand() * (n + 1)), j = Math.floor(rand() * n);
    return {items: Array.from({length: n}, (_, k) => k + 1), script: `insert_at ${i} 9, delete_at ${Math.min(j, n)}`};
  },
});
