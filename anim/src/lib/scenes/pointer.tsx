// The scene body of the pointer family (linked lists, chaining, skip lists, union-find): the frame, a PointerView
// pinned to the extent of every shape the run visits (so nothing rescales between steps), then playPointer.
import type {View2D} from '@motion-canvas/2d';
import {Vector2} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {useFrame, type FrameOptions} from '../frame';
import {CoinView, PointerView} from '../families/pointer';
import type {PointerEvent} from '../families/pointer-events.ts';
import {type PointerCtx, playPointer} from '../families/pointer-play';
import type {Beats} from '../beats';
import {resetMarks, noteLines} from '../marks';
import {Pseudocode} from '../pseudo';
import {useTheme} from '../theme';

export interface PointerSceneOptions<I> {
  algorithm: Algorithm<I, PointerEvent, unknown>;
  input: I;
  intro: string;
  view?: ConstructorParameters<typeof PointerView>[2];
  vars?: string[]; // the variables dock, in this order
  coin?: boolean; // a coin at the top right of the stage
  trail?: boolean; // visited nodes stay lit
  frame?: FrameOptions;
  codeLine?: number; // line height of the pseudocode, px: for a long algorithm with wrapped lines (the frame's own minimum is 40)
  beats: (events: PointerEvent[]) => Beats<PointerEvent, PointerCtx>;
}

export function* pointerScene<I>(view: View2D, o: PointerSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: !!o.vars, speed: 0.6, ...o.frame});
  if (o.codeLine) {
    // the frame's pseudocode column, rebuilt with a tighter line height so that wrapped lines still fit
    const c = F.code!, L = F.L.code;
    c.root.remove();
    const code = new Pseudocode(T, {position: [L.x, L.y], width: L.w, fontSize: 28, lineHeight: o.codeLine, height: L.h});
    F.root.add(code.root);
    (F as {code?: Pseudocode}).code = code;
    noteLines([]);
  }
  const S = F.L.stage;
  const pv = new PointerView(T, S, o.view).pin(...events.flatMap(e => (e.t === 'build' || e.t === 'shape' ? [e.shape] : [])));
  F.put('stage', pv.root);
  if (o.vars) F.vars!.declare(...o.vars);
  const coin = o.coin ? new CoinView(T, new Vector2(S.x + S.w - 80, S.y + 72)) : undefined;
  if (coin) F.root.add(coin.root);
  const source = F.L.vars ? new Vector2(F.L.vars.x + 90, F.L.vars.y + F.L.vars.h / 2) : undefined;
  yield* F.enter();
  yield* F.cap.say(o.intro);
  yield* playPointer({view: pv, code: F.code, cap: F.cap, vars: F.vars, coin, trail: o.trail, source}, events, o.beats(events));
}
