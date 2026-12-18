// Two min-plus squarings of the weight matrix of the five-vertex digraph of exm-squaring-five-vertices.
import {makeScene2D} from '@motion-canvas/2d';
import {allPairsScene} from '../src/lib/scenes/allpairs';
import algorithm, {example} from './fig-shortest-paths-by-squaring-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* allPairsScene(view, {algorithm, input: example, kind: 'sq'});
});
