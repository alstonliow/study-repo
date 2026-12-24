// Fenwick tree of a = (5, 2, 9, −3, 5, 20, 10, −8) (exm-fenwick-tree-1): the blocks T[i] stand over the array as bars of height one level per
// power of two; prefix(7) takes the blocks T[7], T[6], T[4] (the index loses its lowest set bit), add(3, 4) updates T[3], T[4], T[8].
import {makeScene2D} from '@motion-canvas/2d';
import {fenScene} from '../src/lib/scenes/rangeq';
import type {FenEvent} from './fig-fenwick-trees-2.algo.ts';
import algorithm, {example} from './fig-fenwick-trees-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* fenScene(view, {
    algorithm, input: example,
    intro: 'Query a prefix by jumping down the index; update an entry by jumping up it.',
    beats: events => {
      const take = (i: number) => events.find(e => e.t === 'take' && e.i === i)!;
      const bump = (i: number) => events.find(e => e.t === 'bump' && e.i === i)!;
      const keys = new Map<FenEvent, string>([
        [events.find(e => e.t === 'call')!, 'T[i] is the sum of the block of length low(i) that ends at i: T[8] is the total, T[6] is a5 + a6.'],
        [take(7), 'prefix(7): i = 7 is 111 in binary. Its lowest set bit is 1, so T[7] = 10 is the block of one entry; clearing the bit gives 6.'],
        [take(6), 'i = 6 is 110: the lowest set bit is 2, T[6] = 25 covers a5 and a6. The next index is 4.'],
        [take(4), 'i = 4 is 100: T[4] = 13 covers a1 to a4. Clearing the last bit gives 0, the loop ends.'],
        [events.find(e => e.t === 'return')!, 'The blocks T[4], T[6], T[7] tile positions 1 to 7 without overlap: 13 + 25 + 10 = 48.'],
        [events.find(e => e.t === 'call' && e.op === 'add')!, 'add(3, 4): a3 grows by 4. Every block that contains position 3 has to grow by 4 as well.'],
        [bump(4), 'Adding the lowest set bit moves from 3 to 4, the next block over position 3: T[4] covers a1 to a4.'],
        [events[events.length - 1], 'T[3], T[4] and T[8] changed, and nothing else: the blocks that contain position 3, found in at most log n steps.'],
      ]);
      const key = (e: FenEvent) => keys.get(e) ?? null;
      const slow = (e: FenEvent) => keys.has(e);
      return {
        lines: {
          build: '^Input', call: e => (e.op === 'prefix' ? '#1' : '#8'), init: '#2', test: e => (e.op === 'prefix' ? '#3' : '#9'),
          take: '#4', bump: '#10', return: '#6', done: '#11',
        },
        key: {build: key, call: key, take: key, bump: key, return: key, done: key},
        slow: {build: slow, call: slow, take: slow, bump: slow, return: slow, done: slow},
      };
    },
  });
});
