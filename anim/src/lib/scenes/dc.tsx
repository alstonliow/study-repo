// Divide and conquer on a layer: the calls of Solve(l, r, lo, hi) as bars on rows by depth, each scanning only the splits between its bounds.
import type {View2D} from '@motion-canvas/2d';
import {collect} from '../algo.ts';
import {type Beats} from '../beats';
import {useFrame} from '../frame';
import {DcRange} from '../families/dcrange';
import type {DcEvent} from '../families/dcrange-events.ts';
import {playDc} from '../families/dcrange-play';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';
import algorithm, {example} from '../../../scenes/fig-divide-and-conquer-dp-1.algo.ts';

export function* dcScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 200, speed: 0.6, codeSize: 28, minLine: 36, codeSlack: 24});
  const calls = events.filter((e): e is Extract<DcEvent, {t: 'call'}> => e.t === 'call');
  const scans = events.filter((e): e is Extract<DcEvent, {t: 'scan'}> => e.t === 'scan');
  const fills = events.filter((e): e is Extract<DcEvent, {t: 'fill'}> => e.t === 'fill');
  const end = events[events.length - 1] as Extract<DcEvent, {t: 'done'}>;
  const n = example.x.length, first = example.k;
  const depths = Math.max(...calls.map(c => c.depth)) + 1;
  const dc = new DcRange(T, F.L.stage, F.L.aux!, n, first, depths);
  F.put('stage', dc.root);
  F.put('aux', dc.aux);
  const depthOf = new Map(calls.map(c => [c.id, c.depth]));
  yield* F.enter(dc.appear());
  yield* F.cap.say(`Layer ${first} of splitting ${example.x.join(' ')} into ${first} groups: f(i) is the least cost of the first i numbers.`);

  const sideOf = (e: DcEvent) => (e.t === 'call' ? `${e.side === 'left' ? 'left' : 'right'} half` : '');
  const left = calls.find(c => c.side === 'left')!, right = calls.find(c => c.side === 'right')!;
  const key = new Map<DcEvent, string>([
    [events[0], 'The cells at the bottom are the indices of the layer to compute; the axis runs over indices and split points.'],
    [calls[0], `The root solves every index ${calls[0].l}..${calls[0].r} and may use every split ${calls[0].lo}..${calls[0].hi}.`],
    [scans[0], `The middle ${scans[0].m} scans ${scans[0].cands.length} splits; the least is p = ${scans[0].best}.`],
    [fills[0], `f(${fills[0].m}) = ${fills[0].value}: its best split ${fills[0].opt} cuts the bounds of the two halves.`],
    [left, `The ${sideOf(left)}: the indices ${left.l}..${left.r} can only split at ${left.lo}..${left.hi}, at most the root's best split.`],
    [right, `The ${sideOf(right)}: the indices ${right.l}..${right.r} split at ${right.lo}..${right.hi}, at least the root's best split.`],
    [fills[fills.length - 1], `The last value: f(${fills[fills.length - 1].m}) = ${fills[fills.length - 1].value}.`],
    [end, `${end.scanned} splits scanned in all; the plain recurrence scans ${end.plain}.`],
  ]);
  const sel = (e: DcEvent) => key.get(e) ?? null;
  const slow = (e: DcEvent) => key.has(e);
  const beats: Beats<DcEvent, {}> = {
    lines: {
      init: 'Solve($j,n,j-1,n-1$)',
      call: e => (e.parent ? (e.side === 'left' ? 'Solve($l,m-1' : 'Solve($m+1') : 'Solve($j,n,j-1,n-1$)'),
      scan: ['$m\\gets', 'if $v<f_j(m)$ then'],
      fill: '$f_j(m)\\gets v$',
      done: 'Solve($j,n,j-1,n-1$)',
    },
    say: {
      init: () => 'Start: the layer before is known; Solve is called on every index with every split allowed.',
      call: e => (e.parent ? `The ${e.side} half: indices ${e.l}..${e.r}, splits ${e.lo}..${e.hi}.` : `Solve(${e.l}, ${e.r}, ${e.lo}, ${e.hi}): all indices, all splits.`),
      scan: e => `Middle m = ${e.m}: the splits ${e.from}..${e.to} give ${e.cands.map(c => c.sum).join(', ')}; the least, at p = ${e.best}.`,
      fill: e => `f(${e.m}) = ${e.value}, split ${e.opt}; the halves keep the bounds on each side of ${e.opt}.`,
      done: () => `${end.scanned} splits scanned, against ${end.plain} without the bounds.`,
    },
    key: {init: sel, call: sel, scan: sel, fill: sel, done: sel},
    slow: {init: slow, call: slow, scan: slow, fill: slow, done: slow},
  };
  yield* playDc({view: dc, depthOf, code: F.code, cap: F.cap}, events, beats);
}
