// Knuth's optimization: two tables, f(i,j) (its cell computed from f(i,k) + f(k+1,j) plus w) and K(i,j) (the best split), filled by
// increasing length; under them the bar of the splits k = 1..n-1: the splits of the interval (i,j) are lit, those outside the range
// [K(i,j-1), K(i+1,j)] are dimmed (skipped), the ones in the range show their sum, the least wins.
import {Node, Rect, Txt, type View2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TableView} from '../families/table';
import type {Box} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {look, tint, type State} from '../states.ts';
import {FONT, FS, useTheme, type Theme} from '../theme';
import {CandTable} from './interval';
import algorithm, {example, type KEvent} from '../../../scenes/fig-knuth-optimization-1.algo.ts';

type KCell = Extract<KEvent, {t: 'cell'}>;

/** The splits k = 1..n-1 as chips on a bar with their sums beneath, a head saying which interval and which range. */
class SplitBar {
  readonly root = (<Node />) as Node;
  private readonly bg: Rect[] = [];
  private readonly tx: Txt[] = [];
  private readonly sums: Txt[] = [];
  private readonly head: Txt;
  private readonly w: number;

  constructor(private readonly T: Theme, box: Box, readonly n: number) {
    const m = n - 1;
    this.w = Math.min(96, Math.floor((box.w - (m - 1) * 24) / m));
    const x0 = box.x + box.w / 2 - (m * this.w + (m - 1) * 24) / 2 + this.w / 2, y = box.y + box.h / 2 - 8;
    this.head = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} position={[box.x + box.w / 2, y - this.w / 2 - 36]} opacity={0} />) as Txt;
    this.root.add(this.head);
    for (let k = 1; k <= m; k++) {
      const x = x0 + (k - 1) * (this.w + 24);
      const r = (<Rect width={this.w} height={this.w * 0.8} radius={12} position={[x, y]} fill={tint(T.bg, 0)} stroke={T.sub} lineWidth={3} opacity={0.12} />) as Rect;
      const t = (<Txt text={`k=${k}`} fontFamily={FONT.serif} fontSize={FS.small} fill={T.ink} position={[x, y]} opacity={0.12} />) as Txt;
      const s = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} position={[x, y + this.w * 0.4 + 32]} opacity={0} />) as Txt;
      this.bg.push(r), this.tx.push(t), this.sums.push(s);
      this.root.add([r, t, s]);
    }
  }

  private *chip(k: number, s: State | 'off' | 'out', dur = DUR.quick) {
    const T = this.T, i = k - 1;
    if (s === 'off') yield* all(this.bg[i].opacity(0.12, dur), this.tx[i].opacity(0.12, dur), this.bg[i].stroke(T.sub, dur), this.bg[i].fill(tint(T.bg, 0), dur));
    else if (s === 'out') yield* all(this.bg[i].opacity(0.4, dur), this.tx[i].opacity(0.4, dur), this.bg[i].stroke(T.sub, dur), this.bg[i].fill(tint(T.bg, 0), dur), this.tx[i].fill(T.sub, dur));
    else {
      const L = look(T, s);
      yield* all(this.bg[i].opacity(1, dur), this.tx[i].opacity(1, dur), this.bg[i].stroke(L.stroke, dur), this.bg[i].fill(L.fill, dur), this.tx[i].fill(L.ink, dur));
    }
  }

  /** The bar for the interval (i,j): the splits i..j-1 exist, those inside [lo,hi] are lit, the others are skipped. */
  *show(e: KCell) {
    this.head.text(`(${e.i},${e.j}):  K(${e.i},${e.j - 1}) = ${e.lo},  K(${e.i + 1},${e.j}) = ${e.khi}`);
    yield* all(this.head.opacity(1, DUR.quick), ...this.sums.map(s => s.opacity(0, DUR.quick)), ...Array.from({length: this.n - 1}, (_, q) => {
      const k = q + 1;
      return this.chip(k, k < e.i || k > e.j - 1 ? 'off' : k >= e.lo && k <= e.hi ? 'frontier' : 'out');
    }));
  }

  *try(k: number, sum: number) {
    yield* all(this.sums[k - 1].text(String(sum)).opacity(1, DUR.quick), this.chip(k, 'current'));
    yield* this.chip(k, 'frontier');
  }

  *pick(k: number, tries: {k: number}[]) {
    yield* all(...tries.map(t => this.chip(t.k, t.k === k ? 'final' : 'out')));
  }

  /** Before the first interval: every split dimmed, the head naming the bar. */
  *idle() {
    this.head.text('the splits k of an interval (i,j)');
    yield* all(this.head.opacity(1, DUR.quick), ...Array.from({length: this.n - 1}, (_, q) => this.chip(q + 1, 'out')));
  }

  *hide() {
    yield* all(this.head.opacity(0, DUR.quick), ...this.sums.map(s => s.opacity(0, DUR.quick)), ...Array.from({length: this.n - 1}, (_, q) => this.chip(q + 1, 'off')));
  }
}

