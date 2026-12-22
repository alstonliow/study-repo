/**
 * Events of the subsetheap family (meta/SPEC.md §18.4 item 5, round 8): a min-heap whose entries are subsets of a sorted array, kept as
 * (sum, last chosen index), each popped entry giving two new ones (extend by the next element, shift the last element to the next).
 * `heap` is the heap array of entry ids after the event, so a view can move the nodes. Plain TS (no rendering imports).
 */
export interface Entry {
  id: number;
  sum: number;
  last: number; // the largest chosen index (1-based), 0 for the empty set
  subset: number[]; // the chosen indices, ascending (1-based)
}

export type SubsetEvent =
  | {t: 'init'; a: number[]; k: number}
  | {t: 'push'; entry: Entry; kind: 'start' | 'extend' | 'shift'; parent?: number; heap: number[]}
  | {t: 'pop'; entry: Entry; rank: number; heap: number[]}
  | {t: 'done'; sums: number[]; max: number};

/** The k smallest subset sums of the sorted non-negative array `a`, as heap events; returns the sums. */
export function* subsetSums(a: number[], k: number): Generator<SubsetEvent, number[], void> {
  const n = a.length;
  const byId = new Map<number, Entry>();
  const heap: number[] = [];
  let next = 0, max = 0;
  const less = (x: number, y: number) => byId.get(x)!.sum < byId.get(y)!.sum || (byId.get(x)!.sum === byId.get(y)!.sum && x < y);
  const up = (i: number) => {
    while (i > 0 && less(heap[i], heap[(i - 1) >> 1])) {
      const p = (i - 1) >> 1;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const down = (i: number) => {
    for (;;) {
      let m = i;
      for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && less(heap[c], heap[m])) m = c;
      if (m === i) return;
      [heap[i], heap[m]] = [heap[m], heap[i]];
      i = m;
    }
  };
  function* push(sum: number, subset: number[], kind: 'start' | 'extend' | 'shift', parent?: number): Generator<SubsetEvent, void, void> {
    const e: Entry = {id: next++, sum, last: subset.length ? subset[subset.length - 1] : 0, subset};
    byId.set(e.id, e);
    heap.push(e.id);
    up(heap.length - 1);
    max = Math.max(max, heap.length);
    yield {t: 'push', entry: e, kind, parent, heap: [...heap]};
  }
  yield {t: 'init', a, k};
  yield* push(0, [], 'start');
  const sums: number[] = [];
  while (sums.length < k && heap.length) {
    const top = heap[0], last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      down(0);
    }
    const e = byId.get(top)!;
    sums.push(e.sum);
    yield {t: 'pop', entry: e, rank: sums.length, heap: [...heap]};
    if (sums.length === k) break;
    if (e.last < n) {
      yield* push(e.sum + a[e.last], [...e.subset, e.last + 1], 'extend', e.id);
      if (e.last >= 1) yield* push(e.sum + a[e.last] - a[e.last - 1], [...e.subset.slice(0, -1), e.last + 1], 'shift', e.id);
    }
  }
  yield {t: 'done', sums, max};
  return sums;
}
