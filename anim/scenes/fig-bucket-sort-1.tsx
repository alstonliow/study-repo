// Bucket sort of the ten numbers of notes/cs/sorting/bucket-sort.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-bucket-sort-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example,
    view: {buckets: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], bucketDepth: 3, narrow: true, indices: 1},
    intro: 'The tenth part of [0, 1) that a number falls in is its bucket: spread the numbers out, sort each small bucket, read them in order.',
    beats: events => {
      const last = events.filter(e => e.t === 'bucket').length;
      let n = 0, sorted = 0;
      return {
        lines: {bucket: 'append $a_j$', sorttray: 'sort $B_i$ by insertion sort', gather: 'joined in this order'},
        say: {
          bucket: (e, c) => `${c.values[e.i]} has first digit ${e.b}: it joins bucket ${e.b}, on top of the earlier numbers there.`,
          sorttray: e => `Bucket ${e.b} holds ${e.order.length} numbers: insertion sort puts them in order.`,
          gather: () => 'Read the buckets from 0 to 9, each bottom to top.',
          done: e => `Sorted: ${e.values.join(' ')}.`,
        },
        key: {
          bucket: () => (++n === last ? 'All ten numbers are in their buckets; the buckets hold 2, 3, 1, 1, 2 and 1 numbers.' : null),
          sorttray: () => (++sorted === 1 ? 'Each small bucket is sorted separately, here B₁ = .12, .17.' : null),
          done: () => 'The buckets read in order give the sorted list; the work is proportional to the squared bucket sizes, 20 here.',
        },
      };
    },
  });
});
