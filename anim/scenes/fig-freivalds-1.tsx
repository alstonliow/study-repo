// Freivalds' check of the wrong product of the note's figure, for every vector r in {0,1}².
import {makeScene2D} from '@motion-canvas/2d';
import {freivaldsScene} from '../src/lib/scenes/freivalds';
import algorithm, {example} from './fig-freivalds-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* freivaldsScene(view, {algorithm, input: example});
});
