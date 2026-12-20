// note-source: 35c2977a
// AVL insert with global rebalance (notes/cs/data-structures/avl-trees, Algorithm "AVL insert or delete with global rebalance"):
// the keys 1 to 7 inserted one after another into an empty tree. In sorted order every repair is a single left rotation. Animation-only input.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type AN, Avl, type Node, check, height, keysOf, skew, skewText} from '../src/lib/scenes/avl-model.ts';

export interface Input {
  keys: number[];
}
export interface Result {
  tree: AN | null;
  keys: number[];
  valid: boolean;
}

export const example: Input = {keys: [1, 2, 3, 4, 5, 6, 7]};

export default defineAlgorithm<Input, TreeEvent, Result>({
  example,
  *run({keys}) {
    const T = new Avl(null);
    const shown = new Map<string, string>(); // what each node's height and skew pills say
    const show = function* (n: Node, name: 'h' | 'skew'): Generator<TreeEvent, void, void> {
      const v = name === 'h' ? String(n.h) : skewText(skew(n));
      const id = `${T.id(n)}.${name}`;
      if (shown.get(id) === v) return;
      shown.set(id, v);
      yield {t: 'field', id: T.id(n), name, value: v};
    };
    yield {t: 'build', tree: T.shape()};
    for (const k of keys) {
      yield {t: 'op', op: {op: 'insert', args: [k]}};
      let par: Node | null = null, cur = T.root;
      while (cur) {
        yield {t: 'visit', id: T.id(cur)};
        par = cur;
        cur = k < cur.k ? cur.l : cur.r;
      }
      const leaf: Node = {k, p: par, l: null, r: null, h: 0};
      if (!par) T.root = leaf;
      else if (k < par.k) par.l = leaf;
      else par.r = leaf;
      yield {t: 'shape', tree: T.shape(), how: 'insert', at: T.id(leaf)};
      // the loop of the algorithm
      let X: Node | null = leaf;
      while (X) {
        yield {t: 'name', names: {X: T.id(X)}};
        X.h = 1 + Math.max(height(X.l), height(X.r));
        yield* show(X, 'h');
        if (Math.abs(skew(X)) === 2) {
          yield* show(X, 'skew'); // the skew is shown only where it matters
          // rebalance(X): the tall child F; an inner rotation first if F leans the other way
          const side = skew(X) > 0 ? 1 : -1;
          const kid = (n: Node, s: number) => (s > 0 ? n.r! : n.l!);
          const rotate = function* (x: Node): Generator<TreeEvent, void, void> {
            const p = x.p!;
            yield T.rotateUp(x);
            T.fix(p);
            yield* show(p, 'h');
            if (shown.has(`${T.id(p)}.skew`)) yield* show(p, 'skew');
            T.fix(x);
            yield* show(x, 'h');
          };
          const F = kid(X, side);
          if (skew(F) === -side) yield* rotate(kid(F, -side));
          yield* rotate(kid(X, side));
          X = X.p!; // the root of the rebalanced subtree
          yield {t: 'name', names: {X: T.id(X)}};
        }
        X = X.p;
      }
    }
    yield {t: 'done'};
    const t = T.dump() ?? null;
    return {tree: t, keys: keysOf(t), valid: check(t) !== -2};
  },
  reference({keys}) {
    return {tree: null, keys: [...keys].sort((a, b) => a - b), valid: true};
  },
  random(rand) {
    const keys: number[] = [];
    const n = 1 + Math.floor(rand() * 14);
    while (keys.length < n) {
      const k = 1 + Math.floor(rand() * 40);
      if (!keys.includes(k)) keys.push(k);
    }
    return {keys};
  },
  agree: (got, want) => got.valid === want.valid && JSON.stringify(got.keys) === JSON.stringify(want.keys),
});
