// Dynamic array delete_last: two deletions from a block of 16 words; the second leaves fewer than a quarter in use.
import {makeScene2D} from '@motion-canvas/2d';
import {memoryScene} from '../src/lib/scenes/memory';
import algorithm, {example, WORDS} from './fig-dynamic-arrays-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* memoryScene(view, {
    algorithm, input: example, words: WORDS, cols: 8, vars: ['n', 'm'],
    intro: 'A block of 16 words (its length is written on its border) holds 5 items. Delete from the end; when fewer than a quarter are used, shrink.',
    beats: events => {
      const setup = events.findIndex(e => e.t === 'op');
      const quiet = (e: object) => events.indexOf(e as never) < setup;
      let tests = 0, copies = 0;
      return {
        lines: {
          op: '^Input',
          read: 'x\\gets A[n-1]',
          drop: 'x\\gets A[n-1]',
          test: 'if $n<m/4$',
          alloc: e => (quiet(e) ? '^Input' : 'reallocate'),
          write: e => (e.from === undefined ? '^Input' : 'reallocate'),
          point: e => (quiet(e) ? '^Input' : 'reallocate'),
          var: e => (quiet(e) ? '^Input' : e.name === 'n' ? 'x\\gets A[n-1]' : 'reallocate'),
          free: 'reallocate',
          done: '^return',
        },
        say: {
          alloc: e => (quiet(e) ? '' : `Allocate a block of ${e.n} words: twice the ${e.n / 2} items left, so the array is half full again.`),
          write: (e, c) => (e.from === undefined ? '' : `Copy ${c.view.value(e.from)} from ${c.view.addr(e.from)} to ${c.view.addr(e.at)}.`),
          point: e => (quiet(e) ? '' : 'A now holds the address of the smaller block: the arrow swings.'),
          var: e => (quiet(e) ? '' : `${e.name} = ${e.value}.`),
          read: () => 'x = A[n - 1], the last item.',
          free: () => 'The big block is no longer used: free it.',
          done: () => 'delete_last returns x.',
        },
        key: {
          test: e => (++tests === 1 ? 'n = 4, m = 16: 4 is not below 16/4 = 4, so the array stays as it is.' : e.yes ? 'n = 3 < 16/4 = 4: fewer than a quarter of the block is used, so shrink.' : null),
          write: e => (e.from !== undefined && ++copies === 3 ? 'The three items are copied: the new block has length 2n = 6, half full.' : null),
          free: () => 'The block of 16 is freed. Right after a resize the array is half full, so a long run of deletes or inserts is needed before the next copy.',
          done: () => 'Two deletions, one shrink: the space is O(n) again, and the copy is paid for by the deletions before it.',
        },
      };
    },
  });
});
