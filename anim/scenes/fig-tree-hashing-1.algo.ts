// note-source: 1843d9c3
// Tree hashing, canonical ids (notes/cs/graph-algorithms/tree-hashing): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import {canonRun, isomorphic, randomHash, type HashInput, type HashResult} from '../src/lib/families/treehash-events.ts';

/** exm-tree-hash-2: T1 = a(b(e, f), c(g), d) and T2 = h(i(l), j, k(m, n)), the same shape with the children in another order. */
export const example: HashInput = {
  trees: [
    {root: 'a', children: {a: ['b', 'c', 'd'], b: ['e', 'f'], c: ['g'], d: [], e: [], f: [], g: []}},
    {root: 'h', children: {h: ['i', 'j', 'k'], i: ['l'], j: [], k: ['m', 'n'], l: [], m: [], n: []}},
  ],
  p: 101,
  r: 3,
};

export default defineAlgorithm<HashInput, GraphEvent, HashResult>({
  example,
  run: canonRun,
  // the sorted nested-parentheses form of each tree, independent of the dictionary
  reference: h => ({same: isomorphic(h), value: {}}),
  agree: (got, want) => got.same === want.same,
  random: randomHash,
});
