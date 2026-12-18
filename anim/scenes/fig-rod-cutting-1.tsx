// Rod cutting for L = 10 and the price table of the example: for every length the candidate first pieces fly in as sums, the best is kept with its piece, and the cuts of a rod of length 7 are read back.
import {makeScene2D} from '@motion-canvas/2d';
import {rodScene} from '../src/lib/scenes/rod-cutting';

export default makeScene2D(rodScene);
