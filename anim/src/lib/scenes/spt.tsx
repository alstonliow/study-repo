// Shortest processing time first on five jobs (6, 2, 8, 3, 5): the jobs lie end to end on the machine in the order given (top
// row, left as grey ghosts), slide into order of length (bottom row), then are run one by one; the dashed line is T, the
// finishing time of the job just run, and each finished job shows its completion time. The dock holds T and the sum.
import {Txt, type View2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TimelineView} from '../families/timeline';
import type {Interval} from '../families/timeline-events.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {FONT, FS, useTheme} from '../theme';
import algorithm, {example, total, type SptEvent} from '../../../scenes/fig-greedy-algorithms-3.algo.ts';

export function* sptScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const ts = example.times, n = ts.length, sum = ts.reduce((a, b) => a + b, 0);
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, speed: 0.6, title: 'Shortest processing time first'});
  F.vars!.declare('T', 'Σ');
  const tl = new TimelineView(T, F.L.stage, {t0: 0, t1: sum, step: 2, rowH: 170, barH: 104});
  const rows = ['in the order given', 'sorted by length'].map((text, k) => (
    <Txt text={text} position={[tl.x(0) - 8, tl.rowY(1 - k) - 90]} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.min} fill={T.sub} opacity={0} />
  ) as Txt);
  F.put('stage', tl.root, ...rows);
  yield* F.enter();
  yield* F.cap.say('One machine runs n jobs one after another. The sum of the completion times C is smallest when the shortest jobs go first.');

  const given: Interval[] = [];
  let at = 0;
  ts.forEach((t, k) => {
    given.push({id: String(k + 1), start: at, end: at + t, label: String(t), row: 1});
    at += t;
  });
  const ghost = (b: Interval): Interval => ({...b, id: `g${b.id}`, label: ''});
  const runs = events.filter((e): e is Extract<SptEvent, {t: 'run'}> => e.t === 'run');
  const done = events[events.length - 1] as Extract<SptEvent, {t: 'done'}>;
  const asGiven = total(ts, ts.map((_, k) => k + 1));
  const key = new Map<SptEvent, string>([
    [events[0], `Five jobs, the number in a bar is its length: in this order the completion times add up to ${asGiven}.`],
    [events[1], 'Sorted by length: the bars slide into the bottom row, shortest first.'],
    [runs[0], `The shortest job, ${ts[runs[0].job - 1]}, finishes at T = ${runs[0].T}: Σ = ${runs[0].sigma}.`],
    [runs[2], `T = ${runs[2].T}, and Σ = ${runs[2].sigma - runs[2].T} + ${runs[2].T} = ${runs[2].sigma}: every job after it also waits for it.`],
    [done, `Σ = ${done.sigma}, against ${asGiven} in the order given: the long jobs went last, so they delayed the fewest others.`],
  ]);
  const sel = (e: SptEvent) => key.get(e) ?? null;
  const slow = (e: SptEvent) => key.has(e);
  const beats: Beats<SptEvent, {}> = {
    lines: {
      show: 'sort the jobs',
      sort: 'sort the jobs',
      init: '$T\\gets0$',
      run: e => ['$T\\gets T+t', '$\\Sigma\\gets\\Sigma+T$'],
      done: '^return',
    },
    say: {
      show: () => 'The jobs in the order given, end to end on the machine.',
      sort: () => 'Sort by processing time: the shortest job first.',
      init: () => 'T = 0 and Σ = 0 before the first job.',
      run: e => `Job of length ${ts[e.job - 1]}: T = ${e.before} + ${ts[e.job - 1]} = ${e.T}; Σ becomes ${e.sigma}.`,
      done: e => `Σ = ${e.sigma}.`,
    },
    key: {show: sel, sort: sel, run: sel, done: sel},
    slow: {show: slow, sort: slow, init: () => false, run: slow, done: slow},
  };
  const B = beatsOf(beats, F.code, F.cap, {});
  for (const e of events) {
    const kind = ({show: 'Jobs', sort: 'Sort', init: 'Start', run: 'Run', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'show':
        yield* all(tl.show([...given.map(ghost), ...given]), ...[rows[0]].map(r => r.opacity(1, DUR.move)));
        yield* all(...given.map(b => tl.set(`g${b.id}`, 'dim', DUR.quick)));
        break;
      case 'sort': {
        yield* rows[1].opacity(1, DUR.move);
        let s = 0;
        const moves = e.order.map(j => {
          const m = {id: String(j), start: s, row: 0};
          s += ts[j - 1];
          return m;
        });
        yield* tl.slide(moves);
        break;
      }
      case 'init':
        yield* all(F.vars!.set('T', 0), F.vars!.set('Σ', 0));
        break;
      case 'run': {
        const id = String(e.job);
        yield* all(tl.set(id, 'current', DUR.quick), tl.sweep(e.T));
        yield* all(F.vars!.set('T', e.T), F.vars!.set('Σ', e.sigma), tl.lift(id));
        const chip = (<Txt text={String(e.T)} position={[tl.x(e.T) - 8, tl.rowY(0) + 92]} offset={[1, 0]} fontFamily={FONT.serif} fontSize={FS.min} fill={T.final} opacity={0} />) as Txt;
        tl.root.add(chip);
        yield* chip.opacity(1, DUR.move);
        break;
      }
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    if (B.key(e, kind)) yield* waitFor(DUR.key + DUR.read);
    else yield* waitFor(DUR.quick);
  }
}
