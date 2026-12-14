// Linear probing with deleted marks: the six keys of exm-linear-vs-double-hashing in 13 slots, a find, a delete, a find that walks
// past the mark, an insert that reuses it.
import {makeScene2D} from '@motion-canvas/2d';
import {hashScene} from '../src/lib/scenes/hash';
import {TOMB, type HashEvent, type Slot} from '../src/lib/families/hash-events.ts';
import algorithm, {example} from './fig-linear-probing-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* hashScene(view, {
    algorithm, input: example, slots: example.m, vars: ['i', 'j', 'f'], pointers: [['h(k)', 'frontier'], ['f', 'update']], procedures: [[1, 11], [12, 31], [32, 33]],
    intro: 'A key goes into the first free slot from h(k) on. A deleted slot keeps a mark, so the searches that pass through it go on.',
    beats: events => {
      // the table before each event, for narration
      const before = new Map<HashEvent, Slot[]>();
      let T: Slot[] = Array(example.m).fill(null);
      for (const e of events) {
        before.set(e, [...T]);
        if (e.t === 'place') T[e.slot] = e.key;
        if (e.t === 'remove') T[e.slot] = TOMB;
      }
      const finds = events.filter(e => e.t === 'found' && e.key === 98);
      let f: number | null = null, kind = '';
      const next = (s: number) => (s + 1) % example.m;
      return {
        lines: {
          op: e => ((kind = e.op.op), kind === 'find' ? '#1' : kind === 'insert' ? '#12' : '#32'),
          hash: () => (kind === 'find' ? '#3' : kind === 'insert' ? ['#13', '#15'] : '#33'),
          probe: e => {
            if (kind === 'delete') return '#33';
            if (kind === 'find') return ['#3', e.seen === 'empty' ? '#5' : e.seen === 'match' ? '#8' : '#7'];
            return ['#15', e.seen === 'empty' ? '#24' : e.seen === 'match' ? '#18' : '#23'];
          },
          place: ['#27', '#30'],
          found: e => (kind === 'find' ? (e.slot === null ? '#5' : '#8') : kind === 'insert' ? ['#17', '#18'] : '#33'),
          remove: '#33',
          full: '#28',
        },
        say: {
          op: e => `${e.op.op}(${e.op.args[0]}).`,
          hash: e => `h(${e.key}) = ${e.key} mod 13 = ${e.home}.`,
          probe: e => {
            const t = before.get(e)!, held = t[e.slot];
            if (e.i === 0 && kind === 'insert') f = null;
            const first = kind === 'insert' && f === null && (e.seen === 'empty' || e.seen === 'tomb');
            let s: string;
            if (e.seen === 'other') s = `Slot ${e.slot} holds ${held}, not ${e.key}: on to slot ${next(e.slot)}.`;
            else if (e.seen === 'tomb') s = kind === 'insert' && first ? `Slot ${e.slot} is marked deleted: remember it as f, and look on in case ${e.key} is stored further.`
              : `Slot ${e.slot} is marked deleted: walk past it.`;
            else if (e.seen === 'empty') s = kind === 'insert' ? `Slot ${e.slot} is empty: ${e.key} is not stored further on. ${first ? `f = ${e.slot}.` : `It goes to f = ${f}.`}`
              : `Slot ${e.slot} is empty: ${e.key} is not in the table.`;
            else s = `Slot ${e.slot} holds ${e.key}.`;
            if (first) f = e.slot;
            return s;
          },
          place: e => (before.get(e)![e.slot] === TOMB ? `${e.key} is stored in f = ${e.slot}, the slot that was marked deleted.` : `${e.key} goes into slot ${e.slot}.`),
          found: e => (kind === 'insert' ? `${e.key} is already in slot ${e.slot}.` : e.slot === null ? `${e.key} is not in the table.` : `Found ${e.key} in slot ${e.slot}.`),
          remove: e => `${e.key} is not erased: slot ${e.slot} gets a deleted mark †, so a search passing through it goes on.`,
        },
        key: {
          place: e => (e.key === 98 ? '98 hashes to 7, which holds 72: it goes on to slot 8, the next free slot.'
            : e.key === 14 ? '14 hashes to 1, passes 79, and lands in slot 2: the full slots 1–2 and 7–8 form runs.'
            : e.key === 85 ? '85 is stored in slot 7, the first deleted slot passed; the empty slot 9 showed that 85 is new.' : null),
          found: e => (e.key !== 98 || kind !== 'find' ? null
            : e === finds[0] ? 'find(98): slot 7 holds 72, slot 8 holds 98: found after two probes.'
            : 'find(98) again: the deleted mark at slot 7 is walked past, and 98 is still found. An empty slot 7 would have stopped the search.'),
          remove: () => 'delete(72) leaves a deleted mark † in slot 7. The slot does not become empty.',
          probe: e => (e.key === 85 && e.seen === 'empty' ? 'Slot 9 is empty. The insert had to go that far: 85 could have been stored beyond the deleted slot.' : null),
          done: () => 'Slots 7 and 8 stay one run: 85 sits where 72 was, 98 is found in two probes.',
        },
        slow: {
          place: e => e.key === 98 || e.key === 14 || e.key === 85,
          found: e => e.key === 98 && kind === 'find',
          remove: () => true,
          probe: e => e.key === 85 && e.seen === 'empty',
          done: () => true,
        },
      };
    },
  });
});
