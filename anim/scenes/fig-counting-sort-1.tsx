// Counting sort with chains on the keys 3, 1, 3, 0, 1 of the note's figure (notes/cs/sorting/counting-sort).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-counting-sort-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, view: {buckets: ['0', '1', '2', '3'], bucketDepth: 2},
    intro: 'Each item joins the chain of its key, in input order; then the chains are read from key 0 upwards.',
    beats: events => {
      const last = events.filter(e => e.t === 'bucket').length;
      let n = 0;
      return {
        lines: {bucket: 'append $A[i]$', gather: 'append the items of'},
        say: {
          bucket: (e, c) => `${c.values[e.i]} has key ${e.b}: it joins the chain of key ${e.b}, behind earlier items with that key.`,
          gather: () => 'Read the chains from key 0 upwards: items with equal keys come out in input order.',
          done: e => `Sorted by key: ${e.values.join(', ')}; 3a is still before 3c, 1b before 1e.`,
        },
        key: {
          bucket: () => (++n === last ? 'Every item is in its chain: 3a, 3c and 1b, 1e wait in input order.' : null),
          gather: () => 'The chains are read from key 0 to key 3.',
          done: e => `Sorted: ${e.values.join(', ')}. Equal keys kept their order: the sort is stable.`,
        },
      };
    },
  });
});
