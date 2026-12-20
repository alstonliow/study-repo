// Heap sort on the array 2, 9, 4, 7, 1 of the note's figure (notes/cs/sorting/heap-sort): the heap as a tree linked to the array.
import {makeScene2D} from '@motion-canvas/2d';
import {collect} from '../src/lib/algo.ts';
import {ArrayView} from '../src/lib/families/array';
import {slotOf} from '../src/lib/families/heap-events.ts';
import {playTree} from '../src/lib/families/tree-play';
import {TreeView} from '../src/lib/families/tree';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {useFrame} from '../src/lib/frame';
import {resetMarks} from '../src/lib/marks';
import {useTheme} from '../src/lib/theme';
import {CompareBadge} from '../src/lib/widgets';
import algorithm, {example} from './fig-heap-sort-1.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'C', {split: 0.62, speed: 0.6});
  const tree = new TreeView(T, F.L.stage);
  const arr = new ArrayView(T, example, F.L.stage2!, {indices: 0, room: {above: 24, below: 24}});
  const badge = new CompareBadge(T);
  F.put('stage', tree.root).put('stage2', arr.root).mayEmpty('stage');
  F.root.add(badge.root);

  yield* F.enter(arr.appear());
  yield* F.cap.say('Grow a max-heap one item at a time; then swap the maximum to the end of the array and repair the smaller heap.');

  const {events} = collect(algorithm.run(example));
  // the keys each swap trades, for the narration
  const A = [...example];
  const trade = new Map<TreeEvent, [number, number]>();
  const num = (id: string) => Number(id.slice(1));
  events.forEach((e, k) => {
    if (e.t === 'swap') {
      trade.set(e, [A[num(e.a)], A[num(e.b)]]);
      [A[num(e.a)], A[num(e.b)]] = [A[num(e.b)], A[num(e.a)]];
    }
  });
  const phaseDown = (e: TreeEvent) => events.indexOf(e) >= events.findIndex(x => x.t === 'retire') - 2;
  let extracted = 0, siftUps = 0, built = false, sifts = 0;
  yield* playTree({tree, cap: F.cap, code: F.code, array: arr, slotOf, badge}, events, {
    lines: {
      build: 'heapify up', shape: 'heapify up', compare: e => (phaseDown(e) ? 'heapify down' : 'heapify up'),
      swap: e => (trade.get(e)![1] !== undefined && events[events.indexOf(e) + 1]?.t === 'retire' ? 'swap $A[0]$' : phaseDown(e) ? 'heapify down' : 'heapify up'),
      retire: 'swap $A[0]$', visit: e => (phaseDown(e) ? 'heapify down' : 'heapify up'),
    },
    say: {
      shape: (e, c) => `Insert the next item: the heap has ${Object.keys(e.tree.nodes).length} items.`,
      visit: () => '',
      compare: e => `Is ${e.key} ${e.result === '>' ? 'greater than' : e.result === '<' ? 'smaller than' : 'equal to'} ${e.with}? ${e.result === '>' ? 'Yes.' : 'No.'}`,
      swap: e => (events[events.indexOf(e) + 1]?.t === 'retire' ? `The maximum ${trade.get(e)![0]} swaps with the last leaf of the heap.` : `${trade.get(e)![0]} and ${trade.get(e)![1]} trade places.`),
      retire: () => 'The maximum leaves the heap and flies to its array slot at the end: final.',
      done: () => 'Sorted: every item is in its final slot.',
    },
    key: {
      shape: () => (++siftUps === example.length - 1 && !built ? (built = true, 'The last item is inserted; its sift-up finishes the heap.') : null),
      swap: e => (events[events.indexOf(e) + 1]?.t === 'retire' && extracted === 0 ? 'The heap is built: the maximum 9 swaps with the last leaf.' : phaseDown(e) && extracted === 1 && ++sifts === 1 ? 'The new root sinks: it swaps with its larger child, in the tree and the array at once.' : null),
      retire: () => (++extracted === 1 ? 'The maximum flies to the end of the array: A[4] is final and leaves the tree.' : null),
      done: () => 'One item is left and it is the smallest: every item sits in its final slot, so the array is sorted.',
    },
  });
});
