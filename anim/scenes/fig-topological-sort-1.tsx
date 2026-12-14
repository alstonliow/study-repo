// Topological sort by DFS, on the DAG of the note's figure (notes/cs/graph-algorithms/topological-sort).
import {makeScene2D} from '@motion-canvas/2d';
import {dfsScene} from '../src/lib/scenes/dfs';
import {dfsBeats} from '../src/lib/scenes/dfs-beats';
import algorithm, {example} from './fig-topological-sort-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* dfsScene(view, {
    algorithm, example, order: true, times: 'f',
    points: {a: [0, 0.8], b: [1.5, 0.8], c: [3, 0.8], d: [0, -0.8], e: [1.5, -0.8], f: [3, -0.8]},
    below: ['d', 'e', 'f'],
    intro: 'Run DFS; each vertex, as it finishes, goes to the front of the order.',
    beats: {
      ...dfsBeats({
        'order:f': 'f finishes first, so it ends up last: it goes to the front of the order.',
        'order:e': 'e finishes after f: it is placed in front of f.',
        'order:b': 'b finishes after c and e: the order so far is b, e, c, f.',
        'order:a': 'a finishes last: the finishing order reversed is a topological order.',
      }, 'The result: the order a, d, b, e, c, f. Every edge goes from left to right, so it is a topological order.', 'f'),
      lines: {
        discover: 'run Full-DFS',
        'discover:from': 'run Full-DFS',
        classify: 'run Full-DFS',
        close: 'run Full-DFS',
        order: 'reversed',
        finish: 'reversed',
      } as never,
    },
  });
});
