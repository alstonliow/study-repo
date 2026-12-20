// The scene body of the monotonic stack and the monotonic queue (notes/cs/data-structures/stacks-and-queues): the
// array A with a pointer i, the stack or deque of indices beside it, the output row filling from the left.
// A popped index sends a copy of i to its output slot (stack: an arc from j to i stays); the queue's window is a bracket.
import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import {Vector2, all, waitFor, type ThreadGenerator} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {useFrame, type FrameOptions} from '../frame';
import {ArrayView} from '../families/array';
import {SeqView} from '../families/seq';
import type {MonoEvent} from '../families/seq-events.ts';
import {ring} from '../fx';
import {type Box, stack} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DUR, EASE} from '../motion.ts';
import {FONT, FS, useTheme} from '../theme';
import {Pointers} from '../widgets';

export interface MonoSceneOptions<I extends {A: number[]; k?: number}> {
  algorithm: Algorithm<I, MonoEvent, unknown>;
  input: I;
  kind: 'stack' | 'queue';
  intro: string;
  frame?: FrameOptions;
  beats: (events: MonoEvent[]) => Beats<MonoEvent, {}>;
}

const SAY: PerEvent<MonoEvent, {}, string> = {
  init: () => 'The structure starts empty.',
  visit: e => `i = ${e.i}.`,
  test: e => (e.j ? `Is A[${e.j}] ≤ A[${e.i}]? ${e.yes ? 'Yes.' : 'No.'}` : 'Empty: nothing to compare.'),
  pop: e => `${e.j} leaves.`,
  push: e => `${e.i} is pushed.`,
  expire: e => (e.yes ? `${e.j} is out of the window.` : `${e.j} is still in the window.`),
  out: e => `The maximum is A[${e.front}] = ${e.value}.`,
  none: e => `${e.j} has no greater-or-equal element.`,
  done: () => 'Done.',
};

