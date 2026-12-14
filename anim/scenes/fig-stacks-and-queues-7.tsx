// Monotonic stack, next greater-or-equal element, on 73 74 75 71 69 72 76 73.
import {makeScene2D} from '@motion-canvas/2d';
import {monoScene} from '../src/lib/scenes/seq-mono';
import algorithm, {example} from './fig-stacks-and-queues-7.algo.ts';

export default makeScene2D(function* (view) {
  yield* monoScene(view, {
    algorithm, input: example, kind: 'stack', frame: {title: 'Next greater-or-equal element'},
    intro: 'Scan left to right. The stack holds indices whose values strictly decrease; a larger value pops them and becomes their answer.',
    beats: () => {
      let pops = 0;
      return {
        lines: {
          init: '$S\\gets$ empty stack', visit: 'for $i=1$ to $n$', test: 'while $S$ is not empty', pop: 'pop from $S$', push: 'push $i$ onto $S$',
          none: 'none for every index', done: 'none for every index',
        },
        say: {
          test: e => (e.j ? `A[${e.j}] = ${A_[e.j - 1]} ≤ A[${e.i}] = ${A_[e.i - 1]}? ${e.yes ? 'Yes: pop it.' : 'No: stop.'}` : 'The stack is empty: stop.'),
          pop: e => `${e.j} is popped by ${e.i}: next[${e.j}] = ${e.i}.`,
          push: e => `${e.i} is pushed; the values on the stack still decrease.`,
          none: e => `${e.j} was never popped: no later value is as large, next[${e.j}] = none.`,
        },
        key: {
          pop: e => (++pops === 1 ? 'i = 2: 74 ≥ 73, so 1 is popped and next[1] = 2.' : e.i === 6 && e.j === 4 ? 'i = 6 (72) popped 5 and 4: next[5] = next[4] = 6. It stops at 3, since 75 > 72.' : e.i === 7 && e.j === 3 ? 'i = 7 (76) pops 6 and 3: both have next = 7.' : null),
          push: e => (e.i === 5 ? 'The stack holds 3, 4, 5 with values 75, 71, 69: strictly decreasing from bottom to top.' : null),
          done: () => 'Indices 7 and 8 never got popped: next = none. Each index was pushed once and popped at most once: O(n).',
        },
      };
    },
  });
});
const A_ = [73, 74, 75, 71, 69, 72, 76, 73];
