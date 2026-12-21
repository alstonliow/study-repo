// Difference constraints on the system of exm-difference-constraints-1 (feasible): Bellman–Ford's passes, then x_i = δ(i).
import {makeScene2D} from '@motion-canvas/2d';
import {fmt} from '../src/lib/algo.ts';
import {diffScene} from '../src/lib/scenes/diffcons';
import algorithm, {example} from './fig-difference-constraints-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* diffScene(view, {
    algorithm, example,
    intro: 'One edge per constraint, and an edge of weight 0 (faint) from the new vertex 0 to every unknown: shortest paths from 0 solve the system.',
    closing: (_c, d) => `No cycle: x_i = δ(i), that is x = (${[1, 2, 3, 4].map(i => fmt(d[String(i)])).join(', ')}) solves the system.`,
  });
});
