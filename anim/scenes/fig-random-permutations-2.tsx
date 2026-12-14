// Randomize-in-place on six items with fixed random choices (notes/cs/algorithms/random-permutations).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-random-permutations-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.A, view: {indices: 1}, pointers: [['i', 'frontier'], ['j', 'current']],
    intro: 'For each position i, choose j at random among i, …, n and swap: position i is final once it is passed.',
    beats: () => {
      let swaps = 0;
      return {
        lines: {pick: 'uniformly random integer', swap: 'swap $A[i]$', final: 'swap $A[i]$'},
        say: {
          pick: e => `A random j in {i, …, n}: j = ${e.i + 1}.`,
          swap: (e, c) => `Swap A[${e.i + 1}] and A[${e.j + 1}]: ${c.values[e.j]} goes to position ${e.i + 1}.`,
          final: e => `A[${e.i[0] + 1}] is fixed: each later choice leaves it alone.`,
        },
        key: {
          swap: () => (++swaps === 1 ? 'i = 1 picks j = 4: the items at positions 1 and 4 trade places.' : null),
          final: e => (e.i[0] === 2 ? 'Positions 1 to 3 are fixed; the rest is still to be shuffled.' : null),
          done: e => `Result: [${e.values.join(', ')}], one of the 6! = 720 equally likely arrangements.`,
        },
      };
    },
  });
});
