// note-source: 37b515ee
// Small-to-large merging (notes/cs/graph-algorithms/small-to-large-merging): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {randomSetTree, setsReference, setsRun, type SetEvent, type SetResult, type SetTree} from '../src/lib/families/sets-events.ts';

/** exm-small-to-large-2: eight vertices, the colours 1 2 1 4 1 2 3 3 on the vertices 1..8. */
export const example: SetTree = {
  root: '1',
  children: {1: ['2', '3'], 2: ['4', '5'], 3: ['6'], 4: [], 5: [], 6: ['7', '8'], 7: [], 8: []},
  colour: {1: 1, 2: 2, 3: 1, 4: 4, 5: 1, 6: 2, 7: 3, 8: 3},
};

export default defineAlgorithm<SetTree, SetEvent, SetResult>({
  example,
  run: setsRun,
  // the answers by counting the colours of each subtree directly; the insertions are at most n log2 n (Theorem small-to-large)
  reference: setsReference,
  agree: (got, want) => {
    const n = Object.keys(got.ans).length;
    return JSON.stringify(got.ans) === JSON.stringify(want.ans) && got.moves <= n * Math.log2(Math.max(n, 2));
  },
  random: randomSetTree,
});
