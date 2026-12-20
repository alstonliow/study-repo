// note-source: 1c2aa8c0
// Insert after and delete (notes/cs/data-structures/binary-trees) on the tree of the example exm-bst-eleven-keys:
// insert 8 after 7 (7 has a right child, so 8 becomes the left child of the successor 9), then delete 6 as in the example
// (its item swaps with its predecessor 4, a leaf, which is detached).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type BN, type BT, down, downRight, keysOf, load, nid, nodes, randomTree, shapeOf} from '../src/lib/scenes/bst-algo.ts';
import {example as base} from './fig-binary-trees-3.algo.ts';

export interface Input {
  tree: BT | null;
  after: number; // X: the node after which the new item goes
  item: number; // Y: the new item (between X and its successor)
  remove: number; // the item deleted afterwards
}

export const example: Input = {tree: base.tree, after: 7, item: 8, remove: 6};

export default defineAlgorithm<Input, TreeEvent, number[]>({
  example,
  *run({tree, after, item, remove}) {
    const root = load(tree)!;
    const find = (k: number) => nodes(root).find(n => n.k === k)!;
    yield {t: 'build', tree: shapeOf(root)};

    // insert_after(X, Y)
    const X = find(after);
    yield {t: 'op', op: {op: 'insert_after', args: [after, item]}};
    yield {t: 'name', names: {X: X.id}};
    yield {t: 'visit', id: X.id};
    const Y: BN = {id: nid(item), k: item, p: null, l: null, r: null};
    if (!X.r) {
      Y.p = X;
      X.r = Y;
    } else {
      let s = X.r;
      yield {t: 'visit', id: s.id};
      s = yield* down(s);
      Y.p = s;
      s.l = Y;
    }
    yield {t: 'shape', tree: shapeOf(root), how: 'insert', at: Y.id};
    yield {t: 'name', names: {X: null}};

    // delete(X)
    let x = find(remove);
    yield {t: 'op', op: {op: 'delete', args: [remove]}};
    yield {t: 'name', names: {X: x.id}};
    yield {t: 'visit', id: x.id};
    while (x.l || x.r) {
      let y: BN;
      if (x.l) {
        y = x.l;
        yield {t: 'visit', id: y.id};
        y = yield* downRight(y);
      } else {
        y = x.r!;
        yield {t: 'visit', id: y.id};
        y = yield* down(y);
      }
      yield {t: 'name', names: {Y: y.id}};
      [x.k, y.k] = [y.k, x.k];
      yield {t: 'swap', a: x.id, b: y.id};
      x = y;
      yield {t: 'name', names: {X: x.id, Y: null}};
    }
    // x is a leaf: detach it
    if (x.p) {
      if (x.p.l === x) x.p.l = null;
      else x.p.r = null;
    }
    yield {t: 'shape', tree: shapeOf(root), how: 'delete', at: x.id};
    yield {t: 'name', names: {X: null}};
    yield {t: 'done'};
    return keysOf(dump(root));
  },
  reference({tree, item, remove}) {
    return [...keysOf(tree), item].filter(k => k !== remove).sort((a, b) => a - b);
  },
  random(rand) {
    const tree = randomTree(rand, 2 + Math.floor(rand() * 11))!;
    const keys = keysOf(tree);
    const after = keys[Math.floor(rand() * keys.length)];
    const item = after + 2; // keys are multiples of 4: this lies between X and its successor
    const all = [...keys, item];
    return {tree, after, item, remove: all[Math.floor(rand() * all.length)]};
  },
});

function dump(n: BN | null): BT | undefined {
  return n ? {k: n.k, l: dump(n.l), r: dump(n.r)} : undefined;
}
