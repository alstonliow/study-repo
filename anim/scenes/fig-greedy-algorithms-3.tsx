// Shortest processing time first on five jobs: sorted by length, then run one after another while T and the sum of completion times grow.
import {makeScene2D} from '@motion-canvas/2d';
import {sptScene} from '../src/lib/scenes/spt';

export default makeScene2D(sptScene);
