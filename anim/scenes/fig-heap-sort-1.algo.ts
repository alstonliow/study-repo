// note-source: 01e6a3ca
// Heap sort (notes/cs/sorting/heap-sort): the array 2, 9, 4, 7, 1 of the note's figure, as events of the tree family linked to the array
// (layout C): the heap is the tree of the array's prefix; the sorted tail stays in the array.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {heapShape} from '../src/lib/families/heap-events.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';

export const example: number[] = [2, 9, 4, 7, 1];

const id = (i: number) => `n${i}`;
const cmp = (x: number, y: number): '<' | '=' | '>' => (x < y ? '<' : x > y ? '>' : '=');

export default defineAlgorithm<number[], TreeEvent, number[]>({
  example,
  *run(input) {
    const A = [...input];
    const n = A.length;
    yield {t: 'build', tree: heapShape(A.slice(0, 1))};
    // insert the items one by one: heapify up
    for (let s = 2; s <= n; s++) {
      yield {t: 'shape', tree: heapShape(A.slice(0, s)), how: 'insert', at: id(s - 1)};
      let c = s - 1;
      yield {t: 'visit', id: id(c)};
      while (c > 0) {
        const p = (c - 1) >> 1;
        yield {t: 'compare', id: id(p), key: A[c], with: A[p], result: cmp(A[c], A[p])};
        if (A[c] <= A[p]) break;
        yield {t: 'swap', a: id(c), b: id(p)};
        [A[c], A[p]] = [A[p], A[c]];
        c = p;
      }
    }
    // the maximum goes to the end, the heap shrinks: heapify down
    for (let s = n; s >= 2; s--) {
      yield {t: 'visit', id: id(0)};
      yield {t: 'swap', a: id(0), b: id(s - 1)};
      [A[0], A[s - 1]] = [A[s - 1], A[0]];
      const size = s - 1;
      yield {t: 'retire', id: id(s - 1), tree: heapShape(A.slice(0, size))};
      if (size < 2) break;
      yield {t: 'visit', id: id(0)};
      let p = 0;
      for (;;) {
        const l = 2 * p + 1, r = l + 1;
        if (l >= size) break;
        let m = l;
        if (r < size) {
          yield {t: 'compare', id: id(r), key: A[r], with: A[l], result: cmp(A[r], A[l])};
          if (A[r] > A[l]) m = r;
        }
        yield {t: 'compare', id: id(p), key: A[m], with: A[p], result: cmp(A[m], A[p])};
        if (A[m] <= A[p]) break;
        yield {t: 'swap', a: id(p), b: id(m)};
        [A[p], A[m]] = [A[m], A[p]];
        p = m;
      }
    }
    yield {t: 'done'};
    return A;
  },
  reference: input => [...input].sort((x, y) => x - y),
  random(rand) {
    return Array.from({length: 2 + Math.floor(rand() * 8)}, () => Math.floor(rand() * 20));
  },
});
