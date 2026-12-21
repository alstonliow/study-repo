// Difference constraints on the infeasible system of exm-difference-constraints-1: the passes never settle, a negative cycle appears.
import {makeScene2D} from '@motion-canvas/2d';
import {diffScene} from '../src/lib/scenes/diffcons';
import algorithm, {example} from './fig-difference-constraints-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* diffScene(view, {
    algorithm, example,
    intro: 'The same graph (the faint edges from 0 have weight 0) with the extra constraint x₁ − x₃ ≤ −2: the edge 3 → 1 of weight −2.',
    closing: c => `The cycle ${c ? [...c, c[0]].join(' → ') : ''} has weight 3 − 2 − 2 = −1: the constraints add up to 0 ≤ −1, so the system has no solution.`,
  });
});
