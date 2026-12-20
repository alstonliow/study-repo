// note-source: ed97e836
// Binary search (notes/cs/sorting/binary-search): the sorted array of the note's figure, searching for 11.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example = {A: [1, 3, 4, 6, 8, 9, 11, 14, 17], key: 11};

export default defineAlgorithm<typeof example, ArrayEvent, number>({
  example,
  *run({A, key}) {
    let lo = 0, hi = A.length;
    yield {t: 'var', name: 'lo', value: lo};
    yield {t: 'var', name: 'hi', value: hi};
    while (lo < hi) {
      yield {t: 'range', lo, hi: hi - 1};
      const m = lo + Math.floor((hi - lo) / 2);
      yield {t: 'var', name: 'm', value: m};
      yield {t: 'pointer', name: 'm', i: m};
      yield {t: 'probe', i: m, key, op: '=', result: key === A[m]};
      if (key === A[m]) {
        yield {t: 'final', i: [m]};
        yield {t: 'done', values: A};
        return m;
      }
      yield {t: 'probe', i: m, key, op: '>', result: key < A[m]};
      if (key < A[m]) {
        hi = m;
        yield {t: 'var', name: 'hi', value: hi};
      } else {
        lo = m + 1;
        yield {t: 'var', name: 'lo', value: lo};
      }
    }
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'done', values: A};
    return -1;
  },
  reference: ({A, key}) => A.indexOf(key),
  random(rand) {
    const A = Array.from(new Set(Array.from({length: 3 + Math.floor(rand() * 8)}, () => Math.floor(rand() * 30)))).sort((x, y) => x - y);
    return {A, key: rand() < 0.5 ? A[Math.floor(rand() * A.length)] : Math.floor(rand() * 30)};
  },
  agree: (got, want) => got === want,
});
