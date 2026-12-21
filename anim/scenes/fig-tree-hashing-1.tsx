// Canonical ids of the two trees of exm-tree-hash-2: a dictionary from sorted lists of child ids to ids.
import {makeScene2D} from '@motion-canvas/2d';
import {treeHashScene} from '../src/lib/scenes/treehash';
import algorithm, {example} from './fig-tree-hashing-1.algo.ts';

export default makeScene2D(function* (view) {
  let fresh = 0;
  yield* treeHashScene(view, {
    algorithm, example, dict: true,
    intro: 'Bottom-up, a vertex is named by the sorted list of its children’s ids; a list never seen before gets the next id.',
    beats: {
      lines: {canon: ['$L\\gets', 'id}(v)'], equal: 'return whether', finish: 'return whether'} as never,
      key: {
        canon: e => (e.fresh && ++fresh && e.u === 'a' ? 'The root a: the sorted list (0, 1, 2) is new, id 3. T₁ is done.' : e.u === 'h' ? 'The root h of T₂ finds (0, 1, 2) in the dictionary: id 3.' : e.u === 'b' ? 'b has two leaf children: (0, 0) is new, id 1.' : null),
        equal: () => 'Both roots have id 3: the trees are isomorphic, whatever the order of the children.',
      },
      slow: {equal: () => true},
      say: {finish: () => 'The dictionary holds four lists; equal ids mean isomorphic subtrees.'},
    },
  });
});
