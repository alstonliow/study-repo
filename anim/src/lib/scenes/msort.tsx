// Merge sort on the array of exm-merge-eight-items (notes/cs/sorting/merge-sort): levels under the array, the call stack beside it.
import type {View2D} from '@motion-canvas/2d';
import {collect} from '../algo.ts';
import {useFrame} from '../frame';
import {ArrayView} from '../families/array';
import type {ArrayEvent} from '../families/array-events.ts';
import {playArray} from '../families/array-play';
import {CallStackView} from '../families/callstack';
import type {Box} from '../layouts.ts';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';
import {CompareBadge} from '../widgets';
import algorithm, {example} from '../../../scenes/fig-merge-sort-1.algo.ts';

/** The merge sort scene: every call is a frame, every split a level, every merge a comparison and a value rising. */
export function* mergeSortScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, speed: 0.5});
  const S = F.L.stage;
  const arr: Box = {...S, w: 656};
  const stk: Box = {...S, x: S.x + 672, w: S.w - 672};
  const depth = Math.ceil(Math.log2(example.length));
  const a = new ArrayView(T, example, arr, {indices: 0, levels: depth, room: {above: 96, below: 24}});
  const stack = new CallStackView(T, stk, {depth, maxTier: 1});
  const badge = new CompareBadge(T);
  F.put('stage', a.root, stack.root);
  F.root.add(badge.root);
  F.vars!.declare('i', 'j');

  yield* F.enter(a.appear(), stack.appear());
  yield* F.cap.say('Sort the array by sorting its halves, then merging them: split down to single items, merge back up.');

  const {events} = collect(algorithm.run(example));
  // the call each event happens in, for the narration: events of a call carry its (a, b)
  const frames: [number, number][] = [];
  const within = new Map<ArrayEvent, [number, number]>();
  for (const e of events) {
    if (e.t === 'call') frames.push([e.args[0] as number, e.args[1] as number]);
    within.set(e, frames[frames.length - 1]);
    if (e.t === 'return') frames.pop();
  }
  const ab = (e: ArrayEvent) => within.get(e)!;
  const half = (e: ArrayEvent) => Math.ceil((ab(e)[0] + ab(e)[1]) / 2);
  const bracket = (xs: unknown[]) => `[${xs.join(', ')}]`;
  const size = (e: ArrayEvent) => ab(e)[1] - ab(e)[0];
  let ties = 0;

  yield* playArray({a, code: F.code, cap: F.cap, vars: F.vars, badge, stack}, events, {
    lines: {
      call: 'b-a\\ge2',
      local: 'c\\gets',
      split: 'merge sort $A[a..c-1]$',
      copy: 'L\\gets',
      compare: 'j=|R|',
      take: e => (e.side === 'L' ? 'A[k]\\gets L[i]' : 'A[k]\\gets R[j]'),
      merged: 'end for',
      return: e => (size(e) >= 2 ? 'end for' : 'b-a\\ge2'),
    },
    say: {
      call: e => {
        const [x, y] = e.args as number[];
        return y - x >= 2 ? `msort(${x}, ${y}): ${y - x} items, so split them.` : `msort(${x}, ${y}): one item is sorted already.`;
      },
      local: e => `The middle: c = ⌈(${ab(e)[0]} + ${ab(e)[1]})/2⌉ = ${e.value}.`,
      split: e => `Sort A[${e.lo}..${e.mid}] and A[${e.mid + 1}..${e.hi}] first: each half is copied a level down.`,
      compare: (e, c) => `Is L[${e.i - ab(e)[0]}] ≤ R[${e.j - half(e)}]? ${c.values[e.i]} ≤ ${c.values[e.j]}: ${e.result ? 'yes, take from L' : 'no, take from R'}.`,
      take: (e, c) => {
        const v = c.values[e.from];
        if (e.tie) return `Tie: both heads are ${v}. L goes first, so equal items keep their order.`;
        if (e.rest) return `${e.side === 'L' ? 'R' : 'L'} is empty: ${v} is copied from ${e.side} without a comparison.`;
        return `${v} goes to A[${e.to}], from ${e.side}.`;
      },
      done: e => `Sorted: ${bracket(e.values)}, after ${events.filter(x => x.t === 'compare').length} comparisons.`,
      merged: e => `A[${e.lo}..${e.hi}] holds ${bracket(e.values ?? [])}, sorted.`,
      return: e => `msort(${ab(e)[0]}, ${ab(e)[1]}) returns: its frame goes.`,
    },
    key: {
      call: e => (e.args[1] === example.length && e.args[0] === 0 ? 'msort(0, 8): the whole array is one call, one frame on the stack.' : null),
      split: e => (e.hi - e.lo === 1 && e.lo === 0 ? 'Pairs split into single items: the stack is three calls deep.' : null),
      merged: e => {
        if (e.hi - e.lo === 1 && e.lo === 0) return `First merge: ${bracket(e.values!)}, and its frame is popped.`;
        if (e.hi - e.lo === 3 && e.lo === 0) return `The left half is sorted: ${bracket(e.values!)}.`;
        return null;
      },
      take: e => (e.tie && ++ties === 1 ? 'Tie: the 2 from L goes first, so equal items keep their order.' : null),
      done: e => `Sorted: ${bracket(e.values)}, after ${events.filter(x => x.t === 'compare').length} comparisons.`,
    },
    slow: {
      take: e => !!e.tie,
      merged: e => e.hi - e.lo === 1 && e.lo === 0,
    },
  });
}
