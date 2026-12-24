// Minimum and maximum in pairs on the seven numbers of notes/cs/selection/minimum-and-maximum.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-minimum-and-maximum-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, view: {indices: 1}, badge: true, vars: ['m', 'M', 'cmp'],
    pointers: [['m', 'update'], ['M', 'frontier', 'above']],
    intro: 'Take the numbers two at a time: one comparison inside the pair, then only its smaller can lower m and only its larger can raise M.',
    beats: () => {
      let pair = 0, lows = 0;
      return {
        lines: {
          pick: '$m\\gets A[1]$',
          compare: (e) => (e.op === '<' && e.j === e.i + 1
            ? ['$x\\gets\\min(A[i],A[i+1])$', '$y\\gets\\max(A[i],A[i+1])$']
            : e.op === '<' ? ['$x<m$', e.result ? '$m\\gets x$' : '$x<m$'] : ['$y>M$', e.result ? '$M\\gets y$' : '$y>M$']),
          final: 'return',
        },
        say: {
          pick: (e, c) => `n = 7 is odd: m = M = ${c.values[e.i]}, and the other six numbers form three pairs.`,
          compare: (e, c) => (e.j === e.i + 1 && e.op === '<'
            ? `Compare the pair ${c.values[e.i]} and ${c.values[e.j]}: the ${e.result ? 'first' : 'second'} is smaller (comparison ${c.vars.cmp}).`
            : e.op === '<' ? `${c.values[e.i]} against the minimum ${c.values[e.j]}: ${e.result ? 'a new minimum' : 'no change'} (comparison ${c.vars.cmp}).`
              : `${c.values[e.i]} against the maximum ${c.values[e.j]}: ${e.result ? 'a new maximum' : 'no change'} (comparison ${c.vars.cmp}).`),
          final: (_e, c) => `Minimum ${c.vars.m}, maximum ${c.vars.M}, after ${c.vars.cmp} comparisons instead of 12.`,
        },
        key: {
          compare: (e, c) => {
            if (e.j === e.i + 1 && e.op === '<') return ++pair === 1 ? 'Pair (9, 2): one comparison tells which can be the minimum and which the maximum.' : null;
            if (e.op === '<' && e.result && ++lows === 2) return '1 < 2: the last pair lowers the minimum to 1.';
            return null;
          },
          final: () => 'Minimum 1 and maximum 9 after 9 comparisons; two separate scans take 12.',
        },
      };
    },
  });
});
