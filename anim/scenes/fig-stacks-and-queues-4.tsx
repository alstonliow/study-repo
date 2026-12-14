// Queue on a circular buffer of 12 slots: items in slots 6..10, three enqueues (the free slot wraps), a dequeue.
import {makeScene2D} from '@motion-canvas/2d';
import {seqScene} from '../src/lib/scenes/seq';
import algorithm, {example} from './fig-stacks-and-queues-4.algo.ts';

export default makeScene2D(function* (view) {
  yield* seqScene(view, {
    algorithm, input: example, frame: {title: 'Queue on a circular buffer'}, kind: 'queue',
    intro: 'Five items sit in slots 6 to 10: head = 6, n = 5. The next free slot is (head + n) mod m.',
    beats: () => {
      let ops = 0;
      return {
        lines: {
          op: e => (e.op.op === 'enqueue' ? 'enqueue$(x)$:' : 'dequeue$()$:'),
          test: e => (e.what === 'full' ? 'if $n=m$' : 'if $n=0$'),
          push: 'Q[(\\mathit{head}+n)\\bmod m]\\gets x',
          pop: ['x\\gets Q[\\mathit{head}]', '^return $x$'],
        },
        say: {
          op: e => `${e.op.op}${e.op.args.length ? `(${e.op.args[0]})` : '()'}.`,
          test: e => (e.what === 'full' ? `n = ${e.n}, m = 12: room left.` : `n = ${e.n}: the queue has an item.`),
          push: e => `${e.value} goes to slot ${e.slot}; n = ${e.n}, and the free slot is now ${e.tail}.`,
          pop: e => `${e.value} leaves slot ${e.slot}; head = ${e.head}, n = ${e.n}.`,
        },
        key: {
          op: () => (++ops === 1 ? 'The free slot is (6 + 5) mod 12 = 11, the last slot of the buffer.' : null),
          push: e => (e.value === 17 ? '17 fills slot 11. The free slot wraps from 11 to 0, not to a slot 12.'
            : e.value === 3 ? 'free = (6 + 6) mod 12 = 0: 3 lands in slot 0, before head in memory but last in the queue.'
            : 'n = 8 of 12: the items run from slot 6 round to slot 1. head never moved.'),
          pop: () => '15 leaves from the head: head = 7, n = 7. No item moved.',
          done: () => 'Four operations, no item copied: only head and n changed.',
        },
      };
    },
  });
});
