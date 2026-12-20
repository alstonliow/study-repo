// note-source: 546abaf4
// Build a max-heap in O(n) (notes/cs/data-structures/build-heap): the array of the note's figure fig-binary-heaps-3, read as a
// tree, repaired by heapify down from the last parent back to the root (leaves need no work), then scattered back.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {heapShape, isHeap, siftDown} from '../src/lib/families/heap-events.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';

export const example: number[] = [2, 9, 4, 7, 1, 8, 6, 3];

export default defineAlgorithm<number[], TreeEvent, number[]>({
  example,
  *run(input) {
    const A = [...input];
    const n = A.length;
    yield {t: 'gather', tree: heapShape(A)};
    for (let i = (n >> 1) - 1; i >= 0; i--) yield* siftDown(A, i, n, 'max');
    yield {t: 'scatter'};
    yield {t: 'done'};
    return A;
  },
  reference: input => [...input].sort((x, y) => x - y),
  agree: (got, want) => isHeap(got, 'max') && JSON.stringify([...got].sort((x, y) => x - y)) === JSON.stringify(want),
  random(rand) {
    return Array.from({length: 1 + Math.floor(rand() * 12)}, () => Math.floor(rand() * 20));
  },
});
