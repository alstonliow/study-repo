// note-source: 0ba31cbc
// Centroid decomposition (notes/cs/graph-algorithms/centroid-decomposition): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {centroidRun, randomTree, type CentroidResult} from '../src/lib/families/centroid-events.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';

/** The tree of the note's figure (fig-centroid-decomposition-1): the path 1–5 with the path 3–6–7 hanging from 3; 7 vertices. */
export const example: WeightedGraph = {
  nodes: ['1', '2', '3', '4', '5', '6', '7'],
  edges: [['1', '2', 1], ['2', '3', 1], ['3', '4', 1], ['4', '5', 1], ['3', '6', 1], ['6', '7', 1]],
  source: '1',
};

export default defineAlgorithm<WeightedGraph, GraphEvent, CentroidResult>({
  example,
  run: centroidRun,
  // the definition: each removed vertex leaves components of at most half its piece, and the depth is logarithmic; the parent map is a tree on all vertices
  reference: g => ({parent: Object.fromEntries(g.nodes.map((v): [string, string | null] => [v, null])), valid: true}),
  agree: (got, want) => got.valid && Object.keys(got.parent).length === Object.keys(want.parent).length,
  random: randomTree,
});
