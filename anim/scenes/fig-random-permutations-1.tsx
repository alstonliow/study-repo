// Permute-by-sorting on six items with fixed random priorities (notes/cs/algorithms/random-permutations).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-random-permutations-1.algo.ts';

const pr = (v: unknown) => String(v).split(':')[1];

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.items, badge: true,
    intro: 'Give every item a random priority, then sort the items by priority: the sorted order is the permutation.',
    beats: () => {
      let writes = 0, swaps = 0;
      return {
        lines: {write: 'random integer', range: 'sort $A$ with the keys', compare: 'sort $A$ with the keys', swap: 'sort $A$ with the keys'},
        say: {
          write: (e) => `P[${e.i}] ← a random integer from {1, …, n³}: ${pr(e.value)} for item ${String(e.value).split(':')[0]}.`,
          range: e => `Sort by priority (insertion): place the item at ${e.hi}.`,
          compare: (e, c) => `Is priority ${pr(c.values[e.i])} smaller than ${pr(c.values[e.j])}? ${e.result ? 'Yes: swap.' : 'No: it stays.'}`,
          swap: (e, c) => `Swap: ${String(c.values[e.i]).split(':')[0]} moves ahead of the item with the larger priority.`,
        },
        key: {
          write: () => (++writes === 6 ? 'Every item has a priority: 42, 17, 91, 63, 28, 75.' : null),
          swap: () => (++swaps === 1 ? 'Sorting by priority starts: b (17) moves ahead of a (42).' : null),
          done: e => `Sorted by priority: ${e.values.map(v => String(v).split(':')[0]).join(', ')}; each of the 6! orders is equally likely.`,
        },
      };
    },
  });
});
