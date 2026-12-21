// The order-free hash of the two trees of exm-tree-hash-2, with p = 101 and f(x) = x² + 3.
import {makeScene2D} from '@motion-canvas/2d';
import {treeHashScene} from '../src/lib/scenes/treehash';
import algorithm, {example} from './fig-tree-hashing-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* treeHashScene(view, {
    algorithm, example, dict: false,
    intro: 'A leaf has H = 1; a vertex adds f of its children’s hashes to 1, so the order of the children does not matter.',
    beats: {
      lines: {hash: 'H(v)', equal: 'return whether', finish: 'return whether'} as never,
      key: {
        hash: e => (e.u === 'b' ? 'b: two leaf children, H = 1 + 4 + 4 = 9.' : e.u === 'a' ? 'The root a: 1 + 84 + 28 + 4 = 117, which is 16 modulo 101.' : e.u === 'h' ? 'The root h adds the same three terms in another order: 16 again.' : null),
        equal: () => 'Both roots have hash 16: the trees are isomorphic or, with a tiny chance, a collision.',
      },
      slow: {equal: () => true},
      say: {finish: () => 'Equal hashes: the trees are probably isomorphic.'},
    },
  });
});
