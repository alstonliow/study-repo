// Ternary search on f(x) = (x - 2)^2 + 1 over [0, 5]: two probes per round, the third beyond the larger value greyed out.
import {makeScene2D} from '@motion-canvas/2d';
import {ternaryScene} from '../src/lib/scenes/ternary';

export default makeScene2D(ternaryScene);
