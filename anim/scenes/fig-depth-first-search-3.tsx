// One depth-first visit from u, on the digraph of the note's example (notes/cs/graph-algorithms/depth-first-search).
import {makeScene2D} from '@motion-canvas/2d';
import {dfsScene} from '../src/lib/scenes/dfs';
import {dfsBeats, forestText} from '../src/lib/scenes/dfs-beats';
import algorithm, {example} from './fig-depth-first-search-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* dfsScene(view, {
    algorithm, example,
    points: {u: [0, 1.5], v: [2, 1.5], w: [4, 1.5], x: [0, 0], y: [2, 0], z: [4, 0]},
    below: ['x', 'y', 'z'],
    calls: true,
    intro: 'Go as deep as possible, then back up: d is when a vertex is first seen, f when it is finished.',
    beats: {
      ...dfsBeats({
        'discover:x': 'u, v, y, x seen in a chain; x is the deepest: d = 4.',
        'classify:xv': 'x → v is a back edge: v is an ancestor still being visited.',
        'close:v': 'y and v are finished: only u is still open.',
        'classify:ux': 'u → x is a forward edge: x is a finished descendant.',
        'close:u': 'u finishes with f = 8: the visit from u is complete.',
      }, p => `${forestText(p)} w and z cannot be reached from u.`),
      lines: {
        discover: 'for $v\\in\\operatorname{Adj}(u)$',
        'discover:from': ['P(v)\\gets u', 'visit}(v)'],
        classify: ['for $v\\in\\operatorname{Adj}(u)$', 'is not set'],
        close: 'finishes',
      } as never,
    },
  });
});
