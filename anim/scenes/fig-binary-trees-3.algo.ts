// note-source: 23a4b62f
// Traversal order (notes/cs/data-structures/binary-trees): the walk of the note's algorithm on the tree of the example
// exm-bst-eleven-keys. Every node is entered from its parent, the keys are output in order, and the walk climbs back up
// when a subtree is done (one visit per step), so the recursion can be followed on the tree.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type BN, type BT, keysOf, load, randomTree, shapeOf} from '../src/lib/scenes/bst-algo.ts';

export interface Input {
  tree: BT | null;
}

export const example: Input = {
  tree: {k: 15,
    l: {k: 6, l: {k: 3, l: {k: 2}, r: {k: 4}}, r: {k: 7, r: {k: 13, l: {k: 9}}}},
    r: {k: 18, l: {k: 17}, r: {k: 20}}},
};

export default defineAlgorithm<Input, TreeEvent, number[]>({
  example,
  *run({tree}) {
    const root = load(tree);
    const out: number[] = [];
    yield {t: 'build', tree: shapeOf(root)};
    if (root) {
      let cur: BN = root;
      const climb = function* (to: BN): Generator<TreeEvent, void, void> {
        while (cur !== to) {
          cur = cur.p!;
          yield {t: 'visit', id: cur.id};
        }
      };
      const list = function* (x: BN): Generator<TreeEvent, void, void> {
        if (x.l) {
          cur = x.l;
          yield {t: 'visit', id: x.l.id};
          yield* list(x.l);
          yield* climb(x);
        }
        out.push(x.k);
        yield {t: 'found', id: x.id};
        if (x.r) {
          cur = x.r;
          yield {t: 'visit', id: x.r.id};
          yield* list(x.r);
          yield* climb(x);
        }
      };
      yield {t: 'visit', id: root.id};
      yield* list(root);
    }
    yield {t: 'done'};
    return out;
  },
  reference: ({tree}) => keysOf(tree),
  random: rand => ({tree: randomTree(rand, 1 + Math.floor(rand() * 12))}),
});
