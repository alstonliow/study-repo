// Chain dynamic programs over a sequence (lis-events.ts): longest increasing subsequence and stacking blocks share this
// body. The table has the items on top and x(i) under them; every candidate j is an arc over the index labels from i to
// j, and a chip 'w + x(j)' flies from x(j) to x(i): the larger value lands (the old one is struck out), a candidate that
// does not beat it is struck itself. The chosen successor's arc stays; the walk back follows the stayed arcs.
// Wished library change: the candidate arcs and chips as a routine of the table family; until then ChainTable
// reaches the view's private parts.
import type {View2D} from '@motion-canvas/2d';
import {Line, Node, Txt} from '@motion-canvas/2d';
import {all, easeInOutCubic, waitFor} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TableView, type TableOptions} from '../families/table';
import type {Cell} from '../families/table-events.ts';
import {forget, ring, roll, strike} from '../fx';
import {resetMarks} from '../marks';
import {DUR, EASE, arc} from '../motion.ts';
import {FS, useTheme} from '../theme';
import {face} from '../widgets';
import {SPACE, UNIT} from '../layouts.ts';
import type {ChainEvent} from './lis-events.ts';
import lis1, {example as lis1Example} from '../../../scenes/fig-lis-1.algo.ts';
import lis2, {example as lis2Example, orient} from '../../../scenes/fig-lis-2.algo.ts';

type Item = Extract<ChainEvent, {t: 'item'}>;
const CH = UNIT.row + SPACE.xs;

export class ChainTable extends TableView {
  hot: Cell[] = [];
  private kept: Line[] = []; // the chosen successors' arcs
  constructor(T: any, box: any, o: TableOptions, private readonly xRow: number, private readonly lift: number) {
    super(T, box, o);
  }

  private arcLine(i: number, j: number, color: string, width: number) {
    const s = this, a = s.at([0, i]), b = s.at([0, j]), top = s.y0 - CH - 6, h = 24 + this.lift * Math.abs(j - i);
    return (<Line points={[[a.x, top], [a.x, top - h], [b.x, top - h], [b.x, top]]} radius={20} stroke={color} lineWidth={width} endArrow
                  arrowSize={14} lineCap="round" end={0} />) as Line;
  }

  /** The items' top rows appear. */
  *seq(rows: string[][]) {
    yield* this.fill([...rows.slice(0, this.xRow), ...Array.from({length: rows.length - this.xRow}, (_, k) => rows[this.xRow + k])]);
  }

  /** Item i: its starting value, then each candidate in turn. */
  *item(e: Item, w: number) {
    const s = this, T = this.T, f = e.fast ? 0.4 : 1, X = this.xRow, i = e.i;
    const q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    yield* all(this.clear(q), this.setCell(s.settled ? [...this.hot, s.settled] : this.hot, 'idle', q));
    s.settled = undefined;
    this.hot = [];
    yield* all(this.setCell([X, i], 'current', q), this.setCell([0, i], 'current', q), s.light({col: i}, q));
    yield* roll(s.txt[X][i], String(w), T.update, q);
    s.txt[X][i].fontFamily(face(String(w)));
    let cur = w, curArc: Line | undefined;
    for (const c of e.cands) {
      const src: Cell[] = [[X, c.j], [0, c.j]];
      yield* s.expr.text(c.text).opacity(1, q);
      if (!c.ok) {
        yield* this.setCell([0, c.j], 'reject', q);
        yield* waitFor(q);
        yield* this.setCell([0, c.j], 'idle', q);
        continue;
      }
      const link = this.arcLine(i, c.j, T.frontier, 5);
      s.under.add(link);
      yield* all(this.setCell(src, 'frontier', q), link.end(1, mv, easeInOutCubic));
      const chip = (<Txt text={`${w}+${c.sum - w}`} fontFamily={face('0')} fontSize={FS.min} fill={T.frontier} position={s.at(src[0])}
                         shadowColor={T.frontier} shadowBlur={12} />) as Txt;
      this.fx.add(chip);
      const to = s.at([X, i]);
      yield* arc(s.at(src[0]), to, p => chip.position(p), tr);
      yield* roll(chip, String(c.sum), T.update, q);
      if (c.sum > cur) {
        const old = s.txt[X][i] as Txt;
        const ghost: Node = yield* strike(this.fx, old, T.reject, 14, mv);
        old.text(String(c.sum)).fontFamily(face(String(c.sum)));
        chip.remove();
        yield* all(forget(ghost, mv), curArc ? curArc.opacity(0, mv) : undefined);
        curArc?.remove();
        curArc = link;
        cur = c.sum;
      } else {
        const ghost: Node = yield* strike(this.fx, chip, T.reject, 14, mv);
        chip.remove();
        yield* all(forget(ghost, mv), link.opacity(0, mv));
        link.remove();
      }
      yield* this.setCell(src, 'idle', q);
    }
    if (curArc) {
      this.kept.push(curArc);
      yield* all(curArc.stroke(T.final, mv), curArc.lineWidth(8, mv));
    }
    s.settled = [X, i];
    this.hot = [];
    yield* all(ring(this.fx, s.at([X, i]), s.cw / 2, T.update, mv), this.setCell([X, i], 'final', q), this.setCell([0, i], 'idle', q),
               s.expr.text(`x(${i + ((s.o as {base?: number}).base ?? 0)}) = ${e.value}`).opacity(1, q));
  }

