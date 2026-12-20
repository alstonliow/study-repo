// note-source: 0c7cfa91
// Linear probing with deleted marks (notes/cs/hashing/linear-probing): the six keys of exm-linear-vs-double-hashing
// in a table of 13 slots, then a find, a delete that leaves a deleted mark, a find that walks past it, and an insert that reuses it.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {parseOps} from '../src/lib/ops.ts';
import {TOMB, openAddressing, type HashEvent, type Slot} from '../src/lib/families/hash-events.ts';

export const example = {m: 13, script: 'insert 79, insert 69, insert 72, insert 98, insert 50, insert 14, find 98, delete 72, find 98, insert 85'};

type Result = {keys: number[]; finds: boolean[]}; // the keys left in the table, and the answer of every find

export default defineAlgorithm<typeof example, HashEvent, Result>({
  example,
  *run({m, script}) {
    const g = openAddressing(m, script);
    const finds: boolean[] = [];
    let op = '';
    for (;;) {
      const s = g.next();
      if (s.done) {
        const T = s.value as Slot[];
        return {keys: T.filter((x): x is number => x !== null && x !== TOMB).sort((a, b) => a - b), finds};
      }
      const e = s.value as HashEvent;
      if (e.t === 'op') op = e.op.op;
      if (e.t === 'found' && op === 'find') finds.push(e.slot !== null);
      yield e;
    }
  },
  // a plain set: no table, no probing
  reference({script}) {
    const S = new Set<number>();
    const finds: boolean[] = [];
    for (const o of parseOps(script)) {
      const k = Number(o.args[0]);
      if (o.op === 'insert') S.add(k);
      else if (o.op === 'delete') S.delete(k);
      else finds.push(S.has(k));
    }
    return {keys: [...S].sort((a, b) => a - b), finds};
  },
  random(rand) {
    const m = 6 + Math.floor(rand() * 8);
    const ops: string[] = [];
    let inserts = 0;
    for (let i = 0, n = 4 + Math.floor(rand() * 8); i < n; i++) {
      const r = rand(), k = Math.floor(rand() * 4 * m);
      if (r < 0.5 && inserts < m - 1) {
        ops.push(`insert ${k}`);
        inserts++;
      } else ops.push(`${r < 0.75 ? 'find' : 'delete'} ${k}`);
    }
    return {m, script: ops.join(', ') || 'find 0'};
  },
  agree: (got, want) => JSON.stringify(got) === JSON.stringify(want),
});
