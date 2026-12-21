// Pair with a given sum on the sorted array of notes/cs/algorithm-patterns/two-pointers, target 10.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-two-pointers-2.algo.ts';

export default makeScene2D(function* (view) {
  const {t} = example;
  yield* arrayScene(view, {
    algorithm, input: example, values: example.A, view: {indices: 1}, vars: ['sum'], pointers: [['ℓ', 'current'], ['r', 'current']],
    intro: `Look for two entries with sum ${t}: start at both ends and let the sum decide which end to drop.`,
    beats: () => {
      let n = 0;
      return {
        lines: {
          range: 'while $\\ell<r$',
          compare: e => (e.op === '=' ? ['$A[\\ell]+A[r]=t$', 'return $(\\ell,r)$'] : e.op === '<' ? ['$A[\\ell]+A[r]<t$', '$\\ell\\gets\\ell+1$'] : ['$A[\\ell]+A[r]<t$', '$r\\gets r-1$']),
        },
        say: {
          range: e => `Every pair that sums to ${t} lies inside A[${e.lo + 1}..${e.hi + 1}].`,
          compare: (e, c) => {
            const s = Number(c.vars.sum);
            return e.op === '=' ? `${c.values[e.i]} + ${c.values[e.j]} = ${s} = ${t}: found.`
              : e.op === '<' ? `${c.values[e.i]} + ${c.values[e.j]} = ${s} < ${t}: ${c.values[e.i]} is too small for every partner left, drop it.`
                : `${c.values[e.i]} + ${c.values[e.j]} = ${s} > ${t}: ${c.values[e.j]} is too large for every partner left, drop it.`;
          },
          final: () => 'The pair is found after one pass; each step moved one pointer.',
          done: () => '',
        },
        key: {
          compare: e => (++n === 1 ? '1 + 11 = 12 > 10: 11 is too big for any partner, so r moves left.'
            : n === 3 ? '3 + 8 = 11 > 10: 8 is dropped; each step discards one end.' : e.op === '=' ? '4 + 6 = 10: the pair is found; at most n − 1 steps were needed.' : null),
        },
      };
    },
  });
});
