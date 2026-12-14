// Full-DFS on the digraph of the note's example (notes/cs/graph-algorithms/depth-first-search): runs from u, then w.
import {makeScene2D} from '@motion-canvas/2d';
import {dfsScene} from '../src/lib/scenes/dfs';
import {dfsBeats} from '../src/lib/scenes/dfs-beats';
import algorithm, {example} from './fig-depth-first-search-4.algo.ts';

export default makeScene2D(function* (view) {
  yield* dfsScene(view, {
    algorithm, example,
    points: {u: [0, 1.5], v: [2, 1.5], w: [4, 1.5], x: [0, 0], y: [2, 0], z: [4, 0]},
    below: ['x', 'y', 'z'],
    calls: true,
    intro: 'Start a run at every vertex not seen yet; d and f keep counting across runs.',
    beats: {
      ...dfsBeats({
        'discover:x': 'Run 1 from u: u, v, y, x in a chain; x has d = 4.',
        'classify:xv': 'x → v is a back edge: v is an ancestor still being visited.',
        'close:u': 'u finishes with f = 8: run 1 is complete.',
        'discover:w': 'Run 2 starts at w, the first vertex not seen: d = 9.',
        'classify:wy': 'w → y is a cross edge: y finished in run 1.',
        'classify:zz': 'z → z is a back edge: a loop returns to a vertex being visited.',
      }),
      lines: {
        discover: ['root of a new run', 'kept between runs'],
        'discover:from': ['P(v)\\gets u', 'visit}(v)'],
        classify: ['for $v\\in\\operatorname{Adj}(u)$', 'P(v)$ is not set'],
        close: 'the visit of $u$ finishes',
      } as never,
    },
  });
});
