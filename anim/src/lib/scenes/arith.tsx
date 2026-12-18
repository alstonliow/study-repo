// Arithmetic parenthesization of 2 x (-3) + 1 x (-4): two tables side by side, the least (min) and the largest (max)
// value of each sub-expression; above them the expression, with the sub-expression of the cell being computed marked;
// below them the candidates of the cell, one row per split. The chosen candidates fly into their cells (the least into
// min, the largest into max); afterwards the split that gives the largest value is read back, parentheses appearing.
import {Node, Rect, Txt, type View2D} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TableView} from '../families/table';
import type {Cell} from '../families/table-events.ts';
import type {TableCtx} from '../families/table-play';
import {type Box} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DUR, EASE, arc} from '../motion';
import {fly, ring, roll} from '../fx';
import {tint} from '../states.ts';
import {FONT, FS, useTheme, type Theme} from '../theme';
import algorithm, {example, type AEvent, type Cand, type Goal} from '../../../scenes/fig-arithmetic-parenthesization-1.algo.ts';

type CellEv = Extract<AEvent, {t: 'cell'}>;
type SplitEv = Extract<AEvent, {t: 'split'}>;

const m = (x: number) => (x < 0 ? `−${-x}` : String(x));
const wrap = (x: number) => (x < 0 ? `(−${-x})` : String(x));
const candText = (c: Cand, op: string) => `${wrap(c.l)} ${op} ${wrap(c.r)} = ${m(c.v)}`;

/** The expression as tokens (numbers and operations) with the marked sub-expression and parentheses added by the read-back. */
class ExprView {
  readonly root = (<Node />) as Node;
  private readonly toks: Txt[] = [];
  private readonly texts: string[] = [];
  private readonly xs: number[] = [];
  private readonly mark: Rect;
  private readonly slotW: number[] = [];
  private readonly open: number[];
  private readonly close: number[];

  constructor(private readonly T: Theme, private readonly box: Box, a: number[], private readonly ops: string[]) {
    const n = a.length;
    this.open = Array(n).fill(0);
    this.close = Array(n).fill(0);
    for (let i = 0; i < 2 * n - 1; i++) {
      this.texts.push(i % 2 ? ops[(i - 1) / 2] : wrap(a[i / 2]));
      this.slotW.push(i % 2 ? 84 : 176);
    }
    const total = this.slotW.reduce((s, w) => s + w, 0);
    let x = box.x + (box.w - total) / 2;
    const y = box.y + box.h / 2;
    this.mark = (<Rect position={[0, y]} width={10} height={box.h - 8} radius={10} stroke={T.current} lineWidth={4} fill={tint(T.current, 0.12)} opacity={0} />) as Rect;
    this.root.add(this.mark);
    this.slotW.forEach((w, i) => {
      this.xs.push(x + w / 2);
      const t = (<Txt text={this.texts[i]} position={[x + w / 2, y]} fontFamily={FONT.serif} fontSize={FS.big} fill={T.ink} />) as Txt;
      this.toks.push(t);
      this.root.add(t);
      x += w;
    });
  }
  private left(t: number) { return this.xs[t] - this.slotW[t] / 2; }
  private right(t: number) { return this.xs[t] + this.slotW[t] / 2; }
  /** The marked range: operands i .. j-1 (tokens 2i .. 2(j-1)). */
  *range(i: number, j: number, dur: number = DUR.move) {
    const a = this.left(2 * i), b = this.right(2 * (j - 1));
    yield* all(this.mark.position.x((a + b) / 2, dur, EASE.move), this.mark.width(b - a - 8, dur, EASE.move), this.mark.opacity(1, dur));
  }
  *op(k: number | undefined) {
    yield* all(...this.toks.map((t, i) => (i % 2 ? t.fill(k !== undefined && i === 2 * k - 1 ? this.T.current : this.T.ink, DUR.quick) : undefined)));
  }
  /** The read-back wraps operands i .. j-1 in parentheses. */
  *parens(i: number, j: number) {
    this.open[i]++;
    this.close[j - 1]++;
    const t0 = this.toks[2 * i], t1 = this.toks[2 * (j - 1)];
    yield* all(roll(t0, '('.repeat(this.open[i]) + this.plain(i) + (i === j - 1 ? ')'.repeat(this.close[i]) : ''), undefined, DUR.quick),
               i === j - 1 ? undefined : roll(t1, this.plain(j - 1) + ')'.repeat(this.close[j - 1]), undefined, DUR.quick));
  }
  private plain(i: number) { return this.texts[2 * i]; }
}

