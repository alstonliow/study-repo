/**
 * Events of the memory family (meta/SPEC.md §18.4 item 6): words of memory by
 * address, blocks allocated and freed, values written and copied, pointers
 * held as addresses. `at`, `from` and `to` are word indices (0, 1, 2, …);
 * the view prints them as byte addresses (`base + 8i`, in hex). Plain TS (no
 * rendering imports).
 */
import type {Op} from '../ops.ts';

export type Key = number | string;

export type MemEvent =
  | {t: 'alloc'; id: string; at: number; n: number; label?: string} // a block of n words from word `at`
  | {t: 'free'; id: string}
  | {t: 'write'; at: number; value?: Key; from?: number} // a value lands in a word; without `value`, a copy of word `from`
  | {t: 'point'; at: number; to: number | null} // word `at` holds the address of word `to` (null: 0x0)
  | {t: 'read'; at: number} // a word is read: it lights up
  | {t: 'var'; name: string; value: Key} // a variable in the dock (an address, a size)
  | {t: 'drop'; at: number} // a word leaves use (its value stays in memory, dimmed: forgotten, not erased)
  | {t: 'op'; op: Op} // an operation of the script begins (the dock's op)
  | {t: 'test'; text: string; yes: boolean} // a condition is tested (no motion: its line lights, the caption says what was found)
  | {t: 'done'};

/** The byte address of word i, in hex as C prints it: 0x108. */
export const hexAddr = (i: number, base = 0x100, step = 8) => `0x${(base + i * step).toString(16)}`;

/** A dynamic array in memory: where its block starts, its id, how many slots are used and its capacity. */
export interface DynArray {
  id: string;
  at: number;
  n: number;
  cap: number;
}

/**
 * Append v to a dynamic array (CLRS 17.4, table expansion). When it is full:
 * a block twice the size at word `room`, every value copied across, the
 * variable re-pointed, the old block freed; then v is written. Returns the
 * array after the append.
 */
export function* pushBack(a: DynArray, v: Key, room: number, name = 'A', label = name): Generator<MemEvent, DynArray, void> {
  let cur = a;
  if (a.n === a.cap) {
    const id = `${a.id}'`;
    cur = {id, at: room, n: a.n, cap: 2 * a.cap};
    yield {t: 'alloc', id, at: room, n: cur.cap, label: `${label}′`};
    for (let i = 0; i < a.n; i++) yield {t: 'write', at: room + i, from: a.at + i};
    yield {t: 'var', name: 'cap', value: cur.cap};
    yield {t: 'var', name, value: hexAddr(room)};
    yield {t: 'free', id: a.id};
  }
  yield {t: 'write', at: cur.at + cur.n, value: v};
  cur = {...cur, n: cur.n + 1};
  yield {t: 'var', name: 'n', value: cur.n};
  return cur;
}
