// Meet in the middle on the items 1, 2, 3, 4 of notes/cs/algorithm-patterns/meet-in-the-middle, bound 5.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example, halves} from './fig-meet-in-the-middle-1.algo.ts';

export default makeScene2D(function* (view) {
  const {A, B} = halves(example.x);
  const {t} = example;
  yield* arrayScene(view, {
    algorithm, input: example, values: A, label: 'A', view: {indices: 1}, out: {label: 'B', values: B, indices: 1}, vars: ['limit', 'count'],
    pointers: [['a', 'current'], ['q', 'frontier']],
    intro: `The sums of items 1, 2 are the top row and those of items 3, 4 the bottom row; for each a, count the b with a + b ≤ ${t}.`,
    beats: () => {
      let k = 0;
      return {
        lines: {
          copy: e => (e.lo === 0 && e.hi === A.length - 1 && e.mid === 0 && k === 0 ? '$A\\gets$ the sorted subset sums' : ['while $q>0$', '$count\\gets count+q$']),
          pick: 'for $a$ in $A$',
          final: 'return',
        },
        say: {
          copy: (e, c) => (e.mid === 0 && k === 0 ? `Both lists of subset sums are sorted: A = ${A.join(', ')} and B = ${B.join(', ')}.`
            : `a = ${A[e.lo]}: the ${e.mid} number${e.mid === 1 ? '' : 's'} b ≤ ${t - A[e.lo]} ${e.mid === 1 ? 'is its partner' : 'are its partners'}, so count = ${c.vars.count}.`),
          pick: (e) => `Next a = ${A[e.i]}: the partners b must satisfy b ≤ ${t} − ${A[e.i]} = ${t - A[e.i]}.`,
          final: (_e, c) => `The count is ${c.vars.count}: nine subsets have a sum of at most ${t}.`,
        },
        key: {
          copy: (e) => (e.mid === 0 && k === 0 ? (k++, 'Both halves have four subset sums; they are sorted and q starts at the end of B.')
            : (k++, e.lo === 0 ? 'a = 0: b ≤ 5 leaves 0, 3, 4, so three subsets; q stopped at 4.' : e.lo === A.length - 1 ? 'a = 3: only b = 0 fits: the last pair adds one.' : null)),
          final: () => 'The count is 3 + 3 + 2 + 1 = 9, and q only moved down while a moved up.',
        },
      };
    },
  });
});
