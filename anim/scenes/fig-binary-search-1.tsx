// Binary search for 11 in the sorted array of notes/cs/sorting/binary-search.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-binary-search-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.A, view: {maxTier: 1.25}, badge: true, vars: ['lo', 'hi', 'm'], pointers: [['m', 'current']],
    intro: 'Look for 11: compare it with the middle of the range, and keep the half where it can still be.',
    beats: () => {
      let rounds = 0, goes = 0;
      return {
        lines: {range: 'lo<hi', pointer: undefined, probe: e => (e.op === '=' ? 'k=A[m]' : 'k<A[m]')},
        say: {
          range: e => `The range is A[${e.lo}..${e.hi}]: ${e.hi - e.lo + 1} items are left.`,
          probe: (e, c) => (e.op === '=' ? `Is A[${e.i}] = ${c.values[e.i]} equal to ${e.key}? ${e.result ? 'Yes: found.' : 'No.'}`
            : `Is ${e.key} smaller than ${c.values[e.i]}? ${e.result ? 'Yes: keep the left part, hi = m.' : 'No: keep the right part, lo = m + 1.'}`),
          done: e => (e.values.length ? 'The key is at A[6].' : ''),
        },
        key: {
          range: () => (++rounds === 1 ? 'All nine items are candidates; the middle is A[4] = 8.' : null),
          probe: e => (e.op === '>' && ++goes === 1 ? '8 < 11: the left half and A[4] are discarded; lo = 5.' : e.op === '=' && e.result ? 'A[6] = 11: found after three probes, never more than log₂ n + 1.' : null),
        },
        slow: {probe: e => e.op === '=' && e.result},
      };
    },
  });
});
