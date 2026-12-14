// Increment a binary counter: eight increments of a 4-bit counter; the trailing 1s reset, the next 0 set.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-amortized-analysis-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: [0, 0, 0, 0, 0, 0], vars: ['value', 'flips'], pointers: [['i', 'frontier']],
    frame: {title: 'Increment a binary counter'},
    intro: 'A 6-bit counter, bit 0 on the left. Increment it eight times and count the bit flips.',
    beats: () => {
      let sets = 0;
      return {
        lines: {write: e => (e.value === 0 ? 'b_i\\gets0' : '^$b_i\\gets1$'), done: '^$b_i\\gets1$'},
        say: {
          write: (e, c) => (e.value === 0 ? `Bit ${e.i} is 1: reset it to 0 and carry on to bit ${e.i + 1}.` : `Bit ${e.i} is 0: set it to 1. This increment is finished.`),
          done: () => 'The counter holds 8: only bit 3 is set.',
        },
        key: {
          write: e => {
            if (e.value !== 1) return null;
            sets++;
            return sets === 4 ? 'The fourth increment, 3 to 4: bits 0 and 1 are reset, bit 2 is set, three flips.' : sets === 8 ? 'The eighth increment, 7 to 8: bits 0, 1 and 2 are reset, bit 3 is set, four flips.' : null;
          },
          done: () => 'Eight increments flipped 15 bits in all, less than 2 · 8: amortized, an increment flips at most 2 bits.',
        },
      };
    },
  });
});