export function* knuthScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 232, speed: 0.6, codeSize: 28, minLine: 36, codeSlack: 24});
  const n = example.a.length;
  const S = F.L.stage;
  const half = Math.floor((S.w - 16) / 2);
  const labels = (p: string) => Array.from({length: n}, (_, c) => `${p}=${c + 1}`);
  const fT = new CandTable(T, {...S, w: half}, {rows: n, cols: n, rowLabels: labels('i'), colLabels: labels('j'), cellW: 72, expr: false});
  const kT = new TableView(T, {...S, x: S.x + half + 16, w: half}, {rows: n, cols: n, rowLabels: labels('i'), colLabels: labels('j'), cellW: 72, expr: false});
  const bar = new SplitBar(T, F.L.aux!, n);
  F.put('stage', fT.root, kT.root);
  F.put('aux', bar.root);
  const cells = events.filter((e): e is KCell => e.t === 'cell');
  
  const end = events[events.length - 1] as Extract<KEvent, {t: 'done'}>;
  const first = cells[0];
  const firstNarrow = cells.find(e => e.tries.length < e.j - e.i)!;
  const lastCell = cells[cells.length - 1];
  const one = cells.find(e => e.j - e.i > 1 && e.tries.length === 1)!;
  const key = new Map<KEvent, string>([
    [events[0], 'The base: f(i,i) = 0 on the diagonal and K(i,i) = i; K is the best split found.'],
    [first, 'Two piles: only the split k = i; its sum is 0 and w is added, so f(1,2) = 2 and K(1,2) = 1.'],
    [firstNarrow, `For (${firstNarrow.i},${firstNarrow.j}) the splits are 1..${firstNarrow.j - 1}, but only ${firstNarrow.lo}..${firstNarrow.hi} lie between K(${firstNarrow.i},${firstNarrow.j - 1}) and K(${firstNarrow.i + 1},${firstNarrow.j}): the others are skipped.`],
    [one, `For (${one.i},${one.j}) the range has shrunk to the one split k = ${one.lo}, out of ${one.j - one.i}.`],
    [lastCell, `The corner: f(1,${n}) = ${lastCell.value} with the single split K = ${lastCell.best}; the range was one split out of ${n - 1}.`],
    [end, `${end.tried} splits were tried in all, against ${end.full} for the full scan.`],
  ]);
  const sel = (e: KEvent) => key.get(e) ?? null;
  const slow = (e: KEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
  const beats: Beats<KEvent, {}> = {
    lines: {
      base: '$f(i,i)\\gets0$',
      cell: e => (e.tries.length > 1 ? ['$lo\\gets K(i,j-1)$', '$f(i,j)\\gets f(i,j)+w(i,j)$'] : ['$lo\\gets K(i,j-1)$', '$f(i,j)\\gets f(i,j)+w(i,j)$']),
      done: '^return',
    },
    say: {
      base: () => 'Base: f(i,i) = 0 and K(i,i) = i.',
      cell: e => {
        const t = e.tries.map(x => `k=${x.k}: ${x.sum}`).join(', ');
        if (e.fast) return `(${e.i},${e.j}): range ${e.lo}..${e.hi}; ${t}; least at k = ${e.best}; f = ${e.sum} + ${e.w} = ${e.value}.`;
        return `Interval (${e.i},${e.j}): the splits are ${e.i}..${e.j - 1}, the range is ${e.lo}..${e.hi}. ${t}. The least is ${e.sum} at k = ${e.best}; add w = ${e.w}: f(${e.i},${e.j}) = ${e.value}.`;
      },
      done: e => `${e.tried} splits tried, ${e.full} without the range.`,
    },
    key: {base: sel, cell: sel, done: sel},
    slow: {base: slow, cell: slow, done: slow},
  };
  yield* F.enter(fT.appear(), kT.appear());
  yield* F.cap.say('f(i,j) is the least cost of merging the piles i..j, K(i,j) the split that attains it; the splits tried lie between two neighbouring entries of K.');
  const B = beatsOf(beats, F.code, F.cap, {});
  for (const e of events) {
    const kind = ({base: 'Base', cell: 'Interval', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    if (e.t === 'base') {
      yield* all(bar.idle(), ...Array.from({length: n}, (_, i) => all(fT.set([i, i], 0, T.ink), kT.set([i, i], i + 1, T.ink))));
    } else if (e.t === 'cell') {
      const f = e.fast;
      yield* bar.show(e);
      if (!f && e.tries.length > 1) for (const t of e.tries) yield* bar.try(t.k, t.sum);
      else yield* all(...e.tries.map(t => bar.try(t.k, t.sum)));
      yield* bar.pick(e.best, e.tries);
      const used = [[e.i - 1, e.best - 1], [e.best, e.j - 1]] as [number, number][];
      fT.plan([e.i - 1, e.j - 1], {chips: [String(e.fa), String(e.fb)], mode: 'sum', mid: String(e.sum)});
      yield* all(fT.compute([e.i - 1, e.j - 1], e.value, used, undefined, [], {fast: f, plus: e.w}), kT.set([e.i - 1, e.j - 1], e.best, T.ink));
    } else {
      yield* fT.clear();
      yield* waitFor(DUR.end);
    }
    yield* waitFor(B.key(e, kind) ? DUR.key : DUR.quick);
  }
}
