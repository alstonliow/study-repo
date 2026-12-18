// Piano fingering (n = 4 notes, F = 3 fingers): each cell x(i,f) guesses the finger of the next note, and the cheapest fingering is read back.
import {makeScene2D} from '@motion-canvas/2d';
import {pianoScene} from '../src/lib/scenes/dag';

export default makeScene2D(pianoScene);
