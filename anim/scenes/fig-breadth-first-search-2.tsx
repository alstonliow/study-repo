// Breadth-first search with a queue, on the graph of fig-breadth-first-search-1 (notes/cs/graph-algorithms/breadth-first-search).
import {makeScene2D} from '@motion-canvas/2d';
import {bfsScene} from '../src/lib/scenes/bfs';

export default makeScene2D(function* (view) {
  yield* bfsScene(view, {
    init: ['d(v)\\gets\\infty', 'queue holding'],
    pick: 'remove the first',
    consider: ['\\operatorname{Adj}', 'd(v)=\\infty'],
    improve: 'append $v$',
  });
});
