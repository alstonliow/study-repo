// Insertion sort on the array of the note's example: 5, 2, 4, 6, 1, 3.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-elementary-sorts-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, badge: true, pointers: [['i', 'frontier'], ['j', 'current']],
    intro: 'Take each item out as a key, slide the larger items right one by one, and drop the key into the gap.',
    view: {lift: true},
    beats: events => {
      let passes = 0, shifts = 0;
      const last = events.filter(e => e.t === 'range' && e.lo === 0).length;
      return {
        lines: {range: 'i=1', lift: 'j\\gets i', probe: 'j>0', shift: 'swap $A[j]$', drop: 'swap $A[j]$'},
        say: {
          range: e => `Insert A[${e.hi}] into the sorted prefix A[0..${e.hi - 1}].`,
          lift: (e, c) => `Take ${c.values[e.i]} out as the key: its slot is free.`,
          probe: (e, c) => `Is ${c.values[e.i]} larger than the key ${e.key}? ${e.result ? 'Yes: it slides one place right.' : 'No: the key belongs right of it.'}`,
          shift: (e, c) => `${c.values[e.from]} moves one place right.`,
          drop: (e, c) => `The key ${c.held} drops into A[${e.i}].`,
        },
        key: {
          range: e => (++passes === 4 ? `Insert A[${e.hi}] = 1: it will travel all the way to the front.` : passes === last ? 'The last item, 3, is inserted.' : null),
          shift: () => (++shifts === 1 ? 'The key 2 is held aside, and 5 slides right to open a gap.' : null),
          done: e => `Sorted: [${e.values.join(', ')}], after ${shifts} slides, one per inversion.`,
        },
        slow: {shift: () => shifts === 0},
      };
    },
  });
});
