// Max-heap insert and delete_max (notes/cs/data-structures/binary-heaps): insert 15 into the note's heap, then delete the maximum;
// the tree and the array change together. Animation-only input.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {heapScene} from '../src/lib/scenes/heap';
import algorithm, {example} from './fig-binary-heaps-6.algo.ts';

export default makeScene2D(function* (view) {
  yield* heapScene(view, {
    algorithm, input: example, cells: [...example.heap, null],
    intro: 'A max-heap in an array and as a tree. Insert 15 at the end and sift it up; then delete the maximum from the root.',
    beats: (events, info) => {
      const second = events.findIndex((e, i) => e.t === 'op' && i > events.findIndex(x => x.t === 'op'));
      const del = (e: TreeEvent) => events.indexOf(e) > second;
      const val = (e: TreeEvent, slot: string) => info.get(e)!.A[Number(slot.slice(1))];
      const rootSwap = events.find(e => e.t === 'swap' && del(e) && (e as {a: string}).a === 'n0')!;
      const firstDown = events.find(e => e.t === 'swap' && del(e) && e !== rootSwap)!;
      const stop = events.find(e => e.t === 'compare' && !del(e) && e.result !== '>')!;
      const keys = new Map<TreeEvent, string>([
        [events[0], 'The max-heap of the worked example: every key is at least as large as its children. Array slot i has its children in slots 2i + 1 and 2i + 2.'],
        [events.find(e => e.t === 'shape')!, 'insert(15): 15 is written into the first free slot, 10, a new last leaf of the tree.'],
        [stop, '15 < 16: the sift-up stops. 15 rose two levels, past 7 and 14, and the heap order is restored.'],
        [events.find(e => e.t === 'found')!, 'delete_max: the maximum is at the root, 16.'],
        [events.filter(e => e.t === 'shape')[1], 'The root swapped with the last leaf: 16 left the heap. The root holds 7, which may be too small.'],
        [firstDown, 'Heapify down: 7 swaps with its larger child, so the larger key moves up.'],
        [events[events.length - 1], 'Done: 15 is the new maximum at the root, and the array is a max-heap of 10 keys again.'],
      ]);
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      return {
        lines: {
          build: '^Input',
          op: e => (e.op.op === 'insert' ? '#1' : '#6'),
          shape: e => (e.how === 'insert' ? '#2' : '#7'),
          visit: e => (del(e) ? '#8' : '#2'),
          compare: e => (del(e) ? '#8' : '#3'),
          swap: e => (!del(e) ? '#4' : e === rootSwap ? '#7' : '#8'),
          found: '#7',
          done: '#9',
        },
        say: {
          op: e => (e.op.op === 'insert' ? `insert(${e.op.args[0]}): write the key after the last item, then heapify up.` : 'delete_max(): the maximum is at the root; swap it with the last item, then heapify down.'),
          shape: e => (e.how === 'insert' ? `15 becomes the last leaf, slot ${e.at!.slice(1)}.` : `The last slot, ${e.at!.slice(1)}, leaves the heap: n is now ${info.get(e)!.size - 1}.`),
          visit: e => (del(e) ? `Heapify down from the root, which holds ${val(e, e.id)}.` : ''),
          compare: e => {
            const i = info.get(e)!;
            if (!del(e)) return e.result === '>' ? `${e.key} > its parent ${e.with}: out of order, swap.` : `${e.key} < its parent ${e.with}: in order, stop.`;
            if (i.kind === 'cc') return `Children of the key ${i.A[i.pos]}: ${e.with} and ${e.key}. The larger is ${Math.max(Number(e.key), Number(e.with))}.`;
            return e.result === '>' ? `The larger child ${e.key} > ${e.with}: swap them.` : `${e.with} ≥ the larger child ${e.key}: stop.`;
          },
          swap: e => {
            const a = val(e, e.a), b = val(e, e.b);
            if (!del(e)) return `${a} moves above its parent ${b}: the two keys swap places in the tree and the array.`;
            if (e === rootSwap) return `The root ${a} swaps with the last leaf ${b}: the maximum is now last.`;
            return `${a} sinks below its larger child ${b}, which moves up.`;
          },
          found: () => 'The maximum, 16, is Q[0].',
          done: () => 'The array is a max-heap again.',
        },
        key: {build: key, shape: key, compare: key, found: key, swap: key, done: key},
      };
    },
  });
});