/** The candidates of a cell: a row per split, a text per candidate. */
class Cands {
  readonly root = (<Node />) as Node;
  private readonly head: Txt;
  private readonly rows: Txt[][] = [];
  private readonly labels: Txt[] = [];
  readonly pos: Vector2[][] = [];

  constructor(private readonly T: Theme, private readonly box: Box) {
    const y0 = box.y + 32;
    this.head = (<Txt position={[box.x + box.w / 2, y0]} fontFamily={FONT.serif} fontSize={FS.label} fill={T.ink} opacity={0} />) as Txt;
    this.root.add(this.head);
    for (let r = 0; r < 3; r++) {
      const y = y0 + 64 + r * 56;
      const lab = (<Txt position={[box.x + 70, y]} fontFamily={FONT.serif} fontSize={FS.label} fill={T.sub} opacity={0} />) as Txt;
      this.labels.push(lab);
      this.root.add(lab);
      this.rows.push([]);
      this.pos.push([]);
      for (let c = 0; c < 2; c++) {
        const p = new Vector2(box.x + 340 + c * 440, y);
        const t = (<Txt position={p} fontFamily={FONT.serif} fontSize={FS.min + 2} fill={T.ink} opacity={0} />) as Txt;
        this.rows[r].push(t);
        this.pos[r].push(p);
        this.root.add(t);
      }
    }
  }
  /** Show a cell: its title and its candidates by split. Returns where each candidate is: [row, column]. */
  *show(head: string, cands: Cand[], ops: string[], dur: number) {
    const ks = [...new Set(cands.map(c => c.k))];
    const where: [number, number][] = [];
    const col = new Map<number, number>();
    for (const c of cands) {
      const r = ks.indexOf(c.k), k = col.get(r) ?? 0;
      col.set(r, k + 1);
      where.push([r, k]);
    }
    this.head.text(head);
    for (let r = 0; r < 3; r++) {
      this.labels[r].text(r < ks.length ? `k=${ks[r]}` : '');
      for (let c = 0; c < 2; c++) this.rows[r][c].text('').fill(this.T.ink);
    }
    cands.forEach((c, i) => this.rows[where[i][0]][where[i][1]].text(candText(c, ops[c.k - 1])));
    yield* all(this.head.opacity(1, dur), ...this.labels.map((l, r) => l.opacity(r < ks.length ? 1 : 0, dur)),
               ...this.rows.flat().map(t => t.opacity(t.text() ? 1 : 0, dur)));
    return where;
  }
  /** Mark the winners: the least and the largest keep their colour and gain a tag, the rest fades. */
  *pick(cands: Cand[], where: [number, number][], winners: {i: number; tag: string; color: string}[], dur: number) {
    const g: ThreadGenerator[] = [];
    cands.forEach((c, i) => {
      const t = this.rows[where[i][0]][where[i][1]], w = winners.filter(x => x.i === i);
      if (w.length) g.push(roll(t, `${candText(c, '')}`.length ? t.text() + '  ' + w.map(x => x.tag).join('/') : t.text(), w[0].color, dur));
      else g.push(t.fill(this.T.sub, dur));
    });
    yield* all(...g);
  }
  *hide(dur: number = DUR.quick) {
    yield* all(this.head.opacity(0, dur), ...this.labels.map(l => l.opacity(0, dur)), ...this.rows.flat().map(t => t.opacity(0, dur)));
  }
}

