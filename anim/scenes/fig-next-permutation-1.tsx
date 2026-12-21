// Next permutation of 13542 (notes/cs/algorithm-patterns/next-permutation).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-next-permutation-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, view: {indices: 1}, badge: true, pointers: [['i', 'current'], ['j', 'frontier']],
    intro: 'The suffix that only goes down is already the largest; change the entry before it as little as possible, then make the suffix smallest.',
    beats: () => {
      let swaps = 0;
      return {
        lines: {
          compare: e => (e.op === '≥' ? ['$i\\ge1$ and $A[i]\\ge A[i+1]$', '$i\\gets i-1$'] : ['$j\\gets n$', '$j\\gets j-1$']),
          swap: () => (++swaps === 1 ? 'swap $A[i]$ and $A[j]$' : 'reverse $A[i+1..n]$'),
          range: 'reverse $A[i+1..n]$',
          done: 'reverse $A[i+1..n]$',
        },
        say: {
          compare: (e, c) => (e.op === '≥'
            ? (e.result ? `A[${e.i + 1}] = ${c.values[e.i]} ≥ ${c.values[e.j]}: still going down, move i left.` : `A[${e.i + 1}] = ${c.values[e.i]} < ${c.values[e.j]}: the suffix after position ${e.i + 1} is the largest arrangement of its entries, so i = ${e.i + 1}.`)
            : (e.result ? `A[${e.i + 1}] = ${c.values[e.i]} ≤ ${c.values[e.j]}: not larger than A[i], move j left.` : `A[${e.i + 1}] = ${c.values[e.i]} is the smallest entry of the suffix that exceeds ${c.values[e.j]}: j = ${e.i + 1}.`)),
          range: e => `Reverse the suffix A[${e.lo + 1}..${e.hi + 1}], which still goes down, to make it as small as possible.`,
          done: e => `Next permutation: ${e.values.join('')}.`,
        },
        key: {
          compare: e => (e.op === '≥' && !e.result ? '3 < 5: the suffix 542 only goes down, so i = 2.' : e.op === '≤' && !e.result ? '4 is the smallest entry of the suffix larger than 3: j = 4.' : null),
          swap: () => (swaps === 1 ? '3 and 4 are swapped: 14532, suffix still going down.' : null),
          done: () => 'Reversing the suffix 532 gives 14235, the next arrangement after 13542.',
        },
      };
    },
  });
});
