// Build a max-heap in O(n): the array of fig-binary-heaps-3, read as a tree, heapified down from the last parent back to the root.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {heapScene} from '../src/lib/scenes/heap';
import algorithm, {example} from './fig-build-heap-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* heapScene(view, {
    algorithm, input: example, cells: example, treeEnds: 'empty',
    intro: 'An array in no particular order. Read it as a tree, then repair every node from the last parent back to the root.',
    beats: (events, info) => {
      const val = (e: TreeEvent, slot: string) => info.get(e)!.A[Number(slot.slice(1))];
      const swaps = events.filter(e => e.t === 'swap');
      const firstPi = events.find(e => e.t === 'compare' && info.get(e)!.kind === 'pi')!;
      const rootVisit = events.filter(e => e.t === 'visit').pop()!;
      const keys = new Map<TreeEvent, string>([
        [events[0], 'The array as a tree: slot i has its children in slots 2i + 1 and 2i + 2. The leaves, slots 4 to 7, are heaps of one key.'],
        [firstPi, 'The last parent is slot 3: its only child 3 is smaller than 7, so there is nothing to do.'],
        [swaps[0], 'Slot 2: 4 is smaller than its larger child 8, so they swap.'],
        [rootVisit, 'Last, the root 2 sinks. Both subtrees below it are already heaps.'],
        [events[events.length - 1], 'Read back as the array: 9, 7, 8, 3, 1, 4, 6, 2 is a max-heap, built in place.'],
        [swaps[swaps.length - 1], '2 reaches the bottom: the array 9, 7, 8, 3, 1, 4, 6, 2 is a max-heap, every key at least as large as its children.'],
      ]);
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      return {
        lines: {
          gather: '^Input',
          visit: ['#1', '#2'],
          compare: '#2',
          swap: '#2',
          scatter: '#3',
          done: '#3',
        },
        say: {
          visit: e => `Heapify down from slot ${e.id.slice(1)}, which holds ${val(e, e.id)}.`,
          compare: e => {
            const i = info.get(e)!;
            if (i.kind === 'cc') return `Children of ${i.A[i.pos]}: ${e.with} and ${e.key}; the larger is ${Math.max(Number(e.key), Number(e.with))}.`;
            return e.result === '>' ? `${i.A[i.pos]} < ${e.key}, the larger child: swap them.` : `${i.A[i.pos]} ≥ ${e.key}: this node is done.`;
          },
          swap: e => `${val(e, e.a)} sinks and ${val(e, e.b)} rises.`,
          done: () => 'A max-heap, built in place.',
        },
        key: {gather: key, compare: key, swap: key, visit: key, done: key},
      };
    },
  });
});
