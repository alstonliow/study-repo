// note-source: 0a6e031e
// Interval search (notes/cs/data-structures/interval-trees, example exm-interval-tree-search): the interval tree of the example,
// searched for an interval overlapping [22, 25] and then one overlapping [11, 14].
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';

export interface I {
  lo: number;
  hi: number;
  l?: I;
  r?: I;
}
export interface Input {
  tree: I;
  queries: [number, number][];
}
export interface Found {
  q: [number, number];
  found: [number, number] | null;
}

export const example: Input = {
  tree: {lo: 16, hi: 21,
    l: {lo: 8, hi: 9, l: {lo: 5, hi: 8, l: {lo: 0, hi: 3}, r: {lo: 6, hi: 10}}, r: {lo: 15, hi: 23}},
    r: {lo: 25, hi: 30, l: {lo: 17, hi: 19, r: {lo: 19, hi: 20}}, r: {lo: 26, hi: 26}}},
  queries: [[22, 25], [11, 14]],
};

export const id = (n: {lo: number; hi: number}) => `i${n.lo}-${n.hi}`;
export const label = (n: {lo: number; hi: number}) => `[${n.lo},${n.hi}]`;
export const overlaps = (n: {lo: number; hi: number}, q: [number, number]) => n.lo <= q[1] && q[0] <= n.hi;
export const maxOf = (n?: I): number => (n ? Math.max(n.hi, maxOf(n.l), maxOf(n.r)) : -Infinity);
const all = (n?: I): I[] => (n ? [...all(n.l), n, ...all(n.r)] : []);

export function shape(t: I): TreeShape {
  const nodes: TreeShape['nodes'] = {};
  const go = (n: I) => {
    nodes[id(n)] = {keys: [label(n)], children: [n.l ? id(n.l) : null, n.r ? id(n.r) : null]};
    if (n.l) go(n.l);
    if (n.r) go(n.r);
  };
  go(t);
  return {root: id(t), nodes};
}

export default defineAlgorithm<Input, TreeEvent, Found[]>({
  example,
  *run({tree, queries}) {
    yield {t: 'build', tree: shape(tree)};
    const maxes = function* (n?: I): Generator<TreeEvent, void, void> {
      if (!n) return;
      yield* maxes(n.l);
      yield* maxes(n.r);
      yield {t: 'field', id: id(n), name: 'max', value: maxOf(n)};
    };
    yield* maxes(tree);
    const out: Found[] = [];
    for (const q of queries) {
      yield {t: 'op', op: {op: 'search', args: [q[0], q[1]]}};
      let x: I | undefined = tree;
      while (x) {
        yield {t: 'visit', id: id(x)};
        if (overlaps(x, q)) break;
        if (x.l) {
          const m = maxOf(x.l);
          yield {t: 'compare', id: id(x), key: `low ${q[0]}`, with: `max ${m}`, result: q[0] < m ? '<' : q[0] === m ? '=' : '>'};
          x = m >= q[0] ? x.l : x.r;
        } else x = x.r;
      }
      yield {t: 'found', id: x ? id(x) : null};
      out.push({q, found: x ? [x.lo, x.hi] : null});
    }
    yield {t: 'done'};
    return out;
  },
  reference({tree, queries}) {
    return queries.map(q => {
      const f = all(tree).find(n => overlaps(n, q));
      return {q, found: f ? [f.lo, f.hi] : null};
    });
  },
  random(rand) {
    const lows = new Set<number>();
    const n = 1 + Math.floor(rand() * 10);
    while (lows.size < n) lows.add(Math.floor(rand() * 40));
    let root: I | undefined;
    const put = (t: I | undefined, x: I): I => (!t ? x : x.lo < t.lo ? {...t, l: put(t.l, x)} : {...t, r: put(t.r, x)});
    for (const lo of lows) root = put(root, {lo, hi: lo + Math.floor(rand() * 12)});
    const q = (): [number, number] => {
      const a = Math.floor(rand() * 45);
      return [a, a + Math.floor(rand() * 8)];
    };
    return {tree: root!, queries: [q(), q()]};
  },
  agree: (got, want) =>
    got.length === want.length &&
    got.every((g, i) => g.found === null ? want[i].found === null : want[i].found !== null && overlaps({lo: g.found[0], hi: g.found[1]}, g.q)),
});