export function* arithScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {a, ops} = example;
  const n = a.length;
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36});
  const S = F.L.stage;
  const eBox: Box = {...S, h: 72};
  const tH = 408;
  const tBox = (k: number): Box => ({x: S.x + k * 548, y: S.y + 80, w: 532, h: tH});
  const cBox: Box = {...S, y: S.y + 80 + tH + 8, h: S.h - 80 - tH - 8};
  const labels = a.map(m);
  const tbl = (box: Box) => new TableView(T, box, {rows: n, cols: n, rowLabels: labels, colLabels: labels, cellW: 80, expr: false});
  const tmin = tbl(tBox(0)), tmax = tbl(tBox(1));
  const tables: Record<Goal, TableView> = {min: tmin, max: tmax};
  const expr = new ExprView(T, eBox, a, ops);
  const cands = new Cands(T, cBox);
  const ov = (<Node />) as Node;
  F.put('stage', expr.root, tmin.root, tmax.root, cands.root, ov);
  const corner = (tb: TableView, text: string) => {
    const c = tb.cellAt([0, 0]);
    const t = (<Txt text={text} position={[c.x - 80 * tb.k, c.y - 64 * tb.k]} fontFamily={FONT.serif} fontSize={FS.label} fill={T.ink} opacity={0} />) as Txt;
    ov.add(t);
    return t;
  };
  const cm = corner(tmin, 'min'), cx = corner(tmax, 'max');

  const cells = events.filter((e): e is CellEv => e.t === 'cell');
  const splits = events.filter((e): e is SplitEv => e.t === 'split');
  const last = cells[cells.length - 1];
  const sub = (i: number, j: number) => Array.from({length: j - i}, (_, k) => [wrap(a[i + k]), ...(k < j - i - 1 ? [ops[i + k]] : [])]).flat().join(' ');
  const opText = (k: number) => ops[k - 1];
  const key = new Map<AEvent, string>([
    [events[0], 'The diagonal: a single number is its own least and largest value.'],
    [cells[0], 'One operation: only one split, so the least and the largest value are the same.'],
    [cells.find(e => e.j - e.i === 3)!, 'Two splits: every candidate takes the least or the largest value of each side; the least and the largest of them are kept.'],
    [last, `The largest value ${last.max} is (−5) × (−4): the least value −5 of the left part, times −4.`],
    [splits[0], `Read back from the largest: split k=${splits[0].cand.k}, with the left part at its least value, ${m(splits[0].cand.l)}.`],
    [splits[1], `That least value ${m(splits[1].cand.v)} came from split k=${splits[1].cand.k}: ${m(splits[1].cand.l)} ${opText(splits[1].cand.k)} ${m(splits[1].cand.r)}.`],
    [events[events.length - 1], `The parenthesization ((2 × (−3)) + 1) × (−4) has the largest value ${last.max}.`],
  ]);
  const sel = (e: AEvent) => key.get(e) ?? null;
  const beats: Beats<AEvent, TableCtx> = {
    lines: {
      base: 'x(i,i+1,\\min)\\gets a_i',
      cell: ['C\\gets\\{', 'x(i,j,\\min)\\gets\\min C'],
      split: '^return',
      done: '^return',
    } as never,
    say: {
      base: () => 'A single number is its own minimum and maximum.',
      cell: (e0: any) => {
        const e = e0 as CellEv, c = e.cands;
        if (e.fast) return `x(${e.i},${e.j}) = ${sub(e.i, e.j)}: ${m(e.min)}${e.min === e.max ? '' : ` and ${m(e.max)}`}.`;
        if (c.length === 1) return `${sub(e.i, e.j)} has one split: ${candText(c[0], opText(c[0].k))}, so min and max are both ${m(e.min)}.`;
        return `${c.length} candidates over ${new Set(c.map(x => x.k)).size} splits: least ${m(e.min)} (k=${c[e.minC].k}), largest ${m(e.max)} (k=${c[e.maxC].k}).`;
      },
      split: (e0: any) => {
        const e = e0 as SplitEv, g = e.goal === 'max' ? 'largest' : 'least';
        return `x(${e.i},${e.j},${e.goal}) = ${m(e.cand.v)}: split at k=${e.cand.k}, ${candText(e.cand, opText(e.cand.k))}, the ${g} value.`;
      },
      done: () => `Largest value ${last.max}: ((2 × (−3)) + 1) × (−4).`,
    } as never,
    key: {base: sel, cell: sel, split: sel, done: sel} as never,
    slow: {base: (e: AEvent) => key.has(e), cell: (e: AEvent) => key.has(e) || !(e as CellEv).fast, split: (e: AEvent) => key.has(e), done: (e: AEvent) => key.has(e)} as never,
  };

  yield* F.enter(tmin.appear(), tmax.appear(), all(cm.opacity(1, DUR.travel), cx.opacity(1, DUR.travel), expr.range(0, n)));
  yield* F.cap.say('Every sub-expression gets its least and its largest value: a negative factor can turn the least into the largest.');
  const ctx: TableCtx = {vars: {}};
  const bt = beatsOf(beats as never, F.code, F.cap, ctx, {});
  let lit: [Goal, Cell][] = [];
  const clearLit = () => all(...lit.map(([g, c]) => tables[g].setCell(c, 'idle')));
  let marked = false;
  let fin: Goal[] = [];
  let finAt: Cell | undefined;
  const clearFin = () => all(...fin.map(g => tables[g].setCell(finAt!, 'idle', DUR.quick)));
  for (const e of events) {
    const title = ({base: 'Base cases', cell: 'Cell', split: 'Read back', done: 'Done'} as Record<string, string>)[e.t];
    bt.step(e as never, title);
    yield* all(bt.focus(e as never), bt.say(e as never));
    if (e.t === 'base') {
      yield* all(...e.values.flatMap((v, i) => [tmin.set([i, i], v === undefined ? '' : m(v) as never, T.ink), tmax.set([i, i], m(v) as never, T.ink)]));
    } else if (e.t === 'cell') {
      const f = e.fast ? 0.4 : 1;
      yield* all(clearLit(), clearFin(), expr.op(undefined), expr.range(e.i, e.j, DUR.move * f), cands.hide(DUR.quick * f));
      lit = [];
      fin = [];
      const where: [number, number][] = yield* cands.show(`x(${e.i},${e.j}):  ${sub(e.i, e.j)}`, e.cands, ops, DUR.quick * f);
      const mc = e.cands[e.minC], xc = e.cands[e.maxC];
      yield* all(expr.op(mc.k), cands.pick(e.cands, where, [{i: e.minC, tag: 'min', color: T.frontier}, {i: e.maxC, tag: 'max', color: T.final}].filter((w, k, arr) => arr.findIndex(z => z.i === w.i) === k || true), DUR.move * f));
      // the operand cells of the winners light up, in the table each operand was taken from
      const ops4 = ([[mc, 'min'], [xc, 'max']] as [Cand, Goal][]).flatMap(([c]) => [[c.lo, [e.i, c.k - 1]], [c.ro, [c.k, e.j - 1]]] as [Goal, Cell][]);
      lit = ops4;
      yield* all(...ops4.map(([g, c]) => tables[g].setCell(c, 'frontier', DUR.quick * f)));
      // the two values fly from their candidates into their cells
      const fl = ([[mc, 'min', e.minC, e.min], [xc, 'max', e.maxC, e.max]] as [Cand, Goal, number, number][]).map(([c, g, idx, v]) => {
        const from = cands.pos[where[idx][0]][where[idx][1]];
        const to = tables[g].cellAt(e.at);
        return fly(ov, m(v), from, to, {font: FONT.serif, size: FS.body, color: g === 'min' ? T.frontier : T.final}, DUR.travel * f);
      });
      yield* all(...fl, ...(['min', 'max'] as Goal[]).map(g => tables[g].setCell(e.at, 'current', DUR.quick * f)));
      yield* all(tmin.set(e.at, m(e.min) as never), tmax.set(e.at, m(e.max) as never));
      yield* all(ring(ov, tmin.cellAt(e.at), 44 * tmin.k, T.update, DUR.move * f), ring(ov, tmax.cellAt(e.at), 44 * tmax.k, T.update, DUR.move * f),
                 tmin.setCell(e.at, 'final', DUR.quick * f), tmax.setCell(e.at, 'final', DUR.quick * f));
      fin = ['min', 'max'];
      finAt = e.at;
    } else if (e.t === 'split') {
      if (!marked) {
        yield* all(clearLit(), clearFin(), cands.hide());
        lit = [];
        fin = [];
      }
      marked = true;
      yield* all(tables[e.goal].setCell([e.i, e.j - 1], 'path'), expr.range(e.i, e.j), expr.op(e.cand.k),
                 e.depth ? expr.parens(e.i, e.j) : undefined);
    } else if (e.t === 'done') {
      yield* all(expr.op(undefined), expr.range(0, n), waitFor(DUR.end));
    }
    yield* waitFor(bt.key(e as never, title) ? DUR.key : DUR.quick);
  }
}
