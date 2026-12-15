/**
 * Heaps as a family op (meta/SPEC.md §18.4 item 6): a binary min-heap kept in
 * an array, shown in layout C as a tree linked to the array view. Node ids
 * are `n<slot>`, so `slotOf` is the number after the n. `heapScript` runs an
 * operation script (insert k, extract-min) and yields the tree family's
 * events: a sift is visits, comparisons and key swaps, which playTree shows
 * in the tree and the array at once; an extraction moves the last key to the
 * root and takes the last node out (its slot empties). The Fibonacci heap's
 * root list is in pointer-events.ts (fibShape). Plain TS (no rendering
 * imports).
 */
import {parseOps, type Op} from '../ops.ts';
import type {Key, TreeEvent, TreeShape} from './tree-events.ts';

export const slotOf = (id: string) => Number(id.slice(1));
const id = (i: number) => `n${i}`;

/** The tree of a heap array: slot i's children are slots 2i + 1 and 2i + 2. */
export function heapShape(keys: Key[]): TreeShape {
  return {
    root: keys.length ? 'n0' : null,
    nodes: Object.fromEntries(keys.map((k, i) => [id(i), {keys: [k], children: [2 * i + 1, 2 * i + 2].filter(j => j < keys.length).map(id)}])),
  };
}

export type HeapOrder = 'min' | 'max';

/** Whether x belongs above y in a heap of this order (equal keys: either). */
const above = (order: HeapOrder) => (x: number, y: number) => (order === 'min' ? x <= y : x >= y);

/** Whether a is a heap of the order (min by default). */
export const isHeap = (a: number[], order: HeapOrder = 'min') => a.every((v, i) => i === 0 || above(order)(a[(i - 1) >> 1], v));

/**
 * Heapify down from slot i in the first `size` slots of a (changed in place): the events of the tree family. The
 * walk visits i; with two children it compares them (the second against the first), then compares the better child
 * with the key at i; a swap moves the key down a level. Visits only when `visit` (default).
 */
export function* siftDown(a: number[], i: number, size: number, order: HeapOrder = 'max', visit = true): Generator<TreeEvent, void, void> {
  const cmp = (x: number, y: number): '<' | '=' | '>' => (x < y ? '<' : x > y ? '>' : '=');
  const ab = above(order);
  if (visit) yield {t: 'visit', id: id(i)};
  for (;;) {
    const l = 2 * i + 1, r = l + 1;
    if (l >= size) break;
    let m = l;
    if (r < size) {
      yield {t: 'compare', id: id(r), key: a[r], with: a[l], result: cmp(a[r], a[l])};
      if (!ab(a[l], a[r])) m = r;
    }
    yield {t: 'compare', id: id(m), key: a[m], with: a[i], result: cmp(a[m], a[i])};
    if (ab(a[i], a[m])) break;
    yield {t: 'swap', a: id(i), b: id(m)};
    [a[i], a[m]] = [a[m], a[i]];
    i = m;
  }
}

/**
 * The events of an operation script on a min-heap (numbers); returns the
 * final array and the keys extracted. `insert k`: a new last node, then sift
 * up; `extract-min`: the root's key out, the last key to the root, sift down.
 */
export function* heapScript(start: number[], script: string | Op[], order: HeapOrder = 'min'): Generator<TreeEvent, {heap: number[]; out: number[]}, void> {
  const a = [...start], out: number[] = [];
  const ops = typeof script === 'string' ? parseOps(script) : script;
  const cmp = (x: number, y: number): '<' | '=' | '>' => (x < y ? '<' : x > y ? '>' : '=');
  const ab = above(order);
  const extract = order === 'min' ? ['extract-min', 'extract'] : ['delete_max', 'extract-max', 'extract'];
  for (const op of ops) {
    yield {t: 'op', op};
    if (op.op === 'insert') {
      a.push(Number(op.args[0]));
      let i = a.length - 1;
      yield {t: 'shape', tree: heapShape(a), how: 'insert', at: id(i)};
      yield {t: 'visit', id: id(i)};
      while (i > 0) {
        const p = (i - 1) >> 1;
        yield {t: 'compare', id: id(p), key: a[i], with: a[p], result: cmp(a[i], a[p])};
        if (ab(a[p], a[i])) break;
        [a[p], a[i]] = [a[i], a[p]];
        yield {t: 'swap', a: id(i), b: id(p)};
        i = p;
      }
    } else if (extract.includes(op.op)) {
      if (!a.length) {
        yield {t: 'found', id: null};
        continue;
      }
      out.push(a[0]);
      yield {t: 'found', id: 'n0'};
      const last = a.length - 1;
      if (last > 0) {
        [a[0], a[last]] = [a[last], a[0]];
        yield {t: 'swap', a: id(last), b: 'n0'};
      }
      a.pop();
      yield {t: 'shape', tree: heapShape(a), how: 'delete', at: id(last)};
      let i = 0;
      if (a.length) yield {t: 'visit', id: 'n0'};
      for (;;) {
        const [l, r] = [2 * i + 1, 2 * i + 2];
        if (l >= a.length) break;
        const c = r < a.length && !ab(a[l], a[r]) ? r : l;
        yield {t: 'compare', id: id(c), key: a[i], with: a[c], result: cmp(a[i], a[c])};
        if (ab(a[i], a[c])) break;
        [a[i], a[c]] = [a[c], a[i]];
        yield {t: 'swap', a: id(i), b: id(c)};
        i = c;
      }
    } else throw new Error(`heap: unknown operation ${op.op}`);
  }
  yield {t: 'done'};
  return {heap: a, out};
}
