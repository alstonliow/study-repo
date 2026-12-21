// Smallest missing positive on the six numbers of notes/cs/algorithm-patterns/smallest-missing-positive.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-smallest-missing-positive-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, view: {indices: 1}, badge: true, pointers: [['i', 'current']],
    intro: 'Send every value v between 1 and n to position v; the first position that does not hold its own number names the answer.',
    beats: () => {
      let swaps = 0, probes = 0;
      const n = example.length;
      return {
        lines: {
          swap: ['$1\\le A[i]\\le n$', 'swap $A[i]$ and $A[A[i]]$'],
          probe: e => (e.op === '≠' ? ['$A[i]\\ne i$', e.result ? 'return $i$' : '$A[i]\\ne i$'] : '$1\\le A[i]\\le n$'),
          compare: ['$1\\le A[i]\\le n$', 'swap $A[i]$ and $A[A[i]]$'],
          final: '$1\\le A[i]\\le n$',
        },
        say: {
          swap: (e, c) => `A[${e.i + 1}] = ${c.values[e.i]} belongs at position ${c.values[e.i]}, which holds ${c.values[e.j]}: swap them.`,
          probe: (e, c) => (e.op === '≠' ? (e.result ? `A[${e.i + 1}] = ${c.values[e.i]} is not ${e.i + 1}: the smallest missing positive is ${e.i + 1}.` : `A[${e.i + 1}] = ${e.i + 1}: this number is present.`)
            : `A[${e.i + 1}] = ${c.values[e.i]} is outside 1..${n}: leave it and move on.`),
          compare: (e, c) => `A[${e.i + 1}] = ${c.values[e.i]} is already at its place ${e.j + 1}: a duplicate, skip it.`,
          final: (e) => `A[${e.i[0] + 1}] already holds ${e.i[0] + 1}.`,
        },
        key: {
          swap: () => (++swaps === 3 ? 'Three swaps carry 2, 5, 4 to their places; −3 is left at position 1 and is skipped.' : null),
          probe: e => (e.op === '≠' ? (e.result ? 'Position 3 holds −3, not 3: the answer is 3.' : null) : ++probes === 3 ? 'The scan has passed 7, which is above n: only −3 is out of place.' : null),
        },
      };
    },
  });
});
