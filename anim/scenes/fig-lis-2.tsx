// Stacking blocks (animation-only input of two boxes in all rotations, see fig-lis-2.algo.ts): arcs to the boxes it can sit on, candidates flying in, the tower read back.
import {makeScene2D} from '@motion-canvas/2d';
import {lis2Scene} from '../src/lib/scenes/lis';

export default makeScene2D(lis2Scene);
