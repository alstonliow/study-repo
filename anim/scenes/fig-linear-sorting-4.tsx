// Direct access array sort on the keys 5, 2, 7, 0, 3 with u = 8 (notes/cs/sorting/linear-sorting).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-linear-sorting-4.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.keys, view: {buckets: Array.from({length: example.u}, (_, k) => String(k)), bucketDepth: 1},
    intro: 'The keys are distinct and below u = 8: each item goes straight to the slot of its key.',
    beats: events => {
      const last = events.filter(e => e.t === 'bucket').length;
      let n = 0;
      return {
        lines: {bucket: 'x.\\mathrm{key}', gather: 'append $D[k]$'},
        say: {
          bucket: (e, c) => `The item ${c.values[e.i]} goes to slot ${e.b}.`,
          gather: () => 'Read the u slots in order, skipping the empty ones.',
        },
        key: {
          bucket: () => (++n === last ? 'Every item sits in the slot of its key; three slots stay empty.' : null),
          gather: () => 'Reading the slots from 0 to 7 gives the keys in order.',
          done: e => `Sorted: ${e.values.join(', ')}, in time Θ(n + u).`,
        },
      };
    },
  });
});
