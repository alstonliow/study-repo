/**
 * Events of hashing with open addressing (meta/SPEC.md §18.4 item 6): the
 * table is one array of m slots; a key's probe sequence is h(k), h(k) + 1, …
 * (mod m), linear probing. A deletion leaves a tombstone (CLRS's DELETED)
 * that a search walks past and an insertion may reuse. Chaining is the
 * pointer family's chainShape. Plain TS (no rendering imports).
 */
import {parseOps, type Op} from '../ops.ts';

export const TOMB = '†'; // a tombstone, as its slot shows it (a dagger: a grave)

export type Slot = number | typeof TOMB | null;
export type ProbeSeen = 'empty' | 'tomb' | 'other' | 'match';

export type HashEvent =
  | {t: 'op'; op: Op}
  | {t: 'hash'; key: number; home: number} // h(k)
  | {t: 'probe'; key: number; slot: number; i: number; seen: ProbeSeen} // the i-th probe (from 0)
  | {t: 'place'; key: number; slot: number} // an insertion stores the key
  | {t: 'found'; key: number; slot: number | null}
  | {t: 'remove'; key: number; slot: number} // the key gives way to a tombstone
  | {t: 'full'; key: number}
  | {t: 'done'};

/**
 * The events of a script (`insert k`, `find k`, `delete k`) on a table of m
 * slots (or the given start), with h(k) = k mod m unless `h` is given.
 * Returns the table at the end.
 */
export function* openAddressing(m: number, script: string | Op[], o: {h?: (k: number) => number; start?: Slot[]} = {}): Generator<HashEvent, Slot[], void> {
  const T: Slot[] = o.start ? [...o.start] : Array(m).fill(null);
  const h = o.h ?? ((k: number) => ((k % m) + m) % m);
  for (const op of typeof script === 'string' ? parseOps(script) : script) {
    const k = Number(op.args[0]);
    yield {t: 'op', op};
    const home = h(k);
    yield {t: 'hash', key: k, home};
    let reuse: number | null = null, hit: number | null = null;
    for (let i = 0; i < m; i++) {
      const j = (home + i) % m, s = T[j];
      const seen: ProbeSeen = s === null ? 'empty' : s === TOMB ? 'tomb' : s === k ? 'match' : 'other';
      yield {t: 'probe', key: k, slot: j, i, seen};
      if (seen === 'match') {
        hit = j;
        break;
      }
      if (seen === 'tomb' && reuse === null) reuse = j;
      if (seen === 'empty') {
        if (reuse === null) reuse = j;
        break;
      }
    }
    if (op.op === 'insert') {
      if (hit !== null) yield {t: 'found', key: k, slot: hit};
      else if (reuse === null) yield {t: 'full', key: k};
      else {
        T[reuse] = k;
        yield {t: 'place', key: k, slot: reuse};
      }
    } else if (op.op === 'find') yield {t: 'found', key: k, slot: hit};
    else if (op.op === 'delete') {
      yield {t: 'found', key: k, slot: hit};
      if (hit !== null) {
        T[hit] = TOMB;
        yield {t: 'remove', key: k, slot: hit};
      }
    } else throw new Error(`hash: unknown operation ${op.op}`);
  }
  yield {t: 'done'};
  return T;
}
