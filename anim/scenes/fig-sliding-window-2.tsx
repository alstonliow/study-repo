// The window scan on abcabcbb (notes/cs/algorithm-patterns/sliding-window).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example, letters} from './fig-sliding-window-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, view: {indices: 1}, vars: [...letters.map(a => `c[${a}]`), 'best'], pointers: [['ℓ', 'current'], ['r', 'frontier']],
    intro: 'Grow the window to the right; when the new character is already inside, shrink it from the left until it is not.',
    beats: () => {
      let adds = 0;
      let seen = 0;
      return {
        lines: {
          range: (e) => (e.lo > e.hi ? 'return' : ['$c[s[r]]\\gets c[s[r]]+1$', '$best\\gets\\max']),
          compare: ['while $c[s[r]]>1$', '$c[s[\\ell]]\\gets'],
          final: 'return',
        },
        say: {
          range: (e, c) => {
            const w = c.values.slice(e.lo, e.hi + 1);
            return e.lo > e.hi ? '' : new Set(w).size < w.length ? `Window ${w.join('')}: the new ${c.values[e.hi]} is already inside.` : `Window ${w.join('')}: all different, length ${w.length}; best so far ${c.vars.best}.`;
          },
          compare: (e, c) => `${c.values[e.j]} repeats: drop ${c.values[e.i]} from the left (c[${c.values[e.i]}] goes down).`,
          final: (e, c) => `The longest window without a repeat has length ${c.vars.best}: ${e.i.map(i => c.values[i]).join('')}.`,
        },
        key: {
          range: (e, c) => {
            if (e.lo > e.hi) return null;
            const w = c.values.slice(e.lo, e.hi + 1);
            if (new Set(w).size === w.length && ++adds === 3) return 'After the third character the window abc is all different: length 3.';
            return null;
          },
          compare: () => (++seen === 1 ? 'The second a enters: a repeats, so ℓ moves past the first a.' : null),
          final: () => 'The best window has length 3; r never moved left, and ℓ never moved left either.',
        },
      };
    },
  });
});
