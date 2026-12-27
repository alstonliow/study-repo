// Prefix sums of the array of notes/cs/algorithm-patterns/prefix-sums, and the range sum A[2..4].
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-prefix-sums-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.A, label: 'A', view: {indices: 1}, out: {label: 'S', values: Array(example.A.length + 1).fill(null), indices: 0}, vars: ['sum'], pointers: [['k', 'current']],
    intro: 'Each prefix sum S_k adds one more entry to the one before; afterwards a range sum is a difference of two of them.',
    beats: () => ({
      lines: {out: e => (e.i === 0 ? '$S_0\\gets0$' : '$S_k\\gets S_{k-1}+A[k]$'), final: 'return'},
      say: {
        out: (e, c) => (e.i === 0 ? 'S₀ = 0: the empty prefix sums to nothing.' : `S${e.i} = S${e.i - 1} + A[${e.i}] = ${Number(e.value) - Number(c.values[e.i - 1])} + ${c.values[e.i - 1]} = ${e.value}.`),
        final: (_e, c) => `S₄ − S₁ = 7 − 3 = ${c.vars.sum}: the sum of A[2..4], read from two numbers.`,
      },
      key: {
        out: e => (e.i === 1 ? 'S₁ = S₀ + A[1] = 3: each prefix sum costs one addition.' : e.i === 6 ? 'All seven prefix sums are built in one pass.' : null),
        final: () => 'S₄ − S₁ = 7 − 3 = 4 is the sum of A[2..4], in constant time.',
      },
    }),
  });
});
