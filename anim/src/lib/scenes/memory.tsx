// The scene body of the memory family (dynamic arrays, tables, array sequences): the frame, words of memory by
// address, the variables dock, then the run of the algorithm through playMemory.
import type {View2D} from '@motion-canvas/2d';
import {type Algorithm, collect} from '../algo.ts';
import {useFrame, type FrameOptions} from '../frame';
import {MemoryView} from '../families/memory';
import type {MemEvent} from '../families/memory-events.ts';
import {type MemoryCtx, playMemory} from '../families/memory-play';
import type {Beats} from '../beats';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';

export interface MemorySceneOptions<I> {
  algorithm: Algorithm<I, MemEvent, unknown>;
  input: I;
  words: number;
  cols: number;
  intro: string;
  vars: string[]; // the dock, in this order (the last has room for a struck old value)
  frame?: FrameOptions;
  beats: (events: MemEvent[]) => Beats<MemEvent, MemoryCtx>;
}

/** A memory scene: every event of the algorithm is a step; the beats give lines, narration and key frames. */
export function* memoryScene<I>(view: View2D, o: MemorySceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, history: true, speed: 0.6, ...o.frame});
  const mem = new MemoryView(T, F.L.stage, {words: o.words, cols: o.cols});
  F.put('stage', mem.root);
  F.vars!.declare(...o.vars);
  yield* F.enter(mem.appear());
  yield* F.cap.say(o.intro);
  yield* playMemory({view: mem, code: F.code, cap: F.cap, vars: F.vars}, events, o.beats(events));
}
