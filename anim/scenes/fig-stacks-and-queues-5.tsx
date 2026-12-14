// Deque on a circular buffer of 6 slots: push_front wraps head back to slot 5.
import {makeScene2D} from '@motion-canvas/2d';
import {seqScene} from '../src/lib/scenes/seq';
import algorithm, {example} from './fig-stacks-and-queues-5.algo.ts';

export default makeScene2D(function* (view) {
  yield* seqScene(view, {
    algorithm, input: example, frame: {title: 'Deque on a circular buffer'}, kind: 'deque', procedures: [[1, 5], [6, 10], [11, 16], [17, 22]],
    intro: 'An empty buffer of 6 slots: head = 0, n = 0. Both ends take items in and out.',
    beats: () => {
      let pushes = 0, cur = '';
      return {
        lines: {
          op: e => ((cur = e.op.op), `${e.op.op}${e.op.op.startsWith('push') ? '$(x)$' : '$()$'}:`),
          test: () => ({push_front: 'if $n=m$#1', push_back: 'if $n=m$#2', pop_front: 'if $n=0$#1', pop_back: 'if $n=0$#2'})[cur]!,
          push: e => (e.end === 'front' ? '\\mathit{head}\\gets(\\mathit{head}-1)\\bmod m' : 'D[(\\mathit{head}+n)\\bmod m]\\gets x'),
          pop: e => (e.end === 'front' ? ['x\\gets D[\\mathit{head}]', '^return $x$'] : ['^$n\\gets n-1$', 'return $D[(']),
        },
        say: {
          op: e => `${e.op.op}${e.op.args.length ? `(${e.op.args[0]})` : '()'}.`,
          test: e => (e.what === 'full' ? `n = ${e.n}, m = 6: room left.` : `n = ${e.n}: there is an item.`),
          push: e => `${e.value} goes to slot ${e.slot}; head = ${e.head}, n = ${e.n}.`,
          pop: e => `${e.value} leaves slot ${e.slot}; head = ${e.head}, n = ${e.n}.`,
        },
        key: {
          push: e => (e.end === 'back' ? (++pushes === 2 ? 'Two items in slots 0 and 1: head = 0, n = 2, the free slot is 2.' : null)
            : 'push_front: head = (0 − 1) mod 6 = 5, so 3 goes to slot 5. head wrapped backwards past slot 0.'),
          pop: e => (e.end === 'back' ? '8 leaves from the back: only n shrinks, head stays at 5.'
            : '3 leaves from the front: head = (5 + 1) mod 6 = 0, back on slot 0.'),
          done: () => 'One item left, 5 in slot 0: head = 0, n = 1.',
        },
      };
    },
  });
});

