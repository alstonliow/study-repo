// note-source: 6ce44d75
// Lazy propagation for range addition and range sum (notes/cs/range-queries/lazy-propagation, exm-lazy-propagation-1): a = (1, 2, 3, 4),
// add 5 to positions 0..3, then the sum of positions 0..1, which pushes the root's tag down.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';
import {nid, shape} from './fig-segment-trees-2.algo.ts';

export interface Input {
  a: number[];
  add: [number, number, number]; // i, j, delta
  query: [number, number];
}
export const example: Input = {a: [1, 2, 3, 4], add: [0, 3, 5], query: [0, 1]};

export default defineAlgorithm<Input, TreeEvent, number>({
  example,
  *run({a, add: [ai, aj, d], query: [qi, qj]}) {
    const n = a.length;
    const s = new Map<string, number>(), t = new Map<string, number>();
    const init = (l: number, r: number): number => {
      const id = nid(l, r);
      const v = l === r ? a[l] : init(l, (l + r) >> 1) + init(((l + r) >> 1) + 1, r);
      s.set(id, v);
      t.set(id, 0);
      return v;
    };
    init(0, n - 1);
    const view = (): TreeShape => shape(n, (l, r) => s.get(nid(l, r))!);
    yield {t: 'build', tree: view()};
    function* apply(l: number, r: number, delta: number): Generator<TreeEvent, void, void> {
      const id = nid(l, r);
      s.set(id, s.get(id)! + delta * (r - l + 1));
      t.set(id, t.get(id)! + delta);
      yield {t: 'shape', tree: view(), how: 'replace', at: id};
      if (l < r) yield {t: 'field', id, name: 'tag', value: `t = ${t.get(id)}`};
    }
    function* push(l: number, r: number): Generator<TreeEvent, void, void> {
      const id = nid(l, r), m = (l + r) >> 1;
      if (t.get(id) === 0) return;
      const x = t.get(id)!;
      yield* apply(l, m, x);
      yield* apply(m + 1, r, x);
      t.set(id, 0);
      yield {t: 'field', id, name: 'tag', value: 't = 0'};
    }
    function* update(l: number, r: number): Generator<TreeEvent, void, void> {
      yield {t: 'visit', id: nid(l, r)};
      if (aj < l || r < ai) return;
      if (ai <= l && r <= aj) return yield* apply(l, r, d);
      yield* push(l, r);
      const m = (l + r) >> 1;
      yield* update(l, m);
      yield* update(m + 1, r);
      s.set(nid(l, r), s.get(nid(l, m))! + s.get(nid(m + 1, r))!);
      yield {t: 'shape', tree: view(), how: 'merge', at: nid(l, r)};
    }
    function* query(l: number, r: number): Generator<TreeEvent, number, void> {
      if (qi <= l && r <= qj) {
        yield {t: 'found', id: nid(l, r)};
        return s.get(nid(l, r))!;
      }
      yield {t: 'visit', id: nid(l, r)};
      if (qj < l || r < qi) return 0;
      yield* push(l, r);
      const m = (l + r) >> 1;
      const x = yield* query(l, m);
      return x + (yield* query(m + 1, r));
    }
    yield {t: 'op', op: {op: 'update', args: [ai, aj, d]}};
    yield* update(0, n - 1);
    yield {t: 'op', op: {op: 'query', args: [qi, qj]}};
    const ans = yield* query(0, n - 1);
    yield {t: 'found', id: null};
    yield {t: 'done'};
    return ans;
  },
  reference({a, add: [i, j, d], query: [qi, qj]}) {
    const b = a.map((x, k) => (i <= k && k <= j ? x + d : x));
    return b.slice(qi, qj + 1).reduce((x, y) => x + y, 0);
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 11);
    const a = Array.from({length: n}, () => Math.floor(rand() * 20));
    const range = (): [number, number] => {
      const i = Math.floor(rand() * n);
      return [i, i + Math.floor(rand() * (n - i))];
    };
    return {a, add: [...range(), 1 + Math.floor(rand() * 9)] as [number, number, number], query: range()};
  },
});
