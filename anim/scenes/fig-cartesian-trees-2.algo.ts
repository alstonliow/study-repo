// note-source: cb39bf92
// Cartesian tree by a stack (notes/cs/tree-algorithms/cartesian-trees): the array of exm-cartesian-trees-1.
// The tree is a TreeShape over the positions (ids n0, n1, ...) after each relink.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeShape} from '../src/lib/families/tree-events.ts';

export interface Input {
  A: number[];
}
export interface Result {
  left: (number | null)[];
  right: (number | null)[];
  root: number;
}

export type CartEvent =
  | {t: 'init'}
  | {t: 'next'; i: number} // for i: last ← nil
  | {t: 'test'; i: number; top: number | null; larger: boolean} // S not empty and A[top(S)] > A[i]
  | {t: 'pop'; i: number; j: number} // last ← pop(S)
  | {t: 'left'; i: number; last: number | null; tree: TreeShape} // left[i] ← last
  | {t: 'right'; i: number; top: number | null; tree: TreeShape} // if S not empty: right[top(S)] ← i
  | {t: 'push'; i: number}
  | {t: 'done'; root: number};

export const example: Input = {A: [8, 7, 2, 8, 6, 9, 4, 5]};
export const nid = (i: number) => `n${i}`;

export default defineAlgorithm<Input, CartEvent, Result>({
  example,
  *run({A}) {
    const n = A.length;
    const left: (number | null)[] = Array(n).fill(null), right: (number | null)[] = Array(n).fill(null);
    // the tree of the positions 0..upto: nodes with their children; `root` is where it hangs
    const shape = (upto: number, root: number | null): TreeShape => {
      const nodes: TreeShape['nodes'] = {};
      for (let j = 0; j <= upto; j++)
        nodes[nid(j)] = {keys: [A[j]], children: [left[j] === null ? null : nid(left[j]!), right[j] === null ? null : nid(right[j]!)]};
      return {root: root === null ? null : nid(root), nodes};
    };
    const S: number[] = [];
    yield {t: 'init'};
    for (let i = 0; i < n; i++) {
      yield {t: 'next', i};
      let last: number | null = null;
      const mainRoot = S.length ? S[0] : null; // the root of the tree built so far
      for (;;) {
        const top = S.length ? S[S.length - 1] : null;
        const larger = top !== null && A[top] > A[i];
        yield {t: 'test', i, top, larger};
        if (!larger) break;
        last = S.pop()!;
        yield {t: 'pop', i, j: last};
      }
      left[i] = last;
      yield {t: 'left', i, last, tree: shape(i, mainRoot)};
      const top = S.length ? S[S.length - 1] : null;
      if (top !== null) right[top] = i;
      yield {t: 'right', i, top, tree: shape(i, top === null ? i : S[0])};
      S.push(i);
      yield {t: 'push', i};
    }
    yield {t: 'done', root: S[0]};
    return {left, right, root: S[0]};
  },
  reference({A}) {
    const left: (number | null)[] = Array(A.length).fill(null), right: (number | null)[] = Array(A.length).fill(null);
    const build = (lo: number, hi: number): number | null => {
      if (lo > hi) return null;
      let m = lo;
      for (let j = lo; j <= hi; j++) if (A[j] < A[m]) m = j;
      left[m] = build(lo, m - 1);
      right[m] = build(m + 1, hi);
      return m;
    };
    const root = build(0, A.length - 1)!;
    return {left, right, root};
  },
  random(rand) {
    return {A: Array.from({length: 1 + Math.floor(rand() * 12)}, () => 1 + Math.floor(rand() * 9))};
  },
});
