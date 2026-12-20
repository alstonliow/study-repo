// note-source: c09772f3
// Counting the keys in [a, b] with subtree sizes (notes/cs/range-queries/range-trees, figure fig-augmented-search-trees-1):
// below(b, ≤) − below(a, <), each one walk down a search path.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';

export interface T {
  k: number;
  l?: T;
  r?: T;
}
export interface Input {
  tree: T;
  a: number;
  b: number;
}

/** The figure's tree: keys 1..11, 13, 14, 15 (no 12). */
export const example: Input = {
  tree: {k: 8,
    l: {k: 4, l: {k: 2, l: {k: 1}, r: {k: 3}}, r: {k: 6, l: {k: 5}, r: {k: 7}}},
    r: {k: 13, l: {k: 10, l: {k: 9}, r: {k: 11}}, r: {k: 15, l: {k: 14}}}},
  a: 5,
  b: 12,
};

const id = (k: number) => `k${k}`;
export const size = (t?: T): number => (t ? 1 + size(t.l) + size(t.r) : 0);
export const keysOf = (t?: T): number[] => (t ? [...keysOf(t.l), t.k, ...keysOf(t.r)] : []);

export function shape(t: T): TreeShape {
  const nodes: TreeShape['nodes'] = {};
  const go = (n: T) => {
    nodes[id(n.k)] = {keys: [n.k], children: [n.l ? id(n.l.k) : null, n.r ? id(n.r.k) : null]};
    if (n.l) go(n.l);
    if (n.r) go(n.r);
  };
  go(t);
  return {root: id(t.k), nodes};
}

export default defineAlgorithm<Input, TreeEvent, number>({
  example,
  *run({tree, a, b}) {
    yield {t: 'build', tree: shape(tree)};
    // the sizes, children before parents
    const sizes = function* (n?: T): Generator<TreeEvent, void, void> {
      if (!n) return;
      yield* sizes(n.l);
      yield* sizes(n.r);
      yield {t: 'field', id: id(n.k), name: 'size', value: size(n)};
    };
    yield* sizes(tree);
    // below(x, ≺): the keys k with k ≺ x; one walk, each step to the right takes the left subtree and the node
    const below = function* (x: number, strict: boolean): Generator<TreeEvent, number, void> {
      yield {t: 'op', op: {op: 'below', args: [x, strict ? '<' : '≤']}};
      let r = 0, X: T | undefined = tree;
      while (X) {
        yield {t: 'visit', id: id(X.k)};
        const yes = strict ? X.k < x : X.k <= x;
        yield {t: 'compare', id: id(X.k), key: X.k, with: x, result: X.k < x ? '<' : X.k === x ? '=' : '>'};
        if (yes) {
          r += size(X.l) + 1;
          yield {t: 'field', id: id(X.k), name: 'r', value: r};
          X = X.r;
        } else X = X.l;
      }
      yield {t: 'found', id: null};
      return r;
    };
    const hi = yield* below(b, false);
    const lo = yield* below(a, true);
    yield {t: 'done'};
    return hi - lo;
  },
  reference({tree, a, b}) {
    return keysOf(tree).filter(k => a <= k && k <= b).length;
  },
  random(rand) {
    const keys = new Set<number>();
    const n = 1 + Math.floor(rand() * 14);
    while (keys.size < n) keys.add(1 + Math.floor(rand() * 30));
    let root: T | undefined;
    const put = (t: T | undefined, k: number): T => (!t ? {k} : k < t.k ? {...t, l: put(t.l, k)} : {...t, r: put(t.r, k)});
    for (const k of keys) root = put(root, k);
    const a = 1 + Math.floor(rand() * 30), b = a + Math.floor(rand() * (31 - a));
    return {tree: root!, a, b};
  },
  agree: (x, y) => x === y,
});