  /** The best start is lit. */
  *pick(i: number) {
    const s = this;
    yield* all(this.clear(), this.setCell(s.settled ?? [], 'idle'));
    s.settled = [this.xRow, i];
    yield* all(ring(this.fx, s.at([this.xRow, i]), s.cw / 2, this.T.update, DUR.move), this.setCell([this.xRow, i], 'final'));
  }
}

export interface ChainConfig {
  algorithm: Algorithm<any, ChainEvent, unknown>;
  input: any;
  table: TableOptions;
  xRow: number;
  lift: number;
  base: number; // the first item's number in the narration (0 or 1)
  weight: (i: number) => number;
  intro: string;
  /** Pseudocode lines (by text): the item's start and end, the seq line, the pick line. */
  lines: {seq: string | [string, string]; item: [string, string]; pick: string};
  name: (i: number) => string; // an item in words
  captions: Record<'seq' | 'empty' | 'none' | 'compete' | 'many' | 'last' | 'pick' | 'walk' | 'done', string | ((events: ChainEvent[]) => string)>;
  doneSay: (events: ChainEvent[]) => string;
}

export function* chainScene(view: View2D, C: ChainConfig) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(C.algorithm.run(C.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36});
  const tb = new ChainTable(T, F.L.stage, {...C.table, maxTier: 1.25, ...({base: C.base} as any)}, C.xRow, C.lift);
  F.put('stage', tb.root);
  yield* F.enter(tb.appear());
  yield* F.cap.say(C.intro);

  const items = events.filter((e): e is Item => e.t === 'item');
  const nOk = (e: Item) => e.cands.filter(c => c.ok).length;
  const walks = events.filter(e => e.t === 'walk');
  const cap = (k: keyof ChainConfig['captions']) => (typeof C.captions[k] === 'function' ? (C.captions[k] as any)(events) : C.captions[k]) as string;
  const key = new Map<ChainEvent, string>();
  const add = (e: ChainEvent | undefined, k: keyof ChainConfig['captions']) => e && !key.has(e) && key.set(e, cap(k));
  add(events[0], 'seq');
  add(items.find(e => !e.cands.length), 'empty');
  add(items.find(e => e.cands.length && !nOk(e)), 'none');
  add(items.find(e => nOk(e) >= 1), 'compete');
  add(items.find(e => nOk(e) >= 3), 'many');
  add(items[items.length - 1], 'last');
  add(events.find(e => e.t === 'pick'), 'pick');
  add(walks[0], 'walk');
  add(events[events.length - 1], 'done');
  const sel = (e: ChainEvent) => key.get(e) ?? null;
  const num = (i: number) => i + C.base;
  const [l0, l1] = C.lines.item;
  const beats: Beats<ChainEvent, {}> = {
    lines: {seq: C.lines.seq, item: [l0, l1], pick: C.lines.pick, walk: C.lines.pick, done: C.lines.pick},
    say: {
      seq: () => '',
      item: e => {
        const ok = e.cands.filter(c => c.ok);
        const head = `${C.name(e.i)}: x starts at ${C.weight(e.i)}.`;
        if (!e.cands.length) return `${head} Nothing to compare with: x(${num(e.i)}) = ${e.value}.`;
        if (!ok.length) return `${C.name(e.i)}: none of the ${e.cands.length} candidates fits, x(${num(e.i)}) = ${e.value}.`;
        return `${C.name(e.i)}: candidates ${ok.map(c => c.sum).join(', ')}, the first largest stays: x(${num(e.i)}) = ${e.value}.`;
      },
      pick: e => `The largest x is x(${num(e.i)}) = ${e.value}: the answer, and the start of the chain.`,
      walk: e => (e.take && e.from[0] === C.xRow ? `Start at item ${num(e.to[1])} and follow the successors.` : `Successor: item ${num(e.to[1])}.`),
      done: () => C.doneSay(events),
    },
    key: {seq: sel, item: sel, pick: sel, walk: sel, done: sel},
    slow: {item: e => !e.fast, pick: () => true, walk: e => key.has(e), done: () => true},
  };
  const B = beatsOf(beats as any, F.code, F.cap, {}, {});
  for (const e of events) {
    B.step(e as any, e.t);
    yield* all(B.focus(e as any), B.say(e as any));
    switch (e.t) {
      case 'seq':
        yield* tb.seq(e.rows);
        break;
      case 'item':
        yield* tb.item(e, C.weight(e.i));
        break;
      case 'pick':
        yield* tb.pick(e.i);
        break;
      case 'walk':
        yield* tb.walk(e.from, e.to, e.take);
        break;
      case 'done':
        yield* tb.release();
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e as any, e.t) ? DUR.key : DUR.quick);
  }
}

