// Maximum frequency of exm-mex-and-mode-queries-2: cnt[v] and freq[k] after each of six operations; the maximum count m follows freq.
import {makeScene2D} from '@motion-canvas/2d';
import type {Beats} from '../src/lib/beats';
import {collect} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {TableView} from '../src/lib/families/table';
import type {TableEvent} from '../src/lib/families/table-events.ts';
import {type TableCtx, playTable} from '../src/lib/families/table-play';
import {resetMarks} from '../src/lib/marks';
import {numbered} from '../src/lib/scenes/hash';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-mex-and-mode-queries-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, speed: 0.6, minLine: 36});
  numbered(F.code);
  const V = example.V;
  const tb = new TableView(T, F.L.stage, {rows: 2, cols: V + 1, rowLabels: ['cnt[v]', 'freq[k]'], colLabels: Array.from({length: V + 1}, (_, i) => String(i)), expr: false});
  F.put('stage', tb.root);
  F.vars!.declare('op', 'm');
  yield* F.enter(tb.appear());
  yield* F.cap.say('cnt counts the copies of each value; freq counts how many values have each count. The maximum count sits at the highest k with freq[k] > 0.');
  // which operation each event belongs to: a cnt cell starts one
  const opOf = new Map<TableEvent, number>();
  let n = -1;
  for (const e of events) {
    if (e.t === 'cell' && e.at[0] === 0) n++;
    opOf.set(e, n);
  }
  const text = (i: number) => (example.ops[i] > 0 ? `add ${example.ops[i]}` : `remove ${-example.ops[i]}`);
  const first = (i: number) => events.find(e => opOf.get(e) === i && e.t === 'cell')!;
  const last = (i: number) => events.filter(e => opOf.get(e) === i && e.t === 'cell').pop()!;
  const keys = new Map<TableEvent, string>();
  keys.set(events[0], 'All counts and frequencies start at 0, and m = 0.');
  keys.set(last(2), 'add 1 again: cnt[1] = 2, so one unit moves from freq[1] to freq[2]; m rises to 2.');
  keys.set(last(3), 'add 1: cnt[1] = 3, freq[2] drops to 0 and freq[3] becomes 1: m = 3.');
  keys.set(last(4), 'remove 1: freq[3] drops to 0 while m = 3, so m falls to 2, where freq[2] is 1.');
  keys.set(last(5), 'remove 1: freq[2] drops to 0 while m = 2, so m = 1 with two values of count 1. O(1) per step.');
  const key = (e: TableEvent) => keys.get(e) ?? null;
  const slow = (e: TableEvent) => keys.has(e);
  const beats: Beats<TableEvent, TableCtx> = {
    lines: {
      base: '^Input',
      cell: e => {
        const i = opOf.get(e)!, add = example.ops[i] > 0;
        if (e.at[0] === 0) return add ? ['#2', '#3'] : '#9';
        return add ? (e === last(i) ? '#3' : '#2') : e === last(i) ? '#13' : '#9';
      },
      done: '#7',
    },
    say: {
      base: () => 'Empty counts.',
      cell: e => {
        const i = opOf.get(e)!;
        const x = Math.abs(example.ops[i]);
        if (e.at[0] === 0) return `${text(i)}: cnt[${x}] becomes ${e.value}.`;
        return `freq[${e.at[1]}] becomes ${e.value}: one value (${x}) ${e === last(i) && example.ops[i] > 0 ? 'now has' : example.ops[i] > 0 || e !== last(i) ? 'left' : 'now has'} count ${e.at[1]}.`;
      },
      done: () => 'm is the largest k with freq[k] > 0.',
    },
    key: {base: key, cell: key},
    slow: {base: slow, cell: slow},
  };
  const withOps = (function* () {})();
  void withOps;
  yield* playTable({table: tb, code: F.code, cap: F.cap, vars: F.vars}, events, beats);
});
