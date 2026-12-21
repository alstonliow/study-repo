// note-source: defa0682
// Tree hashing, the order-free hash (notes/cs/graph-algorithms/tree-hashing): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import {hashRun, isomorphic, randomHash, type HashInput, type HashResult} from '../src/lib/families/treehash-events.ts';
import {example} from './fig-tree-hashing-1.algo.ts';

export {example};

export default defineAlgorithm<HashInput, GraphEvent, HashResult>({
  example,
  run: hashRun,
  // isomorphic trees must hash equal; trees that are not isomorphic may collide, but not often (checked by the example)
  reference: h => ({same: isomorphic(h), value: {}}),
  agree: (got, want) => (want.same ? got.same : true),
  random: randomHash,
});
