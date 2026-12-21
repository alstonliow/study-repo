// note-source: 9eb905f9
// Container with most water (notes/cs/algorithm-patterns/two-pointers): the six heights of the note's example.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: number[] = [2, 7, 3, 6, 5, 4];

export default defineAlgorithm<number[], ArrayEvent, number>({
  example,
  *run(h) {
    let l = 0, r = h.length - 1, best = 0, at: [number, number] = [0, 0];
    yield {t: 'pointer', name: 'ℓ', i: l};
    yield {t: 'pointer', name: 'r', i: r};
    yield {t: 'var', name: 'best', value: 0};
    while (l < r) {
      yield {t: 'range', lo: l, hi: r};
      const area = (r - l) * Math.min(h[l], h[r]);
      yield {t: 'var', name: 'area', value: area};
      if (area > best) {
        best = area;
        at = [l, r];
        yield {t: 'var', name: 'best', value: best};
      }
      const left = h[l] <= h[r];
      yield {t: 'compare', i: l, j: r, op: '≤', result: left};
      if (left) l++;
      else r--;
      yield {t: 'pointer', name: left ? 'ℓ' : 'r', i: left ? l : r};
    }
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'final', i: at};
    return best;
  },
  reference(h) {
    let best = 0;
    for (let i = 0; i < h.length; i++) for (let j = i + 1; j < h.length; j++) best = Math.max(best, (j - i) * Math.min(h[i], h[j]));
    return best;
  },
  random: rand => Array.from({length: 2 + Math.floor(rand() * 8)}, () => 1 + Math.floor(rand() * 9)),
});
