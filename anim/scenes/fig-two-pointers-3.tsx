// Container with most water on the heights of notes/cs/algorithm-patterns/two-pointers.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-two-pointers-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, view: {indices: 1, bars: true}, vars: ['area', 'best'], pointers: [['ℓ', 'current'], ['r', 'current']],
    intro: 'The water between two lines is their distance times the shorter height: scan from both ends and always drop the shorter line.',
    beats: () => {
      let n = 0;
      return {
        lines: {range: 'while $\\ell<r$', compare: e => ['(r-\\ell)\\min', e.result ? '$\\ell\\gets\\ell+1$' : '$r\\gets r-1$']},
        say: {
          range: (e, c) => (e.lo > e.hi ? 'The pointers have met: nothing is left to try.' : `Lines ${e.lo + 1} and ${e.hi + 1}: width ${e.hi - e.lo}.`),
          compare: (e, c) => `Heights ${c.values[e.i]} and ${c.values[e.j]}: area ${c.vars.area}, best ${c.vars.best}. The ${e.result ? 'left' : 'right'} line is no taller: drop it.`,
          final: (e, c) => `The best container has area ${c.vars.best}, between lines ${e.i[0] + 1} and ${e.i[1] + 1}.`,
        },
        key: {
          compare: () => (++n === 1 ? 'Lines 1 and 6: area 5 × 2 = 10. The left line is shorter, so it is dropped.' : n === 2 ? 'Lines 2 and 6: 4 × 4 = 16 is the best container; the right line is shorter.' : null),
          final: () => 'The scan ends with best = 16 between lines 2 and 6, after five steps.',
        },
      };
    },
  });
});
