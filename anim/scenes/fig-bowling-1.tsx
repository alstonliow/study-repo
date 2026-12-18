// Bowling on the pins 3, -2, 4, 4, -1, 2 (the note's example): B(i) from the last pin, with the subproblem DAG, then the best throws.
import {makeScene2D} from '@motion-canvas/2d';
import {bowlingScene} from '../src/lib/scenes/bowling';

export default makeScene2D(bowlingScene);
