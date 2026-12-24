// note-source: a11cdf78
// Cycle detection in Full-DFS (notes/cs/graph-algorithms/topological-sort): the digraph of the DFS note's example, which has cycles.
import {dfsAlgorithm} from '../src/lib/families/dfs-events.ts';
import {example} from './fig-depth-first-search-3.algo.ts';

export {example};
export default dfsAlgorithm(example, {cycle: true});