const n1 = lis1Example.length;
export function* lis1Scene(view: View2D) {
  const A = lis1Example;
  yield* chainScene(view, {
    algorithm: lis1, input: A, xRow: 1, lift: 16, base: 0, weight: () => 1,
    table: {rows: 2, cols: n1, rowLabels: ['A', 'x(i)'], colLabels: A.map((_, i) => String(i))},
    intro: 'x(i) is the length of a longest increasing subsequence starting at A[i]; it looks at the later, larger entries.',
    lines: {seq: '^Input', item: ['$x(i)\\gets1$', '\\mathrm{next}(i)'], pick: '^return'},
    name: i => `A[${i}] = ${A[i]}`,
    captions: {
      seq: 'The sequence A in the top row; x(i) below is filled from the right, each entry from the larger entries after it.',
      empty: 'The last entry has nothing after it: x = 1, a subsequence of one item.',
      none: 'No later entry is larger, so nothing can follow it: x = 1.',
      compete: 'Each later, larger entry gives a candidate 1 + x(j) that flies in; the larger value lands and a candidate that does not beat it is struck out.',
      many: 'Several candidates: a larger one replaces the old value (struck out), and the arc to the best successor stays.',
      last: 'The first entry is done. The arcs that stayed link each entry to its best successor.',
      pick: 'The answer is the largest x(i): the chain starts there.',
      walk: 'Follow the arcs that stayed from the best start: each step moves to the successor and its value joins the answer.',
      done: ev => `The chain read back is an increasing subsequence of length ${Math.max(...ev.filter((e): e is Item => e.t === 'item').map(e => e.value))}.`,
    },
    doneSay: ev => `One longest increasing subsequence: ${(ev.filter(e => e.t === 'walk') as any[]).map(w => w.take).join('')}, length ${(ev.find(e => e.t === 'pick') as any).value}.`,
  });
}

export function* lis2Scene(view: View2D) {
  // animation-only input of two boxes, see fig-lis-2.algo.ts
  const b = orient(lis2Example), n = b.length;
  yield* chainScene(view, {
    algorithm: lis2, input: lis2Example, xRow: 2, lift: 22, base: 1, weight: i => b[i].h,
    table: {rows: 3, cols: n, rowLabels: ['ℓ×w', 'h', 'x(i)'], colLabels: b.map((_, i) => String(i + 1)), cellW: 120},
    intro: 'Boxes 6×5×3 and 4×3×2 in all rotations, by base area. x(i) is the tallest tower with box i on top.',
    lines: {seq: ['list the', 'sort them'], item: ['$x(i)\\gets h_i$', '\\max\\{x(i)'], pick: '^return'},
    name: i => `Box ${i + 1}, ${b[i].l}×${b[i].w} with height ${b[i].h}`,
    captions: {
      seq: 'The six oriented boxes by decreasing base area: base ℓ×w on top, height h below.',
      empty: 'The first box has no larger base before it: its tower is its own height.',
      none: 'No earlier base is larger in both directions, so nothing to sit on: x = h.',
      compete: 'A box sits on an earlier one whose base is larger in both directions: candidate h + x(j) flies in, and the larger lands.',
      many: 'Several boxes it can sit on: the tallest tower wins, the old value is struck out, and the arc to the box below stays.',
      last: 'The last box is done; the arcs that stayed link each box to the one it sits on.',
      pick: 'The tallest tower is the largest x(i); its top box starts the read-back.',
      walk: 'Follow the arcs down from the top box: each step moves to the box underneath, and its height joins the sum.',
      done: ev => `The tower read back is a tallest tower: height ${(ev.find(e => e.t === 'pick') as any).value}.`,
    },
    doneSay: ev => `The tallest tower is ${(ev.filter(e => e.t === 'walk') as any[]).map(w => w.take).join('')} = ${(ev.find(e => e.t === 'pick') as any).value} high.`,
  });
}
