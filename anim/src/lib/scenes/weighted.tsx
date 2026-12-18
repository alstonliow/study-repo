// Weighted interval scheduling: the requests as bars on a time axis above the 2 x (n+1) table of next(i) and x(i). The requests
// arrive by finishing time and are sorted by start; next(i) is found by a sweep to f(i); x(i) is filled from the last request,
// each cell choosing between skipping request i and taking it; the best selection is read back from x(1).
import type {View2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TableView} from '../families/table';
import {TimelineView} from '../families/timeline';
import type {Interval} from '../families/timeline-events.ts';
import type {Cell} from '../families/table-events.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {useTheme} from '../theme';
import {Flow, ROW, times} from './dag';
import algorithm, {example, NEXT, X, type WisEvent} from '../../../scenes/fig-weighted-interval-scheduling-1.algo.ts';

export function* weightedScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const R = example.requests, n = R.length;
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'B', {split: 488, speed: 0.6});
  const tl = new TimelineView(T, F.L.stage, {t0: 0, t1: 11, rows: n});
  const tb = new TableView(T, F.L.aux!, {rows: 2, cols: n + 1, rowLabels: ['next(i)', 'x(i)'], colLabels: Array.from({length: n + 1}, (_, i) => String(i + 1)), cellW: 100});
  const flow = new Flow(T, tb, 100, 2, n + 1, {prefix: 'take  ', join: ', '});
  F.put('stage', tl.root);
  F.put('aux', tb.root);
  F.stage.add(flow.layer);
  yield* F.enter(tb.appear());
  yield* F.cap.say('Each request i is a bar labelled i (w): next(i) is the first request starting at or after f(i); x(i) is the best total from request i on.');

  const bar = (i: number): Interval => ({id: String(i), start: R[i - 1].s, end: R[i - 1].f, label: `${i} (${R[i - 1].w})`});
  const cells = events.filter((e): e is Extract<WisEvent, {t: 'cell'}> => e.t === 'cell');
  const nexts = events.filter((e): e is Extract<WisEvent, {t: 'next'}> => e.t === 'next');
  const walks = events.filter((e): e is Extract<WisEvent, {t: 'walk'}> => e.t === 'walk');
  const chosen = walks.filter(w => w.took).map(w => w.from);
  const best = cells[cells.length - 1].value;
  const cell = (i: number) => cells.find(c => c.i === i)!;
  const key = new Map<WisEvent, string>([
    [events[0], 'The requests arrive in order of finishing time; the number in a bar is its weight.'],
    [events[1], 'Sorted by start, so that the requests after i are a suffix.'],
    [nexts[0], 'next(1): the sweep line stops at f(1) = 6; the first request starting at or after 6 is request 7.'],
    [nexts[n - 1], 'next(i) = 9 = n + 1 means no request fits after i.'],
    [cell(n), 'x(9) = 0; request 8 alone: skip gives 0, take gives 2 + 0, so x(8) = 2.'],
    [cell(5), 'Take beats skip here: 3 + x(8) = 5 is larger than x(6) = 4.'],
    [cell(1), `x(1) = max(7, 5 + x(7)) = ${best}: taking request 1 wins.`],
    [walks[0], 'Read back: x(1) came from taking request 1, so the marker jumps to next(1) = 7.'],
    [events[events.length - 1], `Requests ${chosen.join(' and ')} are taken, total weight ${best}.`],
  ]);
  const sel = (e: WisEvent) => key.get(e) ?? null;
  const slow = (e: WisEvent) => key.has(e) || ((e.t === 'cell' || e.t === 'next') && !e.fast);
  const beats: Beats<WisEvent, {}> = {
    lines: {
      show: 'sort the requests',
      sort: 'sort the requests',
      next: 'the least $j>i$',
      base: '$x(n+1)\\gets0$',
      cell: 'x(i)\\gets\\max',
      start: '^return',
      walk: '^return',
    },
    say: {
      show: () => 'The requests, in the order they arrive.',
      sort: () => 'Sort them by starting time: request 1 starts first.',
      next: e => (e.fast ? `next(${e.i}) = ${e.value}.` : `f(${e.i}) = ${R[e.i - 1].f}: next(${e.i}) is the first request starting at or after it${e.value > n ? ', and there is none' : `, request ${e.value}`}.`),
      base: () => 'Past the last request nothing can be taken: x(9) = 0.',
      cell: e => {
        const t = e.take;
        return e.fast ? `x(${e.i}) = max(${e.skip.x}, ${t.w}+${t.x}) = ${e.value}.`
          : `Request ${e.i}: skip it, x(${e.i + 1}) = ${e.skip.x}; or take it, w(${e.i}) + x(next(${e.i})) = ${t.w} + ${t.x} = ${t.total}. ${e.takeWins ? 'Taking' : 'Skipping'} is larger: ${e.value}.`;
      },
      start: () => 'Start at x(1) and ask, at each request, whether taking it was the larger choice.',
      walk: e => (e.took ? `x(${e.from}) came from taking request ${e.from}: jump to next(${e.from}) = ${e.to}.` : `Skipping was at least as good: move to request ${e.to}.`),
      done: () => `Requests ${chosen.join(' and ')}: total weight ${best}.`,
    },
    key: {show: sel, sort: sel, next: sel, cell: sel, walk: sel, done: sel},
    slow: {show: slow, sort: slow, next: slow, cell: slow, walk: slow, done: slow},
  };
  const B = beatsOf(beats, F.code, F.cap, {});
  const pos = (i: number): Cell[] => [[X, i - 1]];
  let swept = false;
  for (const e of events) {
    const kind = ({show: 'Requests', sort: 'Sort', next: 'next(i)', base: 'Base case', cell: 'Cell', start: 'Read back', walk: 'Read back', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'show':
        yield* tl.show(e.order.map(bar));
        break;
      case 'sort':
        yield* tl.sort(e.order.map(String));
        break;
      case 'next': {
        const {q, mv} = times(e.fast), f = R[e.i - 1].f;
        yield* all(tl.set(String(e.i), 'current', q), tl.sweep(f));
        swept = true;
        if (e.value <= n) yield* tl.set(String(e.value), 'frontier', q);
        yield* all(tb.set([NEXT, e.i - 1], e.value, T.ink), flow.say(`next(${e.i}) = ${e.value}`, T.frontier, q));
        yield* all(tl.set(String(e.i), 'idle', mv), e.value <= n ? tl.set(String(e.value), 'idle', mv) : undefined);
        break;
      }
      case 'base':
        yield* all(tb.set(e.at, 0, T.ink), flow.tidy(DUR.quick));
        break;
      case 'cell': {
        const {q, mv} = times(e.fast), nx = e.take.from[1] + 1; // next(i)
        const R_ = R[e.i - 1];
        yield* all(flow.tidy(q), tl.set(String(e.i), 'current', q), tl.sweep(R_.f));
        if (nx <= n) yield* tl.set(String(nx), 'frontier', q);
        yield* all(flow.mark([e.skip.from, e.take.from], 'frontier', q), flow.mark([e.at], 'current', q),
                   flow.arrow(e.skip.from, e.at, T.frontier, 4, mv),
                   flow.say(`max(${e.skip.x}, ${e.take.w}+${e.take.x}) = ${e.value}`, T.frontier, q));
        const w = yield* flow.pick([e.skip.from, e.take.from], [String(e.skip.x), `${e.take.w}+${e.take.x}`], e.takeWins ? 1 : 0, tb.cellAt(e.at), e.fast);
        yield* all(flow.land(w, e.at, e.value, e.fast), tl.set(String(e.i), 'idle', mv), nx <= n ? tl.set(String(nx), 'idle', mv) : undefined);
        break;
      }
      case 'start':
        yield* all(flow.tidy(DUR.quick), tl.set(String(e.i), 'current', DUR.quick));
        yield* flow.start([X, e.i - 1]);
        break;
      case 'walk': {
        const to = e.to - 1;
        if (e.took) yield* all(flow.step([X, e.from - 1], [X, to], e.take), tl.set(String(e.from), 'final'));
        else yield* flow.step([X, e.from - 1], [X, to]);
        break;
      }
      case 'done':
        flow.line.text(`take  ${chosen.join(', ')}   total ${best}`);
        yield* flow.release();
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, kind) ? DUR.key : DUR.quick);
  }
  void swept;
  void pos;
  void ROW;
}
