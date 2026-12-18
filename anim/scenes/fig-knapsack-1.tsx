// 0-1 knapsack, four items and capacity 7 (the note's figure): the table cell by cell, each cell choosing between skipping the item and taking it, and the walk back that shows the taken items.
import {makeScene2D} from '@motion-canvas/2d';
import {knapsackScene} from '../src/lib/scenes/knapsack';

export default makeScene2D(knapsackScene);
