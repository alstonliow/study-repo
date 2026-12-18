// Longest increasing subsequence of 5, 2, 8, 6, 3, 6, 9, 7 (the note's figure): arcs to the later larger entries, candidates flying in, the chain read back.
import {makeScene2D} from '@motion-canvas/2d';
import {lis1Scene} from '../src/lib/scenes/lis';

export default makeScene2D(lis1Scene);
