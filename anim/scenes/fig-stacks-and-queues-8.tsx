// Sliding window maximum with a monotonic queue: A = 1 3 -1 -3 5 3 6 7, k = 3.
import {makeScene2D} from '@motion-canvas/2d';
import {monoScene} from '../src/lib/scenes/seq-mono';
import algorithm, {example} from './fig-stacks-and-queues-8.algo.ts';

const A_ = example.A;

export default makeScene2D(function* (view) {
  yield* monoScene(view, {
    algorithm, input: example, kind: 'queue', frame: {title: 'Sliding window maximum'},
    intro: 'A window of width 3 slides right. The deque keeps the indices that can still be a maximum, values decreasing from front to back.',
    beats: () => ({
      lines: {
        init: '$Q\\gets$ empty deque', visit: 'for $i=1$ to $n$', test: 'while $Q$ is not empty', pop: e => (e.end === 'back' ? 'pop from the back of' : 'pop from the front of'),
        push: 'push $i$ at the back', expire: 'if $\\mathrm{front}(Q)\\le i-k$', out: ['if $i\\ge k$', 'output $A['], done: 'output $A[',
      },
      say: {
        test: e => (e.j ? `A[${e.j}] = ${A_[e.j - 1]} ≤ A[${e.i}] = ${A_[e.i - 1]}? ${e.yes ? 'Yes: it can never be a maximum, pop it.' : 'No: keep it.'}` : 'The deque is empty.'),
        pop: e => (e.end === 'back' ? `${e.j} leaves from the back: ${e.i} is at least as large and later.` : `${e.j} slid out of the window.`),
        expire: e => (e.yes ? `Front ${e.j} ≤ ${e.i} − 3: it left the window.` : `Front ${e.j} is inside the window.`),
        out: e => `The front is index ${e.front}: the maximum of the window is ${e.value}.`,
      },
      key: {
        out: e => (e.i === 3 ? 'First full window 1 3 −1: the front of Q is index 2, so the maximum is 3.'
          : e.i === 5 ? '5 popped every smaller index from the back: Q holds only 5, and 5 is the window maximum.'
          : e.i === 8 ? 'Q = [8]: the output row max is 3 3 5 5 6 7, one answer per window.' : null),
        pop: e => (e.i === 2 ? '3 ≥ 1: index 1 can never be a maximum again, so it leaves from the back.' : null),
        done: () => 'Each index entered the deque once and left at most once: O(n) for all windows.',
      },
    }),
  });
});