export function* monoScene<I extends {A: number[]; k?: number}>(view: View2D, o: MonoSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const {A, k} = o.input;
  const n = A.length;
  const queue = o.kind === 'queue';
  const F = useFrame(T, view, 'A', {aux: queue ? 136 : 152, speed: 0.6, ...o.frame});
  const [top, outBox] = [F.L.stage, F.L.aux!];

  // stack: the array left, the stack column right. queue: the array over the deque.
  let ab: Box, sb: Box;
  if (queue) [ab, sb] = stack(top, [200, 0]);
  else {
    ab = {...top, w: 640 + 24};
    sb = {...top, x: top.x + ab.w + 16, w: top.w - ab.w - 16};
  }
  // the stack column is as tall as the deepest the stack gets, so it can be drawn larger
  let depth = 2;
  for (let d = 0, k = 0; k < events.length; k++) {
    const t = (events[k] as {t: string}).t;
    if (t === 'push') depth = Math.max(depth, ++d);
    else if (t === 'pop') d--;
  }
  const arr = new ArrayView(T, A, ab, {indices: 1, room: queue ? {above: 40, below: 24} : {above: 56, below: 72}, maxTier: 1});
  const idx = queue ? new SeqView(T, sb, {dir: 'right', cap: k!, maxTier: 1}) : new SeqView(T, sb, {dir: 'up', cap: depth, maxTier: 1.5});
  const outLen = queue ? n - k! + 1 : n;
  const first = queue ? k! : 1;
  const blank = Array.from({length: outLen}, (): null => null) as unknown as number[];
  const out = new ArrayView(T, blank, outBox, {indices: first, room: {above: 8, below: 8}, maxTier: 1});
  const name = queue ? 'max' : 'next';
  const nameT = (<Txt text={name} fontFamily={FONT.math} fontSize={FS.big} fill={T.sub} opacity={0} />) as Txt;
  const ptr = new Pointers(T).add('i', T.current);
  void ptr;
  const arcs = (<Node />) as Node;
  const win = (<Rect stroke={T.frontier} lineWidth={5} radius={14} opacity={0} />) as Rect;
  const label = (<Txt text={queue ? 'Q' : 'S'} fontFamily={FONT.math} fontSize={FS.big} fill={T.sub} opacity={0} />) as Txt;
  F.put('stage', arr.root, idx.root, arcs, win, label);
  F.put('aux', out.root, nameT);
  F.root.add(ptr.root);

  const x0 = out.at(0).x;
  nameT.position([x0 - 112, out.at(0).y]);
  label.position(queue ? [sb.x + 40, sb.y + 36] : [sb.x + sb.w / 2 - 150, sb.y + 40]);
  yield* F.enter(all(arr.appear(), idx.appear(), out.appear(), out.setCell([...Array(outLen).keys()], 'dim'), nameT.opacity(1, DUR.move), label.opacity(1, DUR.move)));
  yield* F.cap.say(o.intro);

  const pos = (i: number) => arr.at(i - 1);
  const placeWin = (i: number, dur: number) => {
    const l = Math.max(1, i - k! + 1), a = pos(l), b = pos(i), cw = arr.cw * arr.k;
    const w = b.x - a.x + cw + 16, c = (a.x + b.x) / 2;
    return all(win.position([c, a.y], dur, EASE.move), win.size([w, cw + 8], dur, EASE.move), win.opacity(1, dur));
  };
  const arcFrom = (j: number, i: number) => {
    // an arrow over the array from j's cell to i's cell; wider spans bow higher
    const a = arr.top(j - 1), b = arr.top(i - 1), h = 28 + (i - j) * 22;
    const line = (<Line points={[a, [a.x, a.y - h], [b.x, b.y - h], b]} radius={26} stroke={T.update} lineWidth={4} endArrow arrowSize={14} lineCap="round" end={0} />) as Line;
    arcs.add(line);
    return line.end(1, DUR.travel, EASE.move);
  };

  const ctx = {};
  const B = beatsOf(o.beats(events), F.code, F.cap, ctx, SAY);
  const live: number[] = []; // the indices in the structure, front to back
  let cmp: [number, number] | null = null;
  for (const e of events) {
    const title = {init: 'Start', visit: 'Next i', test: 'Test', pop: 'Pop', push: 'Push', expire: 'Window', out: 'Output', none: 'No answer', done: 'Done'}[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'visit':
        yield* all(queue ? undefined : ptr.to('i', arr.below(e.i - 1), `s${e.i}`), arr.setCell(e.i - 1, 'current'), queue ? placeWin(e.i, DUR.move) : undefined);
        break;
      case 'test':
        if (e.j) {
          cmp = [e.j - 1, e.i - 1];
          yield* arr.compare(e.j - 1, e.i - 1);
          yield* arr.compare(e.j - 1, e.i - 1, e.yes);
          if (!e.yes) yield* arr.setCell(e.j - 1, live.includes(e.j) ? 'frontier' : 'idle');
        }
        break;
      case 'pop': {
        live.splice(live.indexOf(e.j), 1);
        if (!queue) {
          yield* arr.setCell(e.j - 1, 'final');
          yield* all(idx.pop(e.end) as unknown as ThreadGenerator, arcFrom(e.j, e.i));
          yield* all(out.write(e.j - 1, e.i, pos(e.i)), out.setCell(e.j - 1, 'update'));
          yield* out.setCell(e.j - 1, 'idle');
        } else {
          yield* arr.setCell(e.j - 1, 'reject');
          yield* all(idx.pop(e.end) as unknown as ThreadGenerator);
          yield* arr.setCell(e.j - 1, 'dim');
        }
        break;
      }
      case 'push':
        live.push(e.i);
        yield* all(idx.push('back', e.i), arr.setCell(e.i - 1, 'frontier'));
        break;
      case 'expire':
        if (e.yes) yield* ring(arr.fx, arr.at(e.j - 1).sub(arr.root.position()).scale(1 / arr.k), arr.cw / 2, T.reject, DUR.move);
        break;
      case 'out':
        yield* all(out.write(e.at - 1, e.value, pos(e.front)), out.setCell(e.at - 1, 'update'), arr.setCell(e.front - 1, 'current'));
        yield* all(out.setCell(e.at - 1, 'idle'), arr.setCell(e.front - 1, 'frontier'));
        break;
      case 'none':
        yield* all(out.write(e.j - 1, '∅'), out.setCell(e.j - 1, 'dim'));
        break;
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
  void cmp;
}
