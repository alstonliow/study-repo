// Earliest-finish-time-first on the eight requests of the note's figure: the bars arrive as drawn, slide into order of finishing
// time, and are met one by one; a bar that starts at or after the dashed line t is taken (it lifts and the line jumps to its end),
// any other is struck through and fades. The variables dock holds t.
import type {View2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TimelineView} from '../families/timeline';
import type {Interval} from '../families/timeline-events.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {useTheme} from '../theme';
import algorithm, {example, type EftEvent} from '../../../scenes/fig-greedy-algorithms-2.algo.ts';

export function* eftScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const Q = example.requests, n = Q.length;
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, speed: 0.6, title: 'Earliest finish time first'});
  F.vars!.declare('t');
  const tl = new TimelineView(T, F.L.stage, {t0: 0, t1: 11, rows: n});
  F.put('stage', tl.root);
  yield* F.enter();
  yield* F.cap.say('Requests are intervals [s, f) on a time axis. The greedy rule keeps the one that finishes earliest, then every later one that fits.');

  const bar = (i: number): Interval => ({id: String(i), start: Q[i - 1].s, end: Q[i - 1].f});
  const takes = events.filter((e): e is Extract<EftEvent, {t: 'take'}> => e.t === 'take');
  const skips = events.filter((e): e is Extract<EftEvent, {t: 'skip'}> => e.t === 'skip');
  const considers = events.filter((e): e is Extract<EftEvent, {t: 'consider'}> => e.t === 'consider');
  const done = events[events.length - 1] as Extract<EftEvent, {t: 'done'}>;
  const key = new Map<EftEvent, string>([
    [events[0], 'The eight requests, numbered as drawn; the numbers are not in order of finishing time.'],
    [events[1], 'Sorted by finishing time: request 2 ends first, at 4.'],
    [takes[0], `Request ${takes[0].i} is taken, since nothing is taken yet; the line t jumps to its finish, ${takes[0].t1}.`],
    [skips[0], `Request ${skips[0].i} starts at ${Q[skips[0].i - 1].s}, before t = ${takes[0].t1}: it overlaps request ${skips[0].by}, so it is skipped.`],
    [takes[1], `Request ${takes[1].i} starts exactly at t = ${takes[0].t1}, where request ${takes[0].i} ends: taken, and t becomes ${takes[1].t1}.`],
    [takes[2], `Request ${takes[2].i} starts at ${Q[takes[2].i - 1].s} ≥ t = ${takes[1].t1}: taken. Nothing is left after it.`],
    [done, `Requests ${done.taken.join(', ')} are taken: three requests, the most any compatible set can have.`],
  ]);
  const sel = (e: EftEvent) => key.get(e) ?? null;
  const slow = (e: EftEvent) => key.has(e);
  const beats: Beats<EftEvent, {}> = {
    lines: {
      show: 'sort the requests',
      sort: 'sort the requests',
      init: '$R\\gets\\emptyset$',
      consider: 'if $s(i)\\ge t$',
      take: '$R\\gets R\\cup\\{i\\}$',
      skip: 'if $s(i)\\ge t$',
      done: '^return',
    },
    say: {
      show: () => 'The requests in the order given.',
      sort: () => 'Sort by finishing time: the bars slide into order, earliest finish at the bottom.',
      init: () => 'R is empty and t = −∞: nothing taken yet.',
      consider: e => `Request ${e.i}: s = ${Q[e.i - 1].s}${e.t0 === -Infinity ? ' ≥ −∞' : e.test ? ` ≥ t = ${e.t0}` : ` < t = ${e.t0}`}?`,
      take: e => `Take request ${e.i}; t ← f(${e.i}) = ${e.t1}.`,
      skip: e => `Skip request ${e.i}: it starts before t and overlaps request ${e.by}.`,
      done: e => `R = {${e.taken.join(', ')}}.`,
    },
    key: {show: sel, sort: sel, take: sel, skip: sel, done: sel},
    slow: {show: slow, sort: slow, take: slow, skip: slow, done: slow, consider: e => e === considers[0]},
  };
  const B = beatsOf(beats, F.code, F.cap, {});
  for (const e of events) {
    const kind = ({show: 'Requests', sort: 'Sort', init: 'Start', consider: 'Test', take: 'Take', skip: 'Skip', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'show':
        yield* tl.show(e.order.map(bar));
        break;
      case 'sort':
        yield* tl.sort(e.order.map(String));
        break;
      case 'init':
        yield* F.vars!.set('t', '−∞');
        break;
      case 'consider':
        yield* tl.set(String(e.i), 'current');
        break;
      case 'take':
        yield* all(tl.lift(String(e.i)), tl.sweep(e.t1), F.vars!.set('t', e.t1));
        break;
      case 'skip':
        yield* tl.reject(String(e.i), String(e.by));
        break;
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, kind) ? DUR.key : DUR.quick);
  }
}
