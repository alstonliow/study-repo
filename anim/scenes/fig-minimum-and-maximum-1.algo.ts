// note-source: af45ca2e
// Minimum and maximum in pairs (notes/cs/selection/minimum-and-maximum): the seven numbers of the note's example.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: number[] = [5, 9, 2, 7, 4, 8, 1];

export default defineAlgorithm<number[], ArrayEvent, [number, number]>({
  example,
  *run(A) {
    const n = A.length;
    let cmp = 0, mi: number, Mi: number, i: number;
    yield {t: 'var', name: 'cmp', value: 0};
    if (n % 2 === 1) {
      mi = Mi = 0;
      i = 1;
      yield {t: 'pick', i: 0, name: 'm'};
    } else {
      yield {t: 'var', name: 'cmp', value: ++cmp};
      const lt = A[0] < A[1];
      yield {t: 'compare', i: 0, j: 1, op: '<', result: lt};
      mi = lt ? 0 : 1;
      Mi = lt ? 1 : 0;
      yield {t: 'pointer', name: 'm', i: mi};
      i = 2;
    }
    yield {t: 'pointer', name: 'M', i: Mi, on: 'top'};
    yield {t: 'var', name: 'm', value: A[mi]};
    yield {t: 'var', name: 'M', value: A[Mi]};
    for (; i + 1 < n; i += 2) {
      const lt = A[i] < A[i + 1];
      const [x, y] = lt ? [i, i + 1] : [i + 1, i];
      yield {t: 'var', name: 'cmp', value: ++cmp};
      yield {t: 'compare', i, j: i + 1, op: '<', result: lt};
      yield {t: 'var', name: 'cmp', value: ++cmp};
      const newMin = A[x] < A[mi];
      yield {t: 'compare', i: x, j: mi, op: '<', result: newMin};
      if (newMin) {
        mi = x;
        yield {t: 'var', name: 'm', value: A[mi]};
        yield {t: 'pointer', name: 'm', i: mi};
      }
      yield {t: 'var', name: 'cmp', value: ++cmp};
      const newMax = A[y] > A[Mi];
      yield {t: 'compare', i: y, j: Mi, op: '>', result: newMax};
      if (newMax) {
        Mi = y;
        yield {t: 'var', name: 'M', value: A[Mi]};
        yield {t: 'pointer', name: 'M', i: Mi, on: 'top'};
      }
    }
    yield {t: 'final', i: [mi, Mi]};
    return [A[mi], A[Mi]];
  },
  reference: A => [Math.min(...A), Math.max(...A)],
  random: rand => Array.from({length: 2 + Math.floor(rand() * 8)}, () => Math.floor(rand() * 20)),
});
