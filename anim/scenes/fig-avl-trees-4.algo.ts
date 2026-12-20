// note-source: 0e3cf113
// Rebalance(B) (notes/cs/data-structures/avl-trees, Algorithm "Rebalance"): a node B of skew +2 repaired twice, by one left rotation
// (the right child has skew +1) and by the double rotation (the right child has skew -1). Animation-only input.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type AN, Avl, type Node, check, keysOf, skew, skewText} from '../src/lib/scenes/avl-model.ts';

export interface Run {
  tree: AN;
  b: number; // the key of B, the root of the tree, of skew +2 or -2 with height-balanced subtrees
}
export interface Input {
  runs: Run[];
}
export interface Result {
  trees: AN[];
  keys: number[][];
  valid: boolean;
}

export const example: Input = {
  runs: [
    // skew(B.right) = +1: B = 20, A = 10, F = 40 with the left child 30 and the right child 50, which has a child 60
    {tree: {k: 20, l: {k: 10}, r: {k: 40, l: {k: 30}, r: {k: 50, r: {k: 60}}}}, b: 20},
    // skew(B.right) = -1: F = 60 has the left child 40, which has a child 30, and the right child 70
    {tree: {k: 20, l: {k: 10}, r: {k: 60, l: {k: 40, l: {k: 30}}, r: {k: 70}}}, b: 20},
  ],
};

export default defineAlgorithm<Input, TreeEvent, Result>({
  example,
  *run({runs}) {
    const trees: AN[] = [];
    for (const [i, {tree, b}] of runs.entries()) {
      const T = new Avl(tree, String.fromCharCode(97 + i));
      const B = T.find(b);
      const shown = new Map<string, string>(); // the skew pill of every node
      const pre = (n: Node | null): Node[] => (n ? [n, ...pre(n.l), ...pre(n.r)] : []);
      const refresh = function* (n: Node): Generator<TreeEvent, void, void> {
        const t = skewText(skew(n));
        if (shown.get(T.id(n)) === t) return;
        shown.set(T.id(n), t);
        yield {t: 'field', id: T.id(n), name: 'skew', value: t};
      };
      // x takes its parent's place; the parent's height and then x's are recomputed, and their skews shown
      const rotate = function* (x: Node): Generator<TreeEvent, void, void> {
        const p = x.p!;
        yield T.rotateUp(x);
        T.fix(p);
        yield* refresh(p);
        T.fix(x);
        yield* refresh(x);
      };
      yield i === 0 ? {t: 'build', tree: T.shape()} : {t: 'shape', tree: T.shape(), how: 'replace'};
      for (const n of pre(T.root)) yield* refresh(n);
      yield {t: 'op', op: {op: 'rebalance', args: [b]}};
      yield {t: 'name', names: {B: T.id(B)}};
      const side = skew(B) === 2 ? 1 : -1; // 1: the right subtree is the tall one
      const kid = (n: Node, s: number) => (s > 0 ? n.r! : n.l!);
      yield {t: 'visit', id: T.id(B)};
      const F = kid(B, side);
      yield {t: 'visit', id: T.id(F)};
      if (skew(F) === -side) yield* rotate(kid(F, -side)); // right rotation at B.right (left at B.left)
      yield* rotate(kid(B, side)); // left rotation at B (right)
      trees.push(T.dump()!);
    }
    yield {t: 'done'};
    return {trees, keys: trees.map(keysOf), valid: trees.every(t => check(t) !== -2)};
  },
  reference({runs}) {
    return {trees: [], keys: runs.map(r => keysOf(r.tree)), valid: true};
  },
  random(rand) {
    // a node of skew +2 or -2 whose subtrees are AVL trees of heights a and a+2
    const gen = (h: number): {l?: unknown; r?: unknown} | null => {
      if (h < 0) return null;
      const w = rand();
      const [a, b] = w < 0.34 ? [h - 1, h - 1] : w < 0.67 ? [h - 1, h - 2] : [h - 2, h - 1];
      return {l: gen(a), r: gen(b)};
    };
    type S = {l?: S | null; r?: S | null} | null;
    const runs: Run[] = [];
    const n = 1 + Math.floor(rand() * 2);
    for (let i = 0; i < n; i++) {
      const a = Math.floor(rand() * 3) - 1;
      const sign = rand() < 0.5 ? 1 : -1;
      const small = gen(a) as S, tall = gen(a + 2) as S;
      const s: S = sign > 0 ? {l: small, r: tall} : {l: tall, r: small};
      let k = 0;
      const label = (x: S): AN | undefined => {
        if (!x) return undefined;
        const l = label(x.l ?? null);
        k += 1 + Math.floor(rand() * 3);
        const node: AN = {k, l, r: undefined};
        node.r = label(x.r ?? null);
        return node;
      };
      const tree = label(s)!;
      runs.push({tree, b: tree.k});
    }
    return {runs};
  },
  agree: (got, want) => got.valid === want.valid && JSON.stringify(got.keys) === JSON.stringify(want.keys),
});
