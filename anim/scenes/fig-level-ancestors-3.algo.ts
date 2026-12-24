// note-source: db95e3ee
// Level ancestor query la(8, 3) on the tree of exm-level-ancestors-1 (notes/cs/tree-algorithms/level-ancestors): one jump pointer, then one read in a ladder.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {decompose, example as base, shape, vid} from './fig-level-ancestors-2.algo.ts';

export interface Input {
  parent: number[];
  v: number;
  k: number;
}
export const example: Input = {...base, v: 8, k: 3};

export const log2 = (x: number) => 31 - Math.clz32(x);
export const up = (parent: number[], v: number, k: number) => {
  for (let i = 0; i < k; i++) v = parent[v - 1];
  return v;
};
/** The top of the long path of u. */
export const topOf = (parent: number[], u: number) => {
  const D = decompose(parent);
  return D.tops.find(t => D.ladders[t].includes(u) && (() => {
    let x = t;
    for (;;) {
      if (x === u) return true;
      if (!D.long[x - 1]) return false;
      x = D.long[x - 1];
    }
  })())!;
};

export default defineAlgorithm<Input, TreeEvent, number>({
  example,
  *run({parent, v, k}) {
    yield {t: 'build', tree: shape(parent)};
    yield {t: 'op', op: {op: 'la', args: [v, k]}};
    if (k === 0) {
      yield {t: 'found', id: vid(v)};
      yield {t: 'done'};
      return v;
    }
    yield {t: 'visit', id: vid(v)};
    const j = log2(k), u = up(parent, v, 2 ** j);
    yield {t: 'field', id: vid(v), name: 'jump', value: j};
    yield {t: 'visit', id: vid(u)};
    const D = decompose(parent), t = topOf(parent, u);
    yield {t: 'field', id: vid(u), name: 'ladder', value: t};
    const L = D.ladders[t], target = L[L.indexOf(u) - (k - 2 ** j)];
    yield {t: 'found', id: vid(target)};
    yield {t: 'done'};
    return target;
  },
  reference({parent, v, k}) {
    return up(parent, v, k);
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 11);
    const parent = [0, ...Array.from({length: n - 1}, (_, i) => 1 + Math.floor(rand() * (i + 1)))];
    const v = 1 + Math.floor(rand() * n);
    let d = 0;
    for (let x = v; parent[x - 1]; x = parent[x - 1]) d++;
    return {parent, v, k: Math.floor(rand() * (d + 1))};
  },
});
