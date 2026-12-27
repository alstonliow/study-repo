// Subarrays with sum 5 in the array of notes/cs/algorithm-patterns/prefix-sums; the second row is the table of prefix sums seen.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-prefix-sums-3.algo.ts';

export default makeScene2D(function* (view) {
  const {t} = example;
  yield* arrayScene(view, {
    algorithm, input: example, values: example.A, label: 'A', view: {indices: 1}, out: {label: 'S', values: Array(example.A.length + 1).fill(null), indices: 0},
    vars: ['s', 'ans'], pointers: [['j', 'current']],
    intro: `A subarray sums to ${t} when two prefix sums differ by ${t}: keep the prefix sums seen so far and look up s − ${t}.`,
    beats: () => {
      let hit = 0;
      return {
        lines: {out: e => (e.i === 0 ? '$cnt[0]\\gets1$' : '$cnt[s]\\gets cnt[s]+1$'), pick: ['$s\\gets s+A[j]$', '$ans\\gets ans+cnt[s-t]$'], final: 'return'},
        say: {
          out: (e, c) => (e.i === 0 ? 'The empty prefix, with sum 0, is in the table once.' : `S${e.i} = ${e.value} joins the table.`),
          pick: (e, c) => {
            const s = Number(c.vars.s);
            const h = Number(c.vars.ans);
            return `s = ${s}; look for ${s} − ${t} = ${s - t} among the earlier prefix sums${h > 0 ? ` (answer so far ${h})` : ''}.`;
          },
          final: (_e, c) => `${c.vars.ans} subarrays sum to ${t}: A[3..4] and A[5..5].`,
        },
        key: {
          pick: (e, c) => (Number(c.vars.ans) > hit && ++hit ? `s − 5 = ${Number(c.vars.s) - t} was seen: ${hit === 1 ? 'A[3..4] = 4 + 1' : 'A[5..5] = 5'} sums to 5.` : null),
          final: () => 'Two subarrays sum to 5, found in one pass with a table lookup per step.',
        },
        slow: {pick: (_e, c) => Number(c.vars.ans) > hit},
      };
    },
  });
});
