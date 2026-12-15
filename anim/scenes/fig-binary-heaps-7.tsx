// Heapify down from index 1 in the array of exm-heapify-down-trace (notes/cs/data-structures/binary-heaps/example.md).
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {heapScene} from '../src/lib/scenes/heap';
import algorithm, {example} from './fig-binary-heaps-7.algo.ts';

export default makeScene2D(function* (view) {
  yield* heapScene(view, {
    algorithm, input: example, cells: example.Q,
    intro: 'Everything is in heap order except index 1, which holds 4. Sink it: swap with the larger child until it fits.',
    beats: (events, info) => {
      const swaps = events.filter(e => e.t === 'swap');
      const val = (e: TreeEvent, slot: string) => info.get(e)!.A[Number(slot.slice(1))];
      const keys = new Map<TreeEvent, string>([
        [events[0], 'The max-heap property holds everywhere except at index 1: 4 is smaller than both of its children, 14 and 7.'],
        [swaps[0], 'The larger child, 14, moves up; 4 sinks to index 3, and 14 stays above 10 and 7.'],
        [swaps[1], 'The larger child of index 3 is 8: swap again. 4 is now at index 8.'],
        [events[events.length - 1], 'Index 8 has no children (they would be 17 and 18): stop. The array is a max-heap; 4 sank two levels.'],
      ]);
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      return {
        lines: {
          build: '^Input',
          visit: '#1',
          compare: e => (info.get(e)!.kind === 'cc' ? '#2' : '#3'),
          swap: '#6',
          done: ['#3', '#4'],
        },
        say: {
          visit: e => `Index ${e.id.slice(1)} holds ${val(e, e.id)}.`,
          compare: e => {
            const i = info.get(e)!;
            if (i.kind === 'cc') return `Its children are ${e.with} and ${e.key}: the larger is ${Math.max(Number(e.key), Number(e.with))}.`;
            return e.result === '>' ? `${i.A[i.pos]} < ${e.key}, the larger child: swap them.` : `${i.A[i.pos]} ≥ ${e.key}: stop.`;
          },
          swap: e => `${val(e, e.a)} sinks and ${val(e, e.b)} rises, in the tree and the array.`,
          done: () => 'Slot 8 has no child: c is none, return.',
        },
        key: {build: key, swap: key, done: key},
      };
    },
  });
});
