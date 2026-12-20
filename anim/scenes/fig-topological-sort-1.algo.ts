// note-source: e5f8e6c6
// Topological sort by DFS (notes/cs/graph-algorithms/topological-sort): Full-DFS on the DAG of the note's figure.
import {dfsAlgorithm} from '../src/lib/families/dfs-events.ts';
import type {WeightedGraph} from '../src/lib/families/graph-events.ts';

/** The DAG of fig-depth-first-search-1 (in the topological-sort note). */
export const example: WeightedGraph = {
  nodes: ['a', 'b', 'c', 'd', 'e', 'f'],
  edges: [['a', 'b', 1], ['a', 'd', 1], ['b', 'c', 1], ['b', 'e', 1], ['d', 'e', 1], ['e', 'f', 1], ['c', 'f', 1]],
  source: 'a',
};

export default dfsAlgorithm(example, {order: true});
