// Dynamic array insert_last: five appends, the block doubling at 1, 2 and 4.
import {makeScene2D} from '@motion-canvas/2d';
import {memoryScene} from '../src/lib/scenes/memory';
import algorithm, {example, WORDS} from './fig-dynamic-arrays-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* memoryScene(view, {
    algorithm, input: example, words: WORDS, cols: 8, vars: ['n', 'm'],
    intro: 'Append 1, 2, 3, 4, 5 to an empty array. When it is full, a block twice as long takes its place.',
    beats: () => {
      let inserts = 0, copies = 0, frees = 0;
      return {
        lines: {
          op: '^Input',
          test: 'if $n=m$',
          alloc: e => (e.id === 'A' ? '^Input' : 'new static array'),
          write: e => (e.value === undefined ? 'copy $A[0..n-1]' : 'A[n]\\gets x'),
          point: e => (e.to === null ? '^Input' : 'copy $A[0..n-1]'),
          var: e => (e.name === 'n' ? 'A[n]\\gets x' : 'copy $A[0..n-1]'),
          free: 'copy $A[0..n-1]',
        },
        say: {
          op: e => `insert_last(${e.op.args[0]}).`,
          test: e => (e.yes ? `n = ${e.text.split(', ')[0].slice(4)} equals m: the array is full.` : `n < m: there is room.`),
          alloc: e => (e.id === 'A' ? 'A is a variable: one word that holds the address of the array.' : `Allocate a block of ${e.n} word${e.n > 1 ? 's' : ''}, twice the old length.`),
          point: e => (e.to === null ? 'There is no array yet: A holds 0x0.' : 'A now holds the address of the new block: the arrow swings.'),
          free: () => 'The old block is no longer used: free it.',
        },
        key: {
          test: e => (e.yes && ++inserts === 1 ? 'n = m = 0: there is no room at all, so the first insert allocates a block of one word.' : null),
          free: () => (++frees === 2 ? 'After the second doubling: two items copied, A points to the block of 4, the old one is free.' : null),
          write: e => {
            if (e.from !== undefined) return ++copies === 7 ? 'The last doubling copied four items: 1 + 2 + 4 = 7 copies for five appends.' : null;
            return e.value === 4 ? 'Item 4 needs no copy: n = 3 < m = 4, one write.' : null;
          },
          done: () => 'Five items in a block of 8: 7 copies < 2 · 5, so insert_last is O(1) amortized.',
        },
      };
    },
  });
});
