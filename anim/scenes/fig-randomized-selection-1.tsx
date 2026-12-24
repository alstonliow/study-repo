// rselect on exm-rselect-sixth: the sixth smallest of 2 8 7 1 3 5 6 4 (notes/cs/selection/randomized-selection).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene, callsOf} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-randomized-selection-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.A, badge: true, stack: 'auto', vars: ['i', 'k'], frame: {codeSize: 28},
    pointers: [['x', 'update'], ['i', 'frontier'], ['k', 'current']],
    intro: 'Find the item of rank 6: partition around a random pivot, then continue only in the side that holds the rank.',
    beats: events => {
      const at = callsOf(events);
      let calls = 0, picks = 0;
      return {
        lines: {call: 'chosen uniformly', pick: 'chosen uniformly', compare: 'L\\gets', swap: 'L\\gets', final: 'i=k', return: 'return $x$'},
        say: {
          call: e => `rselect(${e.args[0]}, ${e.args[1]}, ${e.args[2]}): the item of rank ${e.args[2]} in A[${e.args[0]}..${e.args[1]}].`,
          range: e => `Work on A[${e.lo}..${e.hi}].`,
          pick: (e, c) => `The pivot is chosen at random: x = ${c.values[e.i]}.`,
          compare: (e, c) => `Is ${c.values[e.i]} < x = ${c.values[e.j]}? ${e.result ? 'Yes: left side.' : 'No: right side.'}`,
          final: (e, c) => `i = k: the pivot ${c.values[e.i[0]]} has rank ${at(e)[2]} in this range: it is the answer.`,
          return: e => `rselect(${at(e)[0]}, ${at(e)[1]}, ${at(e)[2]}) returns.`,
          done: () => 'The item of rank 6 is 6: only one side was sorted out at each step.',
        },
        key: {
          pick: (e, c) => (++picks === 1 ? `Pivot x = ${c.values[e.i]}.` : null),
          call: (e, c) => (++calls === 2 ? `k = 4 < i = 6: the answer lies in the right side, now with rank ${e.args[2]}.` : calls === 3 ? `k = 4 > i = 2: now in the left side.` : null),
          final: e => `i = k = 2: ${e.i.length ? 'the sixth smallest item is found.' : ''}`,
        },
      };
    },
  });
});
