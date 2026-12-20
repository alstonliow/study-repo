// note-source: 248fe24c
// The i-th node of the subtree of X (notes/cs/data-structures/binary-search-trees): the search tree of fig-binary-search-trees-1 with
// the size of every subtree stored in its node, i = 5 (counting from 0). Animation-only input, approved.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type BT, keysOf, load, nodes, randomTree, select, shapeOf, sizeOf} from '../src/lib/scenes/bst-algo.ts';
import {tree} from './fig-binary-search-trees-1.algo.ts';

export interface Input {
  tree: BT | null;
  i: number;
}

export const example: Input = {tree, i: 5};

export default defineAlgorithm<Input, TreeEvent, number>({
  example,
  *run(input) {
    const root = load(input.tree)!;
    yield {t: 'build', tree: shapeOf(root)};
    // every node stores the size of its subtree
    for (const n of nodes(root)) yield {t: 'field', id: n.id, name: 'size', value: sizeOf(n)};
    yield {t: 'op', op: {op: 'get_at', args: [input.i]}};
    const x = yield* select(root, input.i, false);
    yield {t: 'done'};
    return x.k;
  },
  reference: ({tree, i}) => keysOf(tree)[i],
  random(rand) {
    const t = randomTree(rand, 1 + Math.floor(rand() * 12))!;
    return {tree: t, i: Math.floor(rand() * keysOf(t).length)};
  },
});
