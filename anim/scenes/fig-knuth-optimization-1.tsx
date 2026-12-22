// Knuth's optimization on the piles 1, 1, 2, 3, 1 (exm-knuth-2): the tables f and K by increasing length, and the bar of the splits k of the interval being filled with the narrowed range lit.
import {makeScene2D} from '@motion-canvas/2d';
import {knuthScene} from '../src/lib/scenes/knuth';

export default makeScene2D(knuthScene);
