// Ternary search on f(x) = (x - 2)^2 + 1 over [0, 5], three rounds (the note's example): the curve, two probe points that
// drop onto it each round, the lower one lit, the third of the interval beyond the higher one greyed out while the interval
// bar under the axis shrinks. The variables dock holds the round and the ends l and h.
import type {View2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {CurveView} from '../families/curve';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {useTheme} from '../theme';
import algorithm, {example, f, type TernaryEvent} from '../../../scenes/fig-ternary-search-2.algo.ts';

const num = (v: number) => String(Math.round(v * 100) / 100);

export function* ternaryScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, speed: 1, title: 'Ternary search'});
  F.vars!.declare('t', 'l', 'h');
  const hi = Math.max(f(example, example.l), f(example, example.h));
  const cv = new CurveView(T, F.L.stage, {x0: example.l, x1: example.h, f: x => f(example, x), y0: 0, y1: hi + 0.5});
  F.put('stage', cv.root);
  yield* F.enter(cv.appear());
  yield* F.cap.say('f(x) = (x − 2)² + 1 on [0, 5] has one minimum. Each round probes two points and drops the third that cannot hold it.');
  yield* all(F.vars!.set('l', num(example.l)), F.vars!.set('h', num(example.h)));

  const probes = events.filter((e): e is Extract<TernaryEvent, {t: 'probe'}> => e.t === 'probe');
  const keeps = events.filter(e => e.t === 'keepLeft' || e.t === 'keepRight');
  const done = events[events.length - 1] as Extract<TernaryEvent, {t: 'done'}>;
  const key = new Map<TernaryEvent, string>([
    [probes[0], `Round 1: m₁ = ${num(probes[0].m1)} and m₂ = ${num(probes[0].m2)} cut [0, 5] into thirds; f(m₁) = ${num(probes[0].f1)}, f(m₂) = ${num(probes[0].f2)}.`],
    [keeps[0], 'f(m₁) < f(m₂): the minimum cannot lie right of m₂, so the last third is dropped.'],
    [keeps[1], 'f(m₁) > f(m₂) here: the minimum cannot lie left of m₁, so the first third goes.'],
    [done, `After three rounds [${num(done.l)}, ${num(done.h)}] still holds the minimum x* = 2; its midpoint ${num(done.x)} is returned.`],
  ]);
  const sel = (e: TernaryEvent) => key.get(e) ?? null;
  const slow = (e: TernaryEvent) => key.has(e);
  const beats: Beats<TernaryEvent, {}> = {
    lines: {
      show: 'for $t=1$',
      probe: '$m_1\\gets',
      compare: 'if $f(m_1)<f(m_2)$',
      keepLeft: '$h\\gets m_2$',
      keepRight: '$l\\gets m_1$',
      done: '^return',
    },
    say: {
      show: () => 'The current interval [l, h] is the bar under the axis.',
      probe: e => `Round ${e.r}: m₁ = ${num(e.m1)}, m₂ = ${num(e.m2)}, one third of [${num(e.l)}, ${num(e.h)}] from each end.`,
      compare: e => (e.firstLower ? 'f(m₁) is the smaller value: the minimum is not beyond m₂.' : 'f(m₂) is the smaller value: the minimum is not before m₁.'),
      keepLeft: e => `h ← m₂ = ${num(e.h)}: (m₂, h] is discarded.`,
      keepRight: e => `l ← m₁ = ${num(e.l)}: [l, m₁) is discarded.`,
      done: e => `Return (l + h) / 2 = ${num(e.x)}.`,
    },
    key: {probe: sel, keepLeft: sel, keepRight: sel, done: sel},
    slow: {probe: slow, keepLeft: slow, keepRight: slow, done: slow},
  };
  const B = beatsOf(beats, F.code, F.cap, {});
  let cur: [number, number] = [example.l, example.h]; // the interval [l, h] now
  for (const e of events) {
    const kind = ({show: 'Start', probe: 'Probe', compare: 'Compare', keepLeft: 'Keep left', keepRight: 'Keep right', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'show':
        break;
      case 'probe':
        cur = [e.l, e.h];
        yield* all(F.vars!.set('t', e.r), cv.probe([e.m1, e.m2], [e.f1, e.f2]));
        break;
      case 'compare':
        yield* cv.compare(e.firstLower);
        break;
      case 'keepLeft':
        yield* all(cv.discard(e.drop[0], e.drop[1], cur[0], e.h), F.vars!.set('h', num(e.h)));
        break;
      case 'keepRight':
        yield* all(cv.discard(e.drop[0], e.drop[1], e.l, cur[1]), F.vars!.set('l', num(e.l)));
        break;
      case 'done':
        yield* cv.result(e.x);
        yield* waitFor(DUR.end);
        break;
    }
    if (B.key(e, kind)) yield* waitFor(DUR.key + DUR.read);
    else yield* waitFor(DUR.quick);
  }
}
