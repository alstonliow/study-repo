// Digit DP for N = 25 (exm-digit-dp-1): the calls Count(i, t, p) as a tree, the second digit scanned on a strip of the digits 0..9.
import {makeScene2D} from '@motion-canvas/2d';
import {digitDpScene} from '../src/lib/scenes/digit-dp';

export default makeScene2D(digitDpScene);
