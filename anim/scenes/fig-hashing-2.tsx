// Hash table with chaining: m = 5, six inserts, find 4, delete 7.
import {makeScene2D} from '@motion-canvas/2d';
import {FS} from '../src/lib/theme';
import {pointerScene} from '../src/lib/scenes/pointer';
import algorithm, {example} from './fig-hashing-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* pointerScene(view, {
    algorithm, input: example, vars: ['x', 'h'], view: {colW: 240, rowH: 72, keyW: 104, fontSize: FS.body},
    intro: 'Five slots, h(k) = k mod 5. A key goes to the end of the chain in its slot.',
    beats: () => {
      let phase = 'insert';
      let inserts = 0;
      const P = (ins: string, fnd: string, del: string) => () => (phase === 'insert' ? ins : phase === 'find' ? fnd : del);
      const walkLine = P('has an item with key', 'return the item', 'remove the item');
      return {
        lines: {
          build: '^insert',
          op: e => ((phase = e.op.op), e.op.op === 'insert' ? '^insert' : e.op.op === 'find' ? '^find' : '^delete'),
          var: walkLine, visit: walkLine, follow: walkLine, test: walkLine,
          found: 'return the item',
          shape: e => (e.how === 'insert' ? 'add $x$ to' : 'remove the item'),
          done: '^delete',
        },
        say: {
          op: e => `${e.op.op}(${e.op.args[0]}).`,
          var: e => (e.name === 'x' ? `The key is ${e.value}.` : `h(x) = ${e.value}: slot ${e.value}.`),
          visit: e => `Look in the chain of slot ${e.id.slice(4)}.`,
          shape: e => (e.how === 'insert' ? `Not in the chain: ${String(e.at).slice(1)} is added at its end.` : '7 is unlinked from its chain.'),
          found: e => (e.id ? '4 is found after two steps along the chain.' : 'Not found.'),
          done: () => 'Each operation walked one chain.',
        },
        slow: {shape: e => e.how === 'delete' || e.at === 'k7' || e.at === 'k15'},
        key: {
          build: () => 'An empty table: five slots, each with an empty chain.',
          shape: e => {
            if (e.how === 'delete') return '7 deleted: its neighbour in the chain, 12, is now the last.';
            if (e.at === 'k7') return '7 also hashes to slot 2: it joins 12 at the end of the chain.';
            return ++inserts === 6 ? 'Six keys in five slots: chains of length 0 to 2; the load factor is 6/5.' : null;
          },
          found: () => 'find(4): slot 4, then 19, then 4: the walk is as long as the chain.',
        },
      };
    },
  });
});
