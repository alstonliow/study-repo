// The partition step of quicksort and randomized selection as array events (plain TS: algorithms yield these under node).
import type {ArrayEvent} from '../families/array-events.ts';

/**
 * Partition A[lo..hi] around the pivot at slot p, in place (the pivot is swapped to the end, then one scan keeps the
 * items smaller than it on the left): yields the events and returns the pivot's final slot.
 */
export function* partition(A: number[], lo: number, hi: number, p: number): Generator<ArrayEvent, number, void> {
  yield {t: 'pick', i: p, name: 'x', lift: true};
  if (p !== hi) {
    yield {t: 'swap', i: p, j: hi};
    [A[p], A[hi]] = [A[hi], A[p]];
    yield {t: 'pointer', name: 'x', i: hi};
  }
  let i = lo;
  yield {t: 'pointer', name: 'i', i};
  for (let k = lo; k < hi; k++) {
    yield {t: 'pointer', name: 'k', i: k};
    const less = A[k] < A[hi];
    yield {t: 'compare', i: k, j: hi, op: '<', result: less};
    if (less) {
      if (i !== k) {
        yield {t: 'swap', i, j: k};
        [A[i], A[k]] = [A[k], A[i]];
      }
      i++;
      yield {t: 'pointer', name: 'i', i};
    }
  }
  yield {t: 'pointer', name: 'k', i: null};
  if (i !== hi) {
    yield {t: 'swap', i, j: hi};
    [A[i], A[hi]] = [A[hi], A[i]];
  }
  yield {t: 'pointer', name: 'x', i: null};
  yield {t: 'pointer', name: 'i', i: null};
  yield {t: 'mark', i: [i], state: 'final'};
  return i;
}

/** The slot of `value` in A[lo..hi], else the middle slot. */
export const slotOf = (A: number[], lo: number, hi: number, value: number | undefined) => {
  const k = value === undefined ? -1 : A.indexOf(value, lo);
  return k >= lo && k <= hi ? k : (lo + hi) >> 1;
};
