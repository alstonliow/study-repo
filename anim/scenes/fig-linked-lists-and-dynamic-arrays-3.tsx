// Array sequence insert_at and delete_at: a new array each time, every item copied, the later ones shifted by one slot.
import {makeScene2D} from '@motion-canvas/2d';
import {memoryScene} from '../src/lib/scenes/memory';
import algorithm, {example, WORDS} from './fig-linked-lists-and-dynamic-arrays-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* memoryScene(view, {
    algorithm, input: example, words: WORDS, cols: 8, vars: ['n'], frame: {title: 'Array sequence insert_at, delete_at'},
    intro: 'An array of length 4. An array cannot grow in place: each change allocates a new array and copies.',
    beats: events => {
      const first = events.findIndex(e => e.t === 'op');
      const quiet = (e: object) => events.indexOf(e as never) < first;
      const opOf = new Map<object, {op: string; i: number}>();
      let cur = {op: '', i: 0};
      events.forEach(e => {
        if (e.t === 'op') cur = {op: e.op.op, i: Number(e.op.args[0])};
        opOf.set(e, cur);
      });
      const ins = (e: object) => opOf.get(e)?.op === 'insert_at';
      // a copy lands in slot j of the new array (its block is the top row or the bottom row): before the index i, or after it
      const before = (e: {at: number}) => (e.at >= 16 ? e.at - 16 : e.at) < opOf.get(e)!.i;
      let copies = 0, frees = 0;
      return {
        lines: {
          op: e => (e.op.op === 'insert_at' ? 'insert_at$(i,x)$' : 'delete_at$(i)$'),
          read: 'x\\gets A[i]',
          alloc: e => (quiet(e) ? '^Input' : ins(e) ? 'new array of length $n+1$' : 'x\\gets A[i]'),
          write: e => (quiet(e) ? '^Input' : e.from === undefined ? 'B[i]\\gets x' : ins(e) ? (before(e) ? 'B[j]\\gets A[j]#1' : 'B[j+1]\\gets A[j]') : before(e) ? 'B[j]\\gets A[j]#2' : 'B[j-1]\\gets A[j]'),
          point: e => (quiet(e) ? '^Input' : ins(e) ? 'free $A$; $A\\gets B$; $n\\gets n+1' : 'free $A$; $A\\gets B$; $n\\gets n-1'),
          var: e => (quiet(e) ? '^Input' : ins(e) ? 'free $A$; $A\\gets B$; $n\\gets n+1' : 'free $A$; $A\\gets B$; $n\\gets n-1'),
          free: e => (ins(e) ? 'free $A$; $A\\gets B$; $n\\gets n+1' : 'free $A$; $A\\gets B$; $n\\gets n-1'),
          done: '^return',
        },
        say: {
          alloc: (e, c) => (quiet(e) ? '' : `Allocate a new array of ${e.n} words.`),
          write: (e, c) => (e.from === undefined ? (quiet(e) ? '' : `Store ${e.value} in the new slot.`) : `Copy ${c.view.value(e.from)} from ${c.view.addr(e.from)} to ${c.view.addr(e.at)}.`),
          point: e => (quiet(e) ? '' : 'A now holds the address of the new array: the arrow swings.'),
          var: e => (quiet(e) ? '' : `n = ${e.value}.`),
          read: (e, c) => `x = A[i] = ${c.view.value(e.at)}, the item to remove.`,
          free: () => 'The old array is no longer used: free it.',
          done: () => 'delete_at returns x.',
        },
        key: {
          write: e => {
            if (e.from === undefined || quiet(e)) return e.from === undefined && !quiet(e) ? 'The new item goes into slot 1; the items from slot 1 on will be copied one slot to the right.' : null;
            return ++copies === 4 ? 'All four old items are copied; the last three one slot to the right of where they were.' : null;
          },
          free: () => (++frees === 1 ? 'A holds the new array of 5; the old one is freed. Every insertion costs Θ(n): n items are copied.' : null),
          done: () => 'The delete copied the other four items into an array of length 4: every change costs Θ(n).',
        },
      };
    },
  });
});
