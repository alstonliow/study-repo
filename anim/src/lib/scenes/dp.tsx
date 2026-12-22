// The scene body of the table family (dynamic programs of notes/cs/algorithm-design and others): the frame, a table
// (or a matrix), then the run of the algorithm through playTable.
import type {View2D} from '@motion-canvas/2d';
import {type Algorithm, collect} from '../algo.ts';
import {useFrame, type FrameOptions} from '../frame';
import {TableView, type TableOptions} from '../families/table';
import type {TableEvent} from '../families/table-events.ts';
import {type TableCtx, playTable} from '../families/table-play';
import type {Beats} from '../beats';
import {resetMarks} from '../marks';
import {useTheme, type Theme} from '../theme';

export interface TableSceneOptions<I> {
  algorithm: Algorithm<I, TableEvent, unknown>;
  input: I;
  table: TableOptions;
  intro: string;
  frame?: FrameOptions;
  beats: (events: TableEvent[], T: Theme) => Beats<TableEvent, TableCtx>;
}

/** A table scene: every event of the algorithm is a step; the beats give lines, narration and key frames. */
export function* tableScene<I>(view: View2D, o: TableSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36, ...o.frame});
  const tb = new TableView(T, F.L.stage, o.table);
  F.put('stage', tb.root);
  yield* F.enter(tb.appear());
  yield* F.cap.say(o.intro);
  yield* playTable({table: tb, code: F.code, cap: F.cap}, events, o.beats(events, T));
}

/** The values of a table at each event, for narration: `grid(events)(e)` is the table just after event `e`. */
export function valuesOf(events: TableEvent[]): (e: TableEvent) => (number | string | undefined)[][] {
  const g: (number | string | undefined)[][] = [];
  const snap = new Map<TableEvent, (number | string | undefined)[][]>();
  const put = (r: number, c: number, v: number | string) => ((g[r] ??= [])[c] = v);
  for (const e of events) {
    if (e.t === 'base') e.cells.forEach(([r, c], k) => put(r, c, e.values?.[k] ?? e.value));
    if (e.t === 'cell') put(e.at[0], e.at[1], e.value);
    snap.set(e, g.map(r => (r ? [...r] : [])));
  }
  return e => snap.get(e) ?? [];
}
