// Backtracking on the subsets of {1, 2, 3}: the state-space tree grows, the call stack grows and shrinks, the subsets are reported.
import {makeScene2D} from '@motion-canvas/2d';
import {backtrackScene} from '../src/lib/scenes/backtrack';

export default makeScene2D(backtrackScene);
