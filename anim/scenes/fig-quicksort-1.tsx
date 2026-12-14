// Randomized quicksort on the array of the note's figure, partitioned in place (notes/cs/sorting/quicksort).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene, callsOf} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-quicksort-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.A, badge: true, stack: 'auto',
    pointers: [['x', 'update'], ['i', 'frontier'], ['k', 'current']],
    intro: 'Pick a pivot at random, put the smaller items on its left and the larger on its right, then sort both sides the same way.',
    beats: events => {
      const at = callsOf(events);
      let calls = 0, picks = 0, leaves = 0;
      const size = (e: Parameters<typeof at>[0]) => (at(e)[1] as number) - (at(e)[0] as number) + 1;
      return {
        lines: {call: '|S|\\le1', pick: 'chosen uniformly', compare: 'L\\gets', swap: 'L\\gets', return: e => (size(e) <= 1 ? 'return $S$' : 'quicksort$(L)$')},
        say: {
          call: e => (((e.args[1] as number) - (e.args[0] as number) + 1) <= 1 ? `qsort(${e.args[0]}, ${e.args[1]}): at most one item, already sorted.` : `qsort(${e.args[0]}, ${e.args[1]}): ${(e.args[1] as number) - (e.args[0] as number) + 1} items: partition them.`),
          range: e => `Work on A[${e.lo}..${e.hi}].`,
          pick: (e, c) => `The pivot is chosen at random: x = ${c.values[e.i]}.`,
          compare: (e, c) => `Is ${c.values[e.i]} < x = ${c.values[e.j]}? ${e.result ? 'Yes: it joins the left side.' : 'No: it stays on the right.'}`,
          swap: (e, c) => `Swap ${c.values[e.i]} and ${c.values[e.j]}.`,
          return: e => `qsort(${at(e)[0]}, ${at(e)[1]}) returns.`,
        },
        key: {
          pick: (e, c) => (++picks === 1 ? `First pivot: x = ${c.values[e.i]}, chosen at random from nine items.` : null),
          call: (e, c) => (((e.args[1] as number) - (e.args[0] as number) < 1) && ++leaves === 1 ? 'A range of at most one item is sorted already: the frame is popped at once.' : ++calls === 2 ? `Partitioned: ${c.values[(e.args[1] as number) + 1]} is in its final place, smaller items left, larger right.` : null),
          done: e => `Sorted: [${e.values.join(', ')}].`,
        },
      };
    },
  });
});
