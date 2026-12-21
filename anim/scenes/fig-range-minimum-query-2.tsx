// The sparse table of A = 8 7 2 8 6 9 4 5 (exm-range-minimum-query-1), row k from row k - 1, then rmq(0, 4): two overlapping entries of row 2.
import {makeScene2D} from '@motion-canvas/2d';
import {useFrame} from '../src/lib/frame';
import {TableView} from '../src/lib/families/table';
import type {TableEvent} from '../src/lib/families/table-events.ts';
import {type TableCtx, playTable} from '../src/lib/families/table-play';
import type {Beats} from '../src/lib/beats';
import {collect} from '../src/lib/algo.ts';
import {resetMarks} from '../src/lib/marks';
import {numbered} from '../src/lib/scenes/hash';
import {useTheme} from '../src/lib/theme';
import algorithm, {example, log2} from './fig-range-minimum-query-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const n = example.A.length, K = log2(n);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, speed: 0.6, minLine: 36});
  numbered(F.code);
  const tb = new TableView(T, F.L.stage, {rows: K + 1, cols: n, rowLabels: Array.from({length: K + 1}, (_, k) => `k=${k}`), colLabels: example.A.map((_, i) => String(i)), expr: false, pick: 'min'});
  F.put('stage', tb.root);
  F.vars!.declare('k', 'ans');
  yield* F.enter(tb.appear());
  yield* tb.fill([example.A]);
  yield* F.cap.say('Row k holds the minimum of every block of 2^k entries; each entry is the better of two entries of the row above.');
  const cells = events.filter(e => e.t === 'cell') as Extract<TableEvent, {t: 'cell'}>[];
  const keys = new Map<TableEvent, string>();
  keys.set(events[0], 'Row 0 is the array itself (values shown instead of positions).');
  keys.set(cells[0], 'M[1][0] = min(8, 7) = 7: the block of two entries starting at 0.');
  keys.set(cells[6], 'Row 1 is complete: every block of length 2.');
  keys.set(cells[cells.length - 1], 'M[3][0] = min(M[2][0], M[2][4]) = 2: the whole array, one block of length 8.');
  keys.set(events.find(e => e.t === 'trace')!, 'rmq(0, 4): the length is 5, so k = 2. The blocks [0, 3] and [1, 4] overlap but together cover [0, 4]: min(2, 2) = 2.');
  const key = (e: TableEvent) => keys.get(e) ?? null;
  const slow = (e: TableEvent) => keys.has(e);
  const val = (e: Extract<TableEvent, {t: 'cell'}>) => e.value;
  const beats: Beats<TableEvent, TableCtx> = {
    lines: {base: '^Input', cell: '#7', trace: '#13', done: '#14'},
    say: {
      base: () => 'Build: row 0 is the array.',
      cell: e => `M[${e.at[0]}][${e.at[1]}] = min of two entries of row ${e.at[0] - 1} = ${val(e)}.`,
      trace: () => 'The two entries at i and at j − 2^k + 1 cover the query.',
      done: () => 'The answer is 2.',
    },
    key: {base: key, cell: key, trace: key},
    slow: {base: slow, cell: slow, trace: slow},
  };
  yield* playTable({table: tb, code: F.code, cap: F.cap, vars: F.vars}, events, beats);
});
