// Cartesian tree of A = [8, 7, 2, 8, 6, 9, 4, 5] (exm-cartesian-trees-1) built left to right with a stack: the tree stands over its array,
// a node that arrives takes the popped subtree on its left and goes under the new spine top, the stack column beside shows the spine.
import {makeScene2D} from '@motion-canvas/2d';
import {cartScene} from '../src/lib/scenes/rangeq';
import type {CartEvent} from './fig-cartesian-trees-2.algo.ts';
import algorithm, {example} from './fig-cartesian-trees-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* cartScene(view, {
    algorithm, input: example,
    intro: 'Each value pops the larger values off the stack and adopts them as its left subtree.',
    beats: events => {
      const at = (t: CartEvent['t'], i: number) => events.find(e => e.t === t && 'i' in e && e.i === i)!;
      const keys = new Map<CartEvent, string>([
        [at('push', 3), 'The stack S holds positions: the right spine of the tree built so far, root at the bottom. Tree, array and stack are three views of one state.'],
        [at('right', 2), '2 is smaller than the only value on S: 7 is popped and hangs on the left of 2. S is empty, so 2 is the root.'],
        [at('right', 4), '6 pops 8. The popped 8 hangs on the left of 6, and 6 takes the place of 8 as the right child of 2.'],
        [at('left', 6), '4 pops 9 and then 6. The last popped, 6, is the root of the subtree that now hangs on the left of 4.'],
        [at('right', 6), '4 takes the place of 6 as the right child of 2; the subtree of 6, with 8 and 9, moved down one level.'],
        [events[events.length - 1], 'The bottom of the stack is the root. The tree is the Cartesian tree of the array, in one pass.'],
      ]);
      const key = (e: CartEvent) => keys.get(e) ?? null;
      return {
        lines: {
          init: '#1', next: ['#2', '#3'], test: '#4', pop: '#5', left: '#7', right: e => (e.top === null ? '#8' : '#9'), push: '#11', done: '#13',
        },
        key: {init: key, next: key, test: key, pop: key, left: key, right: key, push: key, done: key},
        slow: {init: e => keys.has(e), left: e => keys.has(e), right: e => keys.has(e), done: e => keys.has(e)},
      };
    },
  });
});
