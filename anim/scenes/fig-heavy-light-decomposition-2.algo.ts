// note-source: ccf7e0b2
// Path maximum by heavy-light decomposition (notes/cs/tree-algorithms/heavy-light-decomposition, exm-hld-2): the maximum of the values on
// the path from 7 to 10, one heavy path (one range of the array) at a time.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {example as base, kidsOf, layout, shape, vid} from './fig-heavy-light-decomposition-1.algo.ts';

export interface Input {
  parent: number[];
  a: number[];
  u: number;
  w: number;
}
export const example: Input = {...base, u: 7, w: 10};

/** The range of positions of one step of the walk, with the endpoints after the swap: "lo,hi,u,w". */
export const rangeText = (lo: number, hi: number, u: number, w: number) => `${lo},${hi},${u},${w}`;

export default defineAlgorithm<Input, TreeEvent, number>({
  example,
  *run({parent, a, u, w}) {
    const L = layout(parent);
    yield {t: 'build', tree: shape(parent)};
    yield {t: 'op', op: {op: 'pathmax', args: [u, w]}};
    let r = -Infinity;
    const at = (pos: number) => L.pos.indexOf(pos) + 1;
    const maxOn = (lo: number, hi: number) => {
      let m = -Infinity;
      for (let p = lo; p <= hi; p++) m = Math.max(m, a[at(p) - 1]);
      return m;
    };
    while (L.head[u - 1] !== L.head[w - 1]) {
      if (L.depth[L.head[u - 1] - 1] < L.depth[L.head[w - 1] - 1]) [u, w] = [w, u];
      const lo = L.pos[L.head[u - 1] - 1], hi = L.pos[u - 1];
      r = Math.max(r, maxOn(lo, hi));
      yield {t: 'field', id: vid(u), name: 'rng', value: rangeText(lo, hi, u, w)};
      u = parent[L.head[u - 1] - 1];
      yield {t: 'visit', id: vid(u)};
    }
    const lo = Math.min(L.pos[u - 1], L.pos[w - 1]), hi = Math.max(L.pos[u - 1], L.pos[w - 1]);
    r = Math.max(r, maxOn(lo, hi));
    yield {t: 'field', id: vid(L.pos[u - 1] >= L.pos[w - 1] ? u : w), name: 'rng', value: rangeText(lo, hi, u, w)};
    yield {t: 'found', id: null};
    yield {t: 'done'};
    void kidsOf;
    return r;
  },
  reference({parent, a, u, w}) {
    const depth = layout(parent).depth;
    let m = -Infinity;
    while (u !== w) {
      if (depth[u - 1] < depth[w - 1]) [u, w] = [w, u];
      m = Math.max(m, a[u - 1]);
      u = parent[u - 1];
    }
    return Math.max(m, a[u - 1]);
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 11);
    return {
      parent: [0, ...Array.from({length: n - 1}, (_, k) => 1 + Math.floor(rand() * (k + 1)))],
      a: Array.from({length: n}, () => 1 + Math.floor(rand() * 20)),
      u: 1 + Math.floor(rand() * n), w: 1 + Math.floor(rand() * n),
    };
  },
});
