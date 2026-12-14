// Cycle detection: DFS stops at the first edge to a vertex still being visited (notes/cs/graph-algorithms/topological-sort).
import {makeScene2D} from '@motion-canvas/2d';
import {dfsScene} from '../src/lib/scenes/dfs';
import {dfsBeats} from '../src/lib/scenes/dfs-beats';
import algorithm, {example} from './fig-topological-sort-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* dfsScene(view, {
    algorithm, example,
    points: {u: [0, 1.5], v: [2, 1.5], w: [4, 1.5], x: [0, 0], y: [2, 0], z: [4, 0]},
    below: ['x', 'y', 'z'],
    calls: true, times: 'f',
    intro: 'Keep the vertices being visited; an edge back to one of them closes a cycle.',
    beats: {
      ...dfsBeats({
        'discover:v': 'u and v are being visited.',
        'discover:x': 'u, v, y, x are all being visited: x is the deepest.',
        'classify:xv': 'x → v leads to v, which is being visited.',
        'cycle:': 'The parent pointers from x back to v, then the edge x → v: the cycle v → y → x → v.',
      }, undefined, 'f'),
      lines: {
        discover: 'add $u$ to $A$',
        'discover:from': 'visit}(v)',
        classify: ['if $v\\in A$', 'is not set'],
        cycle: 'return the cycle',
        close: 'remove $u$ from $A$',
      } as never,
    },
  });
});
