// note-source: 67e549e7
// Right rotation at D (notes/cs/data-structures/avl-trees, Algorithm "Right rotation at D"): a small tree with the nodes of the definition,
// D with the left child B, B's subtrees A and C, D's right subtree E, each a single node. Animation-only input.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type AN, Avl, check, keysOf} from '../src/lib/scenes/avl-model.ts';

export interface Input {
  tree: AN;
  d: number; // the key of D, a node with a left child
}
export interface Result {
  tree: AN;
  keys: number[];
  valid: boolean;
}

export const example: Input = {
  tree: {k: 40, l: {k: 20, l: {k: 10}, r: {k: 30}}, r: {k: 50}},
  d: 40,
};

export default defineAlgorithm<Input, TreeEvent, Result>({
  example,
  *run({tree, d}) {
    const T = new Avl(tree);
    const D = T.find(d), B = D.l!;
    const ids = Object.keys(T.shape().nodes);
    const byId = (i: string) => T.find(Number(i.slice(1)));
    yield {t: 'build', tree: T.shape()};
    for (const i of ids) yield {t: 'field', id: i, name: 'h', value: byId(i).h};
    yield {t: 'name', names: {D: T.id(D), B: T.id(B)}};
    const C = B.r;
    yield {t: 'name', names: {C: C ? T.id(C) : null}};
    // lines 2 to 4: B takes D's place, D becomes B's right child, C becomes D's left child
    yield T.rotateUp(B);
    T.fix(D);
    yield {t: 'field', id: T.id(D), name: 'h', value: D.h};
    T.fix(B);
    yield {t: 'field', id: T.id(B), name: 'h', value: B.h};
    yield {t: 'done'};
    const t = T.dump()!;
    return {tree: t, keys: keysOf(t), valid: check(t, -Infinity, Infinity, false) !== -2};
  },
  reference({tree}) {
    return {tree, keys: keysOf(tree), valid: true};
  },
  random(rand) {
    // a random search tree, and a node that has a left child
    const grow = (depth: number, lo: number, hi: number): AN | undefined => {
      if (hi - lo < 2 || (depth > 0 && rand() < 0.3) || depth > 4) return undefined;
      const k = lo + 1 + Math.floor(rand() * (hi - lo - 1));
      return {k, l: grow(depth + 1, lo, k), r: grow(depth + 1, k, hi)};
    };
    for (;;) {
      const tree = grow(0, 0, 100);
      if (!tree) continue;
      const withLeft: number[] = [];
      const walk = (n: AN | undefined) => {
        if (!n) return;
        if (n.l) withLeft.push(n.k);
        walk(n.l);
        walk(n.r);
      };
      walk(tree);
      if (withLeft.length) return {tree, d: withLeft[Math.floor(rand() * withLeft.length)]};
    }
  },
  agree: (got, want) => got.valid === want.valid && JSON.stringify(got.keys) === JSON.stringify(want.keys),
});
