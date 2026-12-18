// Weighted interval scheduling on the note's eight requests: bars above the table of next(i) and x(i).
import {makeScene2D} from '@motion-canvas/2d';
import {weightedScene} from '../src/lib/scenes/weighted';

export default makeScene2D(weightedScene);
