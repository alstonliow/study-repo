// note-source: bde4cde6
// Mex of a sliding window (notes/cs/range-queries/mex-and-mode-queries, exm-mex-and-mode-queries-1): the sequence 1 0 3 2, windows of three,
// a segment tree over the values 0..3 that stores how many values below a node have a positive count.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';
import {nid, shape} from './fig-segment-trees-2.algo.ts';

export interface Input {
  seq: number[];
  k: number; // window length; the values are 0..k
}
export const example: Input = {seq: [1, 0, 3, 2], k: 3};

export const windowOf = (seq: number[], k: number, w: number) => seq.slice(w, w + k);

export default defineAlgorithm<Input, TreeEvent, number[]>({
  example,
  *run({seq, k}) {
    const cnt = Array<number>(k + 1).fill(0);
    for (const x of seq.slice(0, k)) cnt[x]++;
    const stored = (l: number, r: number) => cnt.slice(l, r + 1).filter(c => c > 0).length;
    const view = (): TreeShape => shape(k + 1, stored);
    yield {t: 'build', tree: view()};
    const out: number[] = [];
    const mex = function* (): Generator<TreeEvent, number, void> {
      yield {t: 'op', op: {op: 'mex', args: []}};
      let l = 0, r = k;
      yield {t: 'visit', id: nid(l, r)};
      while (l < r) {
        const m = (l + r) >> 1;
        if (stored(l, m) < m - l + 1) r = m;
        else l = m + 1;
        yield {t: 'visit', id: nid(l, r)};
      }
      yield {t: 'found', id: nid(l, l)};
      return l;
    };
    out.push(yield* mex());
    for (let w = 1; w + k <= seq.length; w++) {
      const rem = seq[w - 1], add = seq[w + k - 1];
      yield {t: 'op', op: {op: 'slide', args: [rem, add]}};
      for (const [x, d] of [[rem, -1], [add, 1]] as const) {
        const before = cnt[x] > 0;
        cnt[x] += d;
        if (before === cnt[x] > 0) continue;
        // the leaf of x, then its ancestors up to the root
        const path: [number, number][] = [];
        for (let l = 0, r = k; ; ) {
          path.push([l, r]);
          if (l === r) break;
          const m = (l + r) >> 1;
          if (x <= m) r = m;
          else l = m + 1;
        }
        for (const [l, r] of path.reverse()) yield {t: 'shape', tree: view(), how: 'replace', at: nid(l, r)};
      }
      out.push(yield* mex());
    }
    yield {t: 'done'};
    return out;
  },
  reference({seq, k}) {
    const out: number[] = [];
    for (let w = 0; w + k <= seq.length; w++) {
      const s = new Set(seq.slice(w, w + k));
      let m = 0;
      while (s.has(m)) m++;
      out.push(m);
    }
    return out;
  },
  random(rand) {
    const k = 1 + Math.floor(rand() * 5);
    return {k, seq: Array.from({length: k + 1 + Math.floor(rand() * 5)}, () => Math.floor(rand() * (k + 1)))};
  },
});
