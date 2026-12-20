// note-source: d51844ea
// Heapify down from index 1 (exm-heapify-down-trace in notes/cs/data-structures/binary-heaps/example.md):
// Q = [16, 4, 10, 14, 7, 9, 3, 2, 8, 1] is a max-heap except at index 1.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {heapShape, isHeap, siftDown} from '../src/lib/families/heap-events.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';

export interface DownInput {
  Q: number[]; // a max-heap except possibly between Q[i] and its children
  i: number;
}
export const example: DownInput = {Q: [16, 4, 10, 14, 7, 9, 3, 2, 8, 1], i: 1};

export default defineAlgorithm<DownInput, TreeEvent, number[]>({
  example,
  *run({Q, i}) {
    const A = [...Q];
    yield {t: 'build', tree: heapShape(A)};
    yield* siftDown(A, i, A.length, 'max');
    yield {t: 'done'};
    return A;
  },
  reference: ({Q}) => [...Q].sort((x, y) => x - y),
  agree: (got, want) => isHeap(got, 'max') && JSON.stringify([...got].sort((x, y) => x - y)) === JSON.stringify(want),
  random(rand) {
    const n = 1 + Math.floor(rand() * 12);
    const Q = Array.from({length: n}, () => 5 + Math.floor(rand() * 30)).sort((x, y) => y - x); // a max-heap
    const i = Math.floor(rand() * n);
    Q[i] = Math.floor(rand() * Q[i]); // a smaller key at i: only i can be out of order
    return {Q, i};
  },
});
