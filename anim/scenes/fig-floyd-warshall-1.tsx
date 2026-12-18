// Floyd–Warshall on the five-vertex digraph of exm-floyd-warshall-five-vertices: the matrix, round by round, with the detours that improve it.
import {makeScene2D} from '@motion-canvas/2d';
import {allPairsScene} from '../src/lib/scenes/allpairs';
import algorithm, {example} from './fig-floyd-warshall-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* allPairsScene(view, {algorithm, input: example, kind: 'fw'});
});
