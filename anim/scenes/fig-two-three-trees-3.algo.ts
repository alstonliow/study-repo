// note-source: 71941289
// Insert in a 2-3 tree (notes/cs/data-structures/two-three-trees, Algorithm "Insert in a 2-3 tree"): the tree of the note's figure
// (root 10 20; leaves 5, 15, 25 30) and the key 35: the leaf 25 30 35 splits and sends 30 up, the root 10 20 30 splits and sends 20 up
// as a new root. (The leaf cannot hold the figure's 25 30 35 beforehand: that is the state the insertion creates.)
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type TT, TwoThree, depth, insertPlain, keysOf} from '../src/lib/scenes/two-three-model.ts';

export interface Input {
  tree: TT;
  key: number;
}
export interface Result {
  tree: TT;
  keys: number[];
  valid: boolean;
}

export const example: Input = {
  tree: {keys: [10, 20], kids: [{keys: [5]}, {keys: [15]}, {keys: [25, 30]}]},
  key: 35,
};

export default defineAlgorithm<Input, TreeEvent, Result>({
  example,
  *run({tree, key}) {
    const T = new TwoThree(tree);
    yield {t: 'build', tree: T.shape()};
    yield {t: 'op', op: {op: 'insert', args: [key]}};
    // the walk down to the leaf
    let x = T.root;
    for (;;) {
      yield {t: 'visit', id: x.id};
      let i = 0;
      for (; i < x.keys.length; i++) {
        yield {t: 'compare', id: x.id, key, with: x.keys[i], result: key < x.keys[i] ? '<' : '>'};
        if (key < x.keys[i]) break;
      }
      if (!x.kids.length) break;
      x = x.kids[i];
    }
    x.keys.push(key);
    x.keys.sort((a, b) => a - b);
    yield {t: 'shape', tree: T.shape(), how: 'insert', at: x.id};
    yield {t: 'name', names: {X: x.id}};
    while (x.keys.length === 3) {
      const b = x.keys[1], from = x.id;
      const wasRoot = !x.p;
      const to = T.split(x);
      yield {t: 'shape', tree: T.shape(), how: 'split', at: from, up: {key: b, from, to: to.id}};
      if (wasRoot) break;
      x = to;
      yield {t: 'name', names: {X: x.id}};
    }
    yield {t: 'done'};
    const t = T.dump();
    return {tree: t, keys: keysOf(t), valid: depth(t) >= 0};
  },
  reference({tree, key}) {
    const keys = [...keysOf(tree), key].sort((a, b) => a - b);
    return {tree, keys, valid: true};
  },
  random(rand) {
    const T = new TwoThree({keys: [1 + Math.floor(rand() * 40)]});
    const n = Math.floor(rand() * 16);
    const all = new Set(keysOf(T.dump()));
    for (let i = 0; i < n; i++) {
      const k = 1 + Math.floor(rand() * 40);
      if (!all.has(k)) (all.add(k), insertPlain(T, k));
    }
    let k = 1 + Math.floor(rand() * 40);
    while (all.has(k)) k = 1 + Math.floor(rand() * 40);
    return {tree: T.dump(), key: k};
  },
  agree: (got, want) => got.valid === want.valid && JSON.stringify(got.keys) === JSON.stringify(want.keys),
});
