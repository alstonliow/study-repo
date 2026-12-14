// Selection sort on the figure of notes/cs/sorting/elementary-sorts: 7, 3, 5, 1, 4.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-elementary-sorts-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, badge: true, pointers: [['j', 'current'], ['k', 'frontier']],
    intro: 'Find the largest item of the unsorted prefix and swap it to the end of it: the sorted suffix grows by one.',
    beats: events => {
      let swaps = 0, final = 0;
      const total = events.filter(e => e.t === 'final').length;
      return {
        lines: {range: 'i=n-1', compare: 'an index of a largest', swap: 'swap $A[j]$', final: 'swap $A[j]$'},
        say: {
          range: e => `Round with i = ${e.hi}: the largest of A[0..${e.hi}] goes to A[${e.hi}].`,
          compare: (e, c) => `Is the largest so far, ${c.values[e.i]}, smaller than ${c.values[e.j]}? ${e.result ? 'Yes: j moves there' : 'No: j stays'}.`,
          swap: (e, c) => `Swap A[${e.j}] and the largest, ${c.values[e.i]}.`,
          final: e => `${e.i.map(i => `A[${i}]`).join(', ')} is in place for good.`,
        },
        key: {
          swap: () => (++swaps === 1 ? 'The largest item, 7, is swapped to the end: A[4] is final.' : null),
          final: e => (++final === total ? 'The last round leaves A[1] final, so A[0] is too.' : e.i[0] === 2 ? 'A suffix of three items is in place.' : null),
          done: e => `Sorted: [${e.values.join(', ')}].`,
        },
        slow: {swap: () => swaps === 0},
      };
    },
  });
});
