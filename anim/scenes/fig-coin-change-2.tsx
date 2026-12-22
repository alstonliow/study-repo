// Fewest coins for 1, 3, 4 and the target 6 (exm-coin-change-1): the table m(s), then one best set of coins read back from 6.
import {makeScene2D} from '@motion-canvas/2d';
import {coinChangeScene} from '../src/lib/scenes/coin-change';

export default makeScene2D(coinChangeScene);
