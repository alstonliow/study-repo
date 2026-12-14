// Search for 8 in the skip list of fig-skip-lists-1.
import {makeScene2D} from '@motion-canvas/2d';
import {FS} from '../src/lib/theme';
import {pointerScene} from '../src/lib/scenes/pointer';
import algorithm, {example} from './fig-skip-lists-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* pointerScene(view, {
    algorithm, input: example, vars: ['x'], trail: true, view: {keyW: 72, keyH: 56, fontSize: FS.body},
    intro: 'Four lists, each a sparser copy of the one below. To find 8, start at the sentinel of the top list.',
    beats: () => {
      let downs = 0;
      return {
        lines: {
          build: '^Input', op: '^Input', var: '^Input',
          visit: '^$p\\gets$ the sentinel',
          test: 'is not none',
          follow: e => (e.from.split('@')[0] === e.to.split('@')[0] ? '^$p\\gets p.\\mathrm{down}$' : '^$p\\gets p.\\mathrm{next}$'),
          found: 'return $p$',
          done: 'return $p$',
        },
        say: {
          op: () => 'search(8).',
          var: () => 'x = 8.',
          visit: () => 'p is the sentinel of the top list, L3.',
          follow: e => (e.from.split('@')[0] === e.to.split('@')[0] ? `Down to L${e.to.split('@')[1]}: the next key is too large here.` : `p moves right to ${e.to.split('@')[0]}.`),
          found: () => 'p is in L0: it holds 8, the key searched for.',
        },
        key: {
          visit: () => 'Start at the top sentinel; p walks right while the next key is at most 8.',
          follow: e => {
            const down = e.from.split('@')[0] === e.to.split('@')[0];
            if (down && ++downs === 1) return 'On L3, 6 is the last key at most 8: go down.';
            if (down && e.to === '6@0') return 'On L1 the next key, 9, is too large: down to L0, with 6 as the node before 8.';
            return null;
          },
          found: () => 'One step right on L0 reaches 8: 5 moves in all, never more than a few per list.',
        },
      };
    },
  });
});
