// Queue on a singly linked list: enqueue 4, 7, 2, then three dequeues; the last empties it.
import {makeScene2D} from '@motion-canvas/2d';
import {FS} from '../src/lib/theme';
import {pointerScene} from '../src/lib/scenes/pointer';
import algorithm, {example} from './fig-stacks-and-queues-6.algo.ts';

export default makeScene2D(function* (view) {
  yield* pointerScene(view, {
    algorithm, input: example, vars: ['x'], view: {keyW: 128, keyH: 88, fontSize: FS.big, colW: 232, rowH: 252},
    intro: 'A queue is a singly linked list with a head pointer at the front and a tail pointer at the back. Both are none when it is empty.',
    beats: () => {
      let enq = 0, deq = 0, tests = 0, cur = '';
      return {
        lines: {
          build: '^Input: Singly linked',
        op: e => ((cur = e.op.op), (tests = 0), e.op.op === 'enqueue' ? '^enqueue' : '^dequeue'),
          test: e => (cur === 'enqueue' ? 'if $\\mathrm{tail}$ is none' : ++tests === 1 ? 'if $\\mathrm{head}$ is none#1' : 'if $\\mathrm{head}$ is none#2'),
          shape: e => (e.how === 'make' ? 'new node'
            : cur === 'enqueue' ? (e.how === 'swing' && e.at === 'head' ? '\\mathrm{head}\\gets N' : e.how === 'link' ? '\\mathrm{tail}.\\mathrm{next}\\gets N' : '^$\\mathrm{tail}\\gets N$')
            : e.how === 'swing' && e.at === 'tail' ? '^$\\mathrm{tail}\\gets$ none' : 'x\\gets\\mathrm{head}.\\mathrm{item}'),
          var: 'x\\gets\\mathrm{head}.\\mathrm{item}',
          done: '^return $x$',
        },
        say: {
          op: e => `${e.op.op}${e.op.args.length ? `(${e.op.args[0]})` : '()'}.`,
          shape: e => (e.how === 'make' ? 'A new node N holds the item; it points at nothing.'
            : e.how === 'link' ? 'tail.next is set to N: the old last node points at N.'
            : e.how === 'delete' ? 'The old first node is unreachable: it drops out.'
            : e.at === 'head' && cur === 'enqueue' ? 'The queue was empty: head is set to N.'
            : e.at === 'head' ? 'head moves on to head.next.'
            : cur === 'enqueue' ? 'tail is set to N: it swings to the new last node.' : 'The queue is empty: tail returns to none.'),
          var: e => `The item ${e.value} is kept as x to return.`,
        },
        key: {
          shape: e => {
            if (e.how === 'swing' && e.at === 'head' && cur === 'enqueue') return 'enqueue(4) on an empty queue: head and tail both point at the one node N.';
            if (e.how === 'swing' && e.at === 'tail' && cur === 'enqueue') return ++enq === 3 ? 'After three enqueues: 4, 7, 2. Each took two pointer writes, at the tail only.' : null;
            if (e.how === 'swing' && e.at === 'head') return ++deq === 1 ? 'dequeue: head moves on, and the front node is gone. Only the front changed.' : null;
            if (e.how === 'swing' && e.at === 'tail') return 'The last dequeue empties the queue: head is none, so tail must return to none too.';
            return null;
          },
          done: () => 'The queue is empty again: head and tail are none. Every operation took O(1) time.',
        },
      };
    },
  });
});
