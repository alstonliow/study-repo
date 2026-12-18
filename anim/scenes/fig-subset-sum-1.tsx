// Subset sum for 2, 5, 9, 14 and the target 16 (the note's example): the table of 1s and 0s, cell by cell, and the walk back that finds 2 + 14.
import {makeScene2D} from '@motion-canvas/2d';
import {subsetSumScene} from '../src/lib/scenes/knapsack';

export default makeScene2D(subsetSumScene);
