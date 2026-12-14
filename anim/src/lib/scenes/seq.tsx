// The scene body of the sequence family (notes/cs/data-structures/stacks-and-queues): a stack in an array (a column
// and the array it lives in), a queue or a deque in a circular buffer (the ring, the register x and the index arithmetic).
import type {View2D} from '@motion-canvas/2d';
import {type Algorithm, collect} from '../algo.ts';
import {DUR} from '../motion.ts';
import {procedurePanels} from './hash';
import {useFrame, type FrameOptions} from '../frame';
import {ArrayView} from '../families/array';
import {ExprView, RingView, SeqView} from '../families/seq';
import type {Key, SeqEvent, SeqInput, SeqKind} from '../families/seq-events.ts';
import {type SeqCtx, playSeq} from '../families/seq-play';
import type {Beats} from '../beats';
import type {Box} from '../layouts.ts';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';
import {Pointers} from '../widgets';
import {all} from '@motion-canvas/core';

export interface SeqSceneOptions {
  algorithm: Algorithm<SeqInput, SeqEvent, Key[]>;
  input: SeqInput;
  kind: SeqKind;
  intro: string;
  frame?: FrameOptions;
  procedures?: [number, number][]; // a long block shown one procedure at a time (procedurePanels in scenes/hash.tsx)
  beats: (events: SeqEvent[]) => Beats<SeqEvent, SeqCtx>;
}

const left = (b: Box, w: number): [Box, Box] => [{...b, w}, {...b, x: b.x + w + 16, w: b.w - w - 16}];

export function* seqScene(view: View2D, o: SeqSceneOptions) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, history: true, speed: 0.6, code: !o.procedures, ...o.frame});
  const code = o.procedures ? procedurePanels(T, F.root, F.L.code, o.procedures) : F.code;
  const {start, cap} = o.input, head = o.input.head ?? 0, n0 = start.length;
  F.vars!.declare('m', 'head', 'n');
  if (o.kind === 'stack') {
    F.vars!.declare('m', 'n');
    const [lb, rb] = left(F.L.stage, 424);
    const seq = new SeqView(T, lb, {dir: 'up', cap: 6});
    const slots: (Key | null)[] = Array.from({length: cap}, (_, i) => (i < n0 ? start[i] : null));
    const arr = new ArrayView(T, slots as unknown as Key[], rb, {indices: 0, maxTier: 1});
    const ptr = new Pointers(T).add('n', T.current);
    F.put('stage', seq.root, arr.root);
    F.root.add(ptr.root);
    yield* F.enter(all(seq.appear(), arr.appear(), arr.setCell(slots.flatMap((v, i) => (v === null ? [i] : [])), 'dim')));
    yield* all(seq.fill(start), ptr.to('n', arr.below(n0), `s${n0}`), F.vars!.set('m', cap), F.vars!.set('n', n0));
    yield* F.cap.say(o.intro);
    yield* playSeq({kind: 'stack', seq, array: arr, ptr, code, cap: F.cap, vars: F.vars, track: ['n']}, events, o.beats(events));
    return;
  }
  const [lb, rb] = left(F.L.stage, cap > 8 ? 672 : cap <= 6 ? 704 : 592);
  const ringV = new RingView(T, lb, cap, {maxTier: cap <= 6 ? 1.25 : 1, names: {tail: 'free'}});
  const expr = new ExprView(T, rb, {rows: [['free = (head + n) mod m', `= (${head} + ${n0}) mod ${cap} = ${(head + n0) % cap}`], [o.kind === 'deque' ? 'head ← (head − 1) mod m' : 'head ← (head + 1) mod m', '']]});
  F.put('stage', ringV.root);
  F.root.add(expr.root);
  yield* F.enter(all(ringV.appear(), expr.appear(), o.procedures ? code.root.opacity(1, DUR.travel) : undefined));
  for (const [k, v] of start.entries()) yield* ringV.write((head + k) % cap, v);
  yield* all(ringV.setSlot(start.map((_, k) => (head + k) % cap), 'idle'), ringV.aim(head, (head + n0) % cap),
             F.vars!.set('m', cap), F.vars!.set('head', head), F.vars!.set('n', n0));
  yield* F.cap.say(o.intro);
  yield* playSeq({kind: o.kind, ring: ringV, expr, code, cap: F.cap, vars: F.vars, track: ['head', 'n']}, events, o.beats(events));
}
