// Rotation by three reversals of 1..7, right by 3 (notes/cs/algorithm-patterns/array-techniques).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-array-techniques-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.A, view: {indices: 1},
    intro: 'Writing the array as XY, reversing it gives Yᴿ Xᴿ; reversing each part again gives YX, the rotation.',
    beats: events => {
      let phase = 'all';
      // the last swap of each reversal is where its key frame is taken
      const lastSwap = new Set<unknown>();
      events.forEach((e, i) => {
        if (e.t === 'swap' && events[i + 1]?.t !== 'swap') lastSwap.add(e);
      });
      const caption: Record<string, string> = {
        all: 'The whole array reversed: 7 6 5 4 3 2 1.',
        head: 'The first three entries reversed again: 5 6 7, the block that moves to the front.',
        tail: 'The last four reversed again: 1 2 3 4 follow, the array is rotated.',
      };
      let swapsPhase = 'all';
      return {
        lines: {
          range: e => ((phase = e.tag ?? 'all'), (swapsPhase = phase), phase === 'all' ? 'reverse $A[1..n]$' : phase === 'head' ? 'reverse $A[1..k]$' : 'reverse $A[k+1..n]$'),
          swap: () => (swapsPhase === 'all' ? 'reverse $A[1..n]$' : swapsPhase === 'head' ? 'reverse $A[1..k]$' : 'reverse $A[k+1..n]$'),
          done: 'reverse $A[k+1..n]$',
        },
        say: {
          range: (e, c) => `Reverse A[${e.lo + 1}..${e.hi + 1}]: swap the ends and work inwards.`,
          done: e => `Rotated right by 3: ${e.values.join(' ')}.`,
        },
        key: {
          swap: e => (lastSwap.has(e) ? caption[swapsPhase] : null),
          done: () => 'Rotated right by 3: 5 6 7 1 2 3 4, in O(n) time and O(1) extra space.',
        },
      };
    },
  });
});
