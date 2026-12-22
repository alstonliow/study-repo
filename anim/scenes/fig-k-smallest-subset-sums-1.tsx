// The 8 smallest subset sums of 1, 3, 4, 6 (exm-k-subset-sums-1): a heap of subsets, every pop pushing an extension and a shift.
import {makeScene2D} from '@motion-canvas/2d';
import {subsetHeapScene} from '../src/lib/scenes/subsetheap';

export default makeScene2D(subsetHeapScene);
