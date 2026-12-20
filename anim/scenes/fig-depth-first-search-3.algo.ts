// note-source: cb09c7b7
// Depth-first search, one visit from u (notes/cs/graph-algorithms/depth-first-search): input and events.
import {dfsAlgorithm} from '../src/lib/families/dfs-events.ts';
import type {WeightedGraph} from '../src/lib/families/graph-events.ts';

/** The digraph of the note's example (CLRS 22.4); the weights are not used. */
export const example: WeightedGraph = {
  nodes: ['u', 'v', 'w', 'x', 'y', 'z'],
  edges: [['u', 'v', 1], ['u', 'x', 1], ['v', 'y', 1], ['x', 'v', 1], ['y', 'x', 1], ['w', 'y', 1], ['w', 'z', 1], ['z', 'z', 1]],
  source: 'u',
};

export default dfsAlgorithm(example, {roots: ['u']});
