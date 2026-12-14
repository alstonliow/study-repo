// Radix sort on exm-radix-three-digit (notes/cs/sorting/radix-sort): three passes of a stable bucket sort.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-radix-sort-2.algo.ts';

const digitName = ['last', 'middle', 'first'];

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, vars: ['pass'],
    view: {buckets: Array.from({length: 10}, (_, k) => String(k)), bucketDepth: 3, narrow: true},
    intro: 'Sort by the last digit, then the middle one, then the first: each pass is stable, so earlier passes break ties.',
    beats: events => {
      let pass = 0, binned = 0;
      const per = events.filter(e => e.t === 'bucket').length / 3;
      return {
        lines: {bucket: 'counting sort the items by digit', gather: 'counting sort the items by digit'},
        say: {
          bucket: (e, c) => `Pass ${pass + 1}: ${c.values[e.i]} has ${digitName[pass]} digit ${e.b}.`,
          gather: (_, c) => `Read the buckets from 0 to 9: the items are sorted by their ${digitName[pass]} digit, and equal digits keep the order from before.`,
          done: e => `Sorted: ${e.values.join(', ')}.`,
        },
        key: {
          bucket: () => (++binned % per === 0 ? `Pass ${pass + 1}: every item is in the bucket of its ${digitName[pass]} digit.` : null),
          gather: (_, c) => `After pass ${++pass}: ${c.values.join(', ')}, sorted by the ${digitName.slice(0, pass).reverse().join(' and ')} digit${pass > 1 ? 's' : ''}.`,
          done: e => `Sorted: ${e.values.join(', ')}.`,
        },
      };
    },
  });
});
