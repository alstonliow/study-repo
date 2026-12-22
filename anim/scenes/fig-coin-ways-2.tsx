// Ordered counts for the coins 1, 3, 4 up to 6 (exm-coin-change-1): o(s) from the sums outside and the coins inside.
import {makeScene2D} from '@motion-canvas/2d';
import {coinOrderedScene} from '../src/lib/scenes/coin-ways';

export default makeScene2D(coinOrderedScene);
