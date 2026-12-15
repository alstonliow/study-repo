// LCS of ABCBDAB and BDCABA (exm-lcs-abcbdab): the suffix table, cell by cell, and one answer read back with ties.
import {makeScene2D} from '@motion-canvas/2d';
import {lcsScene} from '../src/lib/scenes/lcs';

export default makeScene2D(lcsScene);
