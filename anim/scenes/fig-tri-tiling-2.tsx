// Domino tilings of a 3 x n board (exm-tri-tiling): the tables f(k) and g(k) for k = 0..8, each width from the two before it.
import {makeScene2D} from '@motion-canvas/2d';
import {triTilingScene} from '../src/lib/scenes/tri-tiling';

export default makeScene2D(triTilingScene);
