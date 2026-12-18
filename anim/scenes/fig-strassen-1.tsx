// Strassen's seven products and the assembly of C for the 2×2 matrices of the note's figure.
import {makeScene2D} from '@motion-canvas/2d';
import {strassenScene} from '../src/lib/scenes/strassen';
import algorithm, {example} from './fig-strassen-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* strassenScene(view, {algorithm, input: example});
});
