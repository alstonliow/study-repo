// note-source: 86581bf4
// Select and rank (notes/cs/data-structures/order-statistic-trees) in the tree of the example exm-os-tree-twenty-keys: select rank 16,
// then the rank of 38. The example gives the right part of the tree and the sizes 20 and 12 of the root and of 17; the subtree of 17
// (12 keys, 3 to 24) is filled in for the animation only. Sizes are shown on the nodes as the algorithm reads them.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type BN, type BT, keysOf, load, nodes, randomTree, select, shapeOf, sizeOf} from '../src/lib/scenes/bst-algo.ts';

export interface Input {
  tree: BT | null;
  select: number; // a rank, counting from 0
  rank: number; // a key
}
export interface Result {
  selected: number;
  rank: number;
}

export const tree: BT = {k: 26,
  l: {k: 17,
    l: {k: 9, l: {k: 5, l: {k: 3}, r: {k: 7}}, r: {k: 13, l: {k: 11}, r: {k: 15}}},
    r: {k: 22, l: {k: 20, l: {k: 19}}, r: {k: 24}}},
  r: {k: 41,
    l: {k: 30, l: {k: 28}, r: {k: 38, l: {k: 35}, r: {k: 39}}},
    r: {k: 47}}};
export const example: Input = {tree, select: 16, rank: 38};

export default defineAlgorithm<Input, TreeEvent, Result>({
  example,
  *run(input) {
    const root = load(input.tree)!;
    yield {t: 'build', tree: shapeOf(root)};
    yield {t: 'op', op: {op: 'select', args: [input.select]}};
    const sel = yield* select(root, input.select, true);

    // rank(x): the size of the left subtree, then up the path, adding what lies left of every right-child step
    const x = nodes(root).find(n => n.k === input.rank)!;
    yield {t: 'op', op: {op: 'rank', args: [input.rank]}};
    let r = sizeOf(x.l);
    let c: BN = x;
    yield {t: 'visit', id: c.id};
    if (x.l) yield {t: 'field', id: x.l.id, name: 'size', value: r};
    yield {t: 'field', id: c.id, name: 'r', value: r};
    while (c.p) {
      const p: BN = c.p;
      yield {t: 'visit', id: p.id};
      if (c === p.r) {
        const nL = sizeOf(p.l);
        if (p.l) yield {t: 'field', id: p.l.id, name: 'size', value: nL};
        r += nL + 1;
        yield {t: 'field', id: p.id, name: 'r', value: r};
      }
      c = p;
    }
    yield {t: 'found', id: x.id};
    yield {t: 'done'};
    return {selected: sel.k, rank: r};
  },
  reference({tree, select, rank}) {
    const keys = keysOf(tree);
    return {selected: keys[select], rank: keys.indexOf(rank)};
  },
  random(rand) {
    const t = randomTree(rand, 1 + Math.floor(rand() * 14))!;
    const keys = keysOf(t);
    return {tree: t, select: Math.floor(rand() * keys.length), rank: keys[Math.floor(rand() * keys.length)]};
  },
});
