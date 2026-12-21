// note-source: d50cbe5f
// Segment tree operations (notes/cs/range-queries/segment-trees): the tree of exm-segment-trees-1 (min over a = 5 3 8 1 4 7 2 6), the build,
// query(2, 6), then update(3, 9) (the animation's own update, as the Fenwick scene's add).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';

export interface Input {
  a: number[];
  query: [number, number];
  update: [number, number]; // position, new value
}
export interface Result {
  query: number;
  root: number; // the root's value after the update
}

export const example: Input = {a: [5, 3, 8, 1, 4, 7, 2, 6], query: [2, 6], update: [3, 9]};

export const nid = (l: number, r: number) => `n${l}_${r}`;
export const span = (id: string): [number, number] => {
  const [l, r] = id.slice(1).split('_').map(Number);
  return [l, r];
};

/** The tree over [0, n-1]; `s` gives a node's stored value, '∅' while it is not computed. */
export function shape(n: number, s: (l: number, r: number) => number | '∅'): TreeShape {
  const nodes: TreeShape['nodes'] = {};
  const go = (l: number, r: number): string => {
    const id = nid(l, r);
    if (l === r) nodes[id] = {keys: [s(l, r)], children: []};
    else {
      const m = (l + r) >> 1;
      nodes[id] = {keys: [s(l, r)], children: [go(l, m), go(m + 1, r)]};
    }
    return id;
  };
  return {root: go(0, n - 1), nodes};
}

export default defineAlgorithm<Input, TreeEvent, Result>({
  example,
  *run({a, query: [qi, qj], update: [ui, ux]}) {
    const n = a.length;
    const a2 = [...a];
    const val = new Map<string, number>();
    const view = (): TreeShape => shape(n, (l, r) => val.get(nid(l, r)) ?? '∅');
    for (let i = 0; i < n; i++) val.set(nid(i, i), a2[i]);
    // Build: the leaves are known; the inner nodes are computed level by level, deepest first
    const levels: [number, number][][] = [];
    const innerVal = new Map<string, number>();
    const fill = (l: number, r: number, d: number): number => {
      if (l === r) return a2[l];
      const m = (l + r) >> 1;
      const v = Math.min(fill(l, m, d + 1), fill(m + 1, r, d + 1));
      innerVal.set(nid(l, r), v);
      (levels[d] ??= []).push([l, r]);
      return v;
    };
    fill(0, n - 1, 0);
    yield {t: 'build', tree: view()};
    for (const level of levels.slice().reverse()) {
      for (const [l, r] of level) val.set(nid(l, r), innerVal.get(nid(l, r))!);
      yield {t: 'shape', tree: view(), how: 'replace', at: level.length === 1 ? nid(...level[0]) : undefined};
    }
    // query(qi, qj)
    yield {t: 'op', op: {op: 'query', args: [qi, qj]}};
    const q = function* (l: number, r: number): Generator<TreeEvent, number, void> {
      if (qi <= l && r <= qj) {
        yield {t: 'found', id: nid(l, r)};
        return val.get(nid(l, r))!;
      }
      yield {t: 'visit', id: nid(l, r)};
      if (qj < l || r < qi) return Infinity;
      const m = (l + r) >> 1;
      const x = yield* q(l, m);
      const y = yield* q(m + 1, r);
      return Math.min(x, y);
    };
    const answer = yield* q(0, n - 1);
    yield {t: 'found', id: null};
    // update(ui, ux)
    yield {t: 'op', op: {op: 'update', args: [ui, ux]}};
    const path: [number, number][] = [];
    for (let l = 0, r = n - 1; ; ) {
      path.push([l, r]);
      yield {t: 'visit', id: nid(l, r)};
      if (l === r) break;
      const m = (l + r) >> 1;
      if (ui <= m) r = m;
      else l = m + 1;
    }
    a2[ui] = ux;
    val.set(nid(ui, ui), ux);
    yield {t: 'shape', tree: view(), how: 'replace', at: nid(ui, ui)};
    for (const [l, r] of path.slice(0, -1).reverse()) {
      const m = (l + r) >> 1;
      val.set(nid(l, r), Math.min(val.get(nid(l, m))!, val.get(nid(m + 1, r))!));
      yield {t: 'shape', tree: view(), how: 'replace', at: nid(l, r)};
    }
    yield {t: 'done'};
    return {query: answer, root: val.get(nid(0, n - 1))!};
  },
  reference({a, query: [i, j], update: [ui, ux]}) {
    const b = [...a];
    b[ui] = ux;
    return {query: Math.min(...a.slice(i, j + 1)), root: Math.min(...b)};
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 11);
    const a = Array.from({length: n}, () => 1 + Math.floor(rand() * 20));
    const i = Math.floor(rand() * n), j = i + Math.floor(rand() * (n - i));
    return {a, query: [i, j], update: [Math.floor(rand() * n), 1 + Math.floor(rand() * 20)]};
  },
});
