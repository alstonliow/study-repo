// The scene body of the array family (notes/cs/sorting and others): the frame, an array with its optional
// pointers, badge, variables and call stack, then the run of the algorithm through playArray.
import type {View2D} from '@motion-canvas/2d';
import {type Algorithm, collect} from '../algo.ts';
import {useFrame, type FrameOptions} from '../frame';
import {ArrayView, type ArrayOptions} from '../families/array';
import type {ArrayEvent, Key} from '../families/array-events.ts';
import {type ArrayCtx, playArray} from '../families/array-play';
import {CallStackView} from '../families/callstack';
import type {Beats} from '../beats';
import type {Box} from '../layouts.ts';
import {resetMarks} from '../marks';
import {useTheme, type Theme} from '../theme';
import {CompareBadge, Pointers} from '../widgets';

/** The deepest the call stack gets in a run. */
function depthOf(events: ArrayEvent[]) {
  let d = 0, most = 0;
  for (const e of events) {
    if (e.t === 'call') most = Math.max(most, ++d);
    if (e.t === 'return') d--;
  }
  return most;
}

type Role = 'current' | 'frontier' | 'update' | 'final' | 'reject';

export interface ArraySceneOptions<I> {
  algorithm: Algorithm<I, ArrayEvent, unknown>;
  input: I;
  values: Key[];
  intro: string;
  label?: string; // a name for the first row, when the scene has a second one (out)
  view?: ArrayOptions;
  out?: {values: (Key | null)[]; indices?: boolean | number; label?: string}; // a second row under the array, empty cells (null) until written
  frame?: FrameOptions;
  vars?: string[]; // the variables dock, in this order
  pointers?: ([string, Role] | [string, Role, 'above' | 'below'])[];
  badge?: boolean;
  stack?: number | 'auto'; // the call stack's depth ('auto': from the events): it takes a column right of the array
  stackWidth?: number; // the array's column, px (default: the array's own width)
  beats: (events: ArrayEvent[], T: Theme) => Beats<ArrayEvent, ArrayCtx>;
}

/** An array scene: every event of the algorithm is a step; the beats give lines, narration and key frames. */
export function* arrayScene<I>(view: View2D, o: ArraySceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  const depth = o.stack === 'auto' ? depthOf(events) : o.stack;
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: !!o.vars, speed: 0.6, ...o.frame});
  const S = F.L.stage;
  let arr: Box = S, stk: Box | null = null;
  if (depth) {
    const w = o.stackWidth ?? o.values.length * 80 + 16;
    arr = {...S, w};
    stk = {...S, x: S.x + w + 16, w: S.w - w - 16};
  }
  let outBox: Box | undefined;
  if (o.out) {
    const half = Math.floor(arr.h / 2);
    outBox = {...arr, y: arr.y + half, h: arr.h - half};
    arr = {...arr, h: half};
  }
  const a = new ArrayView(T, o.values, arr, {indices: 0, ...o.view, label: o.label});
  const out = o.out && outBox ? new ArrayView(T, o.out.values, outBox, {...o.view, indices: o.out.indices ?? 0, room: {above: 24, below: 104}, maxTier: a.k, levels: 0, buckets: undefined, label: o.out.label}) : undefined;
  const stack = stk ? new CallStackView(T, stk, {depth: depth!, maxTier: 1}) : undefined;
  const ptr = o.pointers ? o.pointers.reduce((p, [n, r, side]) => p.add(n, T[r], side), new Pointers(T)) : undefined;
  const badge = o.badge ? new CompareBadge(T) : undefined;
  F.put('stage', a.root, ...(out ? [out.root] : []), ...(stack ? [stack.root] : []));
  if (ptr) F.root.add(ptr.root);
  if (badge) F.root.add(badge.root);
  if (o.vars) F.vars!.declare(...o.vars);

  yield* F.enter(a.appear(), ...(out ? [out.appear()] : []), ...(stack ? [stack.appear()] : []));
  yield* F.cap.say(o.intro);
  yield* playArray({a, out, code: F.code, cap: F.cap, vars: F.vars, ptr, badge, stack}, events, o.beats(events, T));
}

/** The arguments of the call each event happens in (the innermost open `call`), for narration of recursive scenes. */
export function callsOf(events: ArrayEvent[]): (e: ArrayEvent) => Key[] {
  const open: Key[][] = [];
  const at = new Map<ArrayEvent, Key[]>();
  for (const e of events) {
    if (e.t === 'call') open.push(e.args);
    at.set(e, open[open.length - 1] ?? []);
    if (e.t === 'return') open.pop();
  }
  return e => at.get(e) ?? [];
}
