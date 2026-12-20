// The scene body of the binary-heap family (layout C): the heap as a tree linked to its array, swaps in both at once.
// `heapInfo` replays the events to give narration what it needs (the array before each event, and which kind of step
// a comparison is); `heapScene` builds the frame and runs the events through playTree.
import type {View2D} from '@motion-canvas/2d';
import {type Algorithm, collect} from '../algo.ts';
import type {Beats} from '../beats';
import {useFrame} from '../frame';
import {ArrayView} from '../families/array';
import {slotOf} from '../families/heap-events.ts';
import {TreeView} from '../families/tree';
import type {TreeEvent, TreeShape} from '../families/tree-events.ts';
import {type TreeCtx, playTree} from '../families/tree-play';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';
import {CompareBadge} from '../widgets';
import {numbered} from './hash';

export interface HeapInfo {
  A: (number | null)[]; // the array before the event
  phase: 'up' | 'down'; // heapify up (after an insert) or heapify down
  pos: number; // down: the slot whose key sinks
  size: number; // keys in the heap
  kind?: 'cc' | 'pi'; // a comparison: the two children against each other, or the larger child against the key above it
}

/** What each event runs on: a replay of the array. */
export function heapInfo(events: TreeEvent[], cells: (number | null)[]): Map<TreeEvent, HeapInfo> {
  const out = new Map<TreeEvent, HeapInfo>();
  let A = [...cells];
  let phase: 'up' | 'down' = 'down', pos = 0, size = 0, expectCC = true;
  const load = (t: TreeShape) => {
    size = Object.keys(t.nodes).length;
    for (const [id, n] of Object.entries(t.nodes)) A[slotOf(id)] = n.keys[0] as number;
  };
  for (const e of events) {
    const info: HeapInfo = {A: [...A], phase, pos, size};
    if (e.t === 'build' || e.t === 'gather') load(e.tree);
    if (e.t === 'op') phase = 'down';
    if (e.t === 'shape') {
      load(e.tree);
      if (e.how === 'insert') phase = 'up';
      if (e.how === 'delete') {
        A[slotOf(e.at!)] = null;
        phase = 'down';
        expectCC = true;
      }
    }
    if (e.t === 'visit') {
      pos = slotOf(e.id);
      expectCC = true;
    }
    if (e.t === 'compare' && phase === 'down') {
      info.kind = expectCC && 2 * pos + 2 < size ? 'cc' : 'pi';
      expectCC = false;
    }
    if (e.t === 'swap') {
      const [a, b] = [slotOf(e.a), slotOf(e.b)];
      [A[a], A[b]] = [A[b], A[a]];
      if (phase === 'down') (pos = Math.max(a, b)), (expectCC = true);
    }
    out.set(e, info);
  }
  return out;
}

export interface HeapSceneOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  cells: (number | null)[]; // the array at the start (null: a free slot an insert will fill)
  intro: string;
  beats: (events: TreeEvent[], info: Map<TreeEvent, HeapInfo>) => Beats<TreeEvent, TreeCtx>;
  split?: number;
  radius?: number;
  treeEnds?: 'empty'; // the tree has left the stage when the run is over (the fill check allows it)
}

export function* heapScene<I>(view: View2D, o: HeapSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'C', {split: o.split ?? 0.62, speed: 0.6});
  numbered(F.code);
  const st = F.L.stage;
  const tree = new TreeView(T, {...st, x: st.x + 150, w: st.w - 150}, {radius: o.radius ?? 40}); // room on the left for a comparison badge
  const arr = new ArrayView(T, o.cells as number[], F.L.stage2!, {indices: 0, room: {above: 24, below: 24}});
  const badge = new CompareBadge(T);
  F.put('stage', tree.root).put('stage2', arr.root);
  if (o.treeEnds === 'empty') F.mayEmpty('stage');
  F.root.add(badge.root);
  yield* F.enter(arr.appear());
  yield* F.cap.say(o.intro);
  yield* playTree({
    tree, cap: F.cap, code: F.code, array: arr, slotOf, badge,
    // a new operation starts clean: the root found as the maximum is no longer marked, no cell stays lit
    after: function* (e) {
      if (e.t === 'op') for (let i = 0; i < arr.length; i++) if (arr.stateOf(i) === 'current') yield* arr.setCell(i, 'idle');
      if (e.t === 'shape' && e.how === 'delete' && tree.has('n0')) yield* tree.setNode('n0', 'idle');
    },
  }, events, o.beats(events, heapInfo(events, o.cells)));
}
