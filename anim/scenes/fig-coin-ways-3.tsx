// Unordered combinations for the coins 1, 3, 4 up to 6: the table u_j(s), the coins outside and the sums inside, over the ordered counts.
import {makeScene2D} from '@motion-canvas/2d';
import {coinUnorderedScene} from '../src/lib/scenes/coin-ways';

export default makeScene2D(coinUnorderedScene);
