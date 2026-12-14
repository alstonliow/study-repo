// Breadth-first search by levels, on the graph of fig-breadth-first-search-1: the queue's run, with the levels' lines lit.
import {makeScene2D} from '@motion-canvas/2d';
import {bfsScene} from '../src/lib/scenes/bfs';

export default makeScene2D(function* (view) {
  yield* bfsScene(view, {
    init: ['none for every', 'L_0\\gets[s]'],
    pick: 'for $u\\in L_i$',
    consider: ['\\operatorname{Adj}', 'd(v)=\\infty'],
    improve: 'append $v$ to $L_{i+1}$',
    name: 'L',
  });
});
