// note-source: fc0833ef
// Dominators by iteration (notes/cs/graph-algorithms/dominator-trees): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {domReference, domRun, randomDigraphRooted, type DomResult} from '../src/lib/families/dominator-events.ts';
import type {GraphEvent, WeightedGraph} from '../src/lib/families/graph-events.ts';

/** exm-dominator-iterative: seven vertices, nine edges; the loop between c and e makes the first pass wrong about c. */
export const example: WeightedGraph = {
  nodes: ['r', 'a', 'b', 'c', 'd', 'e', 'f'],
  edges: [['r', 'a', 1], ['r', 'b', 1], ['a', 'b', 1], ['a', 'e', 1], ['b', 'c', 1], ['c', 'e', 1], ['e', 'c', 1], ['e', 'd', 1], ['d', 'f', 1]],
  source: 'r',
};

export default defineAlgorithm<WeightedGraph, GraphEvent, DomResult>({
  example,
  run: domRun,
  // the definition: u dominates v when v is unreachable without u; the immediate dominator is the closest strict dominator
  reference: g => ({idom: domReference(g), passes: 0}),
  agree: (got, want) => JSON.stringify(Object.entries(got.idom).sort()) === JSON.stringify(Object.entries(want.idom).sort()),
  random: randomDigraphRooted,
});
