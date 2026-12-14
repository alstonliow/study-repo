// Table insert and delete: a table of 4 doubles to 8 on an insertion into a full table and halves back on a deletion.
import {makeScene2D} from '@motion-canvas/2d';
import {memoryScene} from '../src/lib/scenes/memory';
import algorithm, {example, WORDS} from './fig-amortized-analysis-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* memoryScene(view, {
    algorithm, input: example, words: WORDS, cols: 8, vars: ['n', 'm'], frame: {title: 'Table doubling and halving'},
    intro: 'A table of 4 words holds 3 items. Insert two items, then delete three; the length of the table is on its border.',
    beats: events => {
      const first = events.findIndex(e => e.t === 'op');
      const inDelete = new Map<object, boolean>();
      let del = false;
      events.forEach((e, i) => {
        if (e.t === 'op') del = e.op.op === 'delete';
        inDelete.set(e, i >= first && del);
      });
      const quiet = (e: object) => events.indexOf(e as never) < first;
      const COPY = (e: object) => (inDelete.get(e) ? 'size $m/2$' : 'size $\\max\\{1,2m\\}$');
      let frees = 0, tests = 0;
      return {
        lines: {
          op: e => (e.op.op === 'insert' ? 'insert$(x)$' : 'delete$()$'),
          test: e => (inDelete.get(e) ? 'if $m>1$' : 'if $n=m$'),
          read: 'remove an item',
          drop: 'remove an item',
          alloc: e => (quiet(e) ? 'insert$(x)$' : COPY(e)),
          write: e => (e.from !== undefined ? COPY(e) : quiet(e) ? 'insert$(x)$' : 'store $x$'),
          point: e => (quiet(e) ? 'insert$(x)$' : COPY(e)),
          var: e => (quiet(e) ? 'insert$(x)$' : e.name === 'm' ? COPY(e) : inDelete.get(e) ? 'remove an item' : 'store $x$'),
          free: e => COPY(e),
          done: 'end if#2',
        },
        say: {
          alloc: (e, c) => (quiet(e) ? '' : `Allocate a table of ${e.n} words: ${inDelete.get(e) ? 'half' : 'twice'} the old size.`),
          write: (e, c) => (e.from === undefined ? (quiet(e) ? '' : `Store ${e.value} at ${c.view.addr(e.at)}.`) : `Copy ${c.view.value(e.from)} from ${c.view.addr(e.from)} to ${c.view.addr(e.at)}.`),
          point: e => (quiet(e) ? '' : 'T now holds the address of the new table: the arrow swings.'),
          var: e => (quiet(e) ? '' : `${e.name} = ${e.value}.`),
          free: () => 'The old table is no longer used: free it.',
          done: () => 'Both resizes left the table half full.',
        },
        key: {
          test: e => (++tests === 2 && e.yes ? 'n = m = 4: the table is full, so the insertion first moves everything into a table of 8.' : e.yes && inDelete.get(e) ? 'n = 2 ≤ 8/4: only a quarter of the table is used, so halve it.' : null),
          free: () => (++frees === 1 ? 'The first table is freed. Right after a resize the table is about half full, so many operations come before the next copy.' : 'Back to 4 words, half full: the potential is 0 again, so the copy of 2 items was paid for.'),
          done: () => 'Five operations, two resizes: amortized O(1) per operation.',
        },
      };
    },
  });
});
