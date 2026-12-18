// Fibonacci with a memo, F(5): calls go down, the memo fills as they return, repeated calls hit the memo.
import {makeScene2D} from '@motion-canvas/2d';
import {memoScene} from '../src/lib/scenes/memo';

export default makeScene2D(memoScene);
