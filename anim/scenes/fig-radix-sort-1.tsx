// Tuple sort on the two-digit base-5 keys of the note's figure (notes/cs/sorting/radix-sort).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-radix-sort-1.algo.ts';

const part = ['second', 'first'];

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, vars: ['j'],
    view: {buckets: ['0', '1', '2', '3', '4'], bucketDepth: 3},
    intro: 'Sort stably by the last component, then by the one before: the last sort has the final say, earlier ones break its ties.',
    beats: events => {
      let pass = 0, binned = 0;
      const per = events.filter(e => e.t === 'bucket').length / 2;
      return {
        lines: {bucket: 'sort the items stably', gather: 'sort the items stably'},
        say: {
          bucket: (e, c) => `Sort by the ${part[pass]} digit: ${c.values[e.i]} goes to bucket ${e.b}.`,
          gather: () => `Read the buckets from 0 to 4: stable, so equal ${part[pass]} digits keep their order.`,
          done: e => `Sorted lexicographically: ${e.values.join(', ')}.`,
        },
        key: {
          bucket: () => (++binned % per === 0 ? `Every item is in the bucket of its ${part[pass]} digit.` : null),
          gather: (_, c) => `After sorting by the ${part[pass++]} digit: ${c.values.join(', ')}.`,
          done: e => `Sorted: ${e.values.join(', ')}; 22 and 32 keep their order from the last digit.`,
        },
      };
    },
  });
});
