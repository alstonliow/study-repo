// The majority vote on the seven numbers of notes/cs/algorithm-patterns/boyer-moore-majority.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-boyer-moore-majority-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, view: {indices: 1}, badge: true, vars: ['x', 'c'], pointers: [['x', 'update']],
    intro: 'Equal entries add to a counter and different ones cancel it; a value held by more than half survives every cancelling.',
    beats: () => {
      let picks = 0, zeros = 0;
      return {
        lines: {
          pick: ['$c=0$', '$x\\gets A[i]$'],
          probe: e => ['$A[i]=x$', e.result ? '$c\\gets c+1$' : '$c\\gets c-1$'],
          final: 'return',
        },
        say: {
          pick: (e, c) => `The counter is 0, so ${c.values[e.i]} becomes the candidate.`,
          probe: (e, c) => (e.result ? `${c.values[e.i]} equals the candidate ${e.key}: the counter goes up.`
            : `${c.values[e.i]} differs from the candidate ${e.key}: the two cancel and the counter goes down.`),
          final: (e, c) => `The candidate ${c.vars.x} stays: it appears ${e.i.length} times out of 7, more than half.`,
        },
        key: {
          pick: () => (++picks === 2 ? 'The counter fell to 0 at the second 1, so 1 replaces 4 as the candidate.' : null),
          probe: (e) => (!e.result && ++zeros === 2 ? 'The cancelled pairs (4, 1), (4, 1) and (1, 2) are all different values.' : null),
          final: () => 'The candidate is 1; it appears 4 times, so it is the majority value.',
        },
      };
    },
  });
});
