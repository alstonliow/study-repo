// Interval dynamic programs (notes/cs/algorithm-design: longest palindromic subsequence, alternating coin game,
// optimal binary search tree): a table of intervals [i, j], each cell from the cells of shorter intervals. The table
// is TableView plus a CandTable's per-cell plan: what the used cells send as chips (not always their own value:
// a coin game cell uses S - x, a search tree cell the sum of two cells), which chip wins, what is added after.
// The scene body `intervalScene` is tableScene (dp.tsx) with that table and the table handed to the beats.
import {Line, Node, Rect, Txt, type View2D} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {useFrame, type FrameOptions} from '../frame';
import {TableView, type TableOptions} from '../families/table';
import type {Box} from '../layouts.ts';
import type {Cell, Key, Labels, TableEvent} from '../families/table-events.ts';
import {type TableCtx, playTable} from '../families/table-play';
import type {Beats} from '../beats';
import {fly, forget, ring, roll, strike} from '../fx';
import {DUR, EASE, arc} from '../motion';
import {resetMarks} from '../marks';
import {useTheme, type Theme, FS} from '../theme';
import {face} from '../widgets';

/** What a cell's computation shows (see CandTable). */
export interface Plan {
  /** The text each used cell sends (default: its value), one per cell of the event's `from`. */
  chips: string[];
  /** pick: the winning chip lands and the others are struck out (default); sum: the chips merge into `mid`. */
  mode?: 'pick' | 'sum';
  /** pick: index of the winner; none: the chips are equal and all of them land. */
  win?: number;
  /** sum: the text the merged chips show before `plus` is added. */
  mid?: string;
}

/** The members of TableView that are private there; CandTable draws with them (the library file stays as it is). */
export interface Inner {
  txt: Txt[][];
  under: Node;
  expr: Txt;
  trail: Line[];
  settled?: Cell;
  marker?: Rect;
  answer: string;
  cw: number;
  at(c: Cell): Vector2;
  connector(a: Cell, b: Cell, color: string, width: number, arrow: boolean): Line;
  clear(d?: number): ThreadGenerator;
  unlight(d?: number): ThreadGenerator;
  light(l: Labels, d: number): ThreadGenerator;
}

const ROW_H = 64;

export class CandTable extends TableView {
  private readonly plans = new Map<string, Plan>();
  /** The text the answer line rolls into when the traceback is released. */
  finish?: string;

  get p(): Inner {
    return this as unknown as Inner;
  }
  plan(at: Cell, plan: Plan) {
    this.plans.set(`${at[0]},${at[1]}`, plan);
  }

  *compute(at: Cell, v: Key, from: Cell[], expr?: string, prev: Cell[] = [], o: {fast?: boolean; labels?: Labels; plus?: number} = {}) {
    const plan = this.plans.get(`${at[0]},${at[1]}`);
    if (!plan) return yield* super.compute(at, v, from, expr, prev, o);
    const T = this.T, P = this.p, to = P.at(at), f = o.fast ? 0.4 : 1;
    const q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    yield* all(P.clear(q), this.setCell(P.settled ? [...prev, P.settled] : prev, 'idle', q), P.unlight(q));
    const arrows = from.map(c => P.connector(c, at, T.frontier, 4, true));
    P.trail = arrows;
    for (const l of arrows) P.under.add(l);
    yield* all(this.setCell(from, 'frontier', q), this.setCell(at, 'current', q), ...arrows.map(l => l.end(1, mv, easeInOutCubic)),
               expr ? P.expr.text(expr).opacity(0).opacity(1, q) : undefined, o.labels ? P.light(o.labels, q) : undefined);
    const font = face(String(v));
    const chips = from.map((c, k) => {
      const t = (<Txt text={plan.chips[k]} fontFamily={face(plan.chips[k])} fontSize={FS.min} fill={T.frontier} position={P.at(c)}
                      shadowColor={T.frontier} shadowBlur={12} />) as Txt;
      this.fx.add(t);
      return t;
    });
    const slot = (k: number) => to.add(new Vector2((k - (chips.length - 1) / 2) * Math.min(48, P.cw * 0.5), 0));
    if (chips.length) {
      yield* all(...chips.map((t, k) => arc(P.at(from[k]), slot(k), p => t.position(p), tr)));
      let keep = chips;
      if (plan.mode === 'sum') {
        yield* all(...chips.map(t => t.position(to, mv, EASE.move)));
        const [first, ...rest] = chips;
        yield* all(...rest.map(t => t.opacity(0, q)), roll(first, plan.mid ?? String(v), T.update, q));
        for (const t of rest) t.remove();
        keep = [first];
      } else if (plan.win !== undefined && chips.length > 1) {
        const lose = chips.filter((_, k) => k !== plan.win);
        const old: Node[] = [];
        yield* all(...lose.map(t => (function* () { old.push(yield* strike(this.fx, t, T.reject, 14, mv)); }).call(this)));
        for (const t of lose) t.remove();
        keep = chips.filter(t => !lose.includes(t));
        yield* all(...keep.map(t => all(t.position(to, mv, EASE.move), t.fontSize(FS.body, mv, EASE.move))), ...old.map(n => forget(n, mv)));
      } else {
        yield* all(...keep.map(t => all(t.position(to, mv, EASE.move), t.fontSize(FS.body, mv, EASE.move))));
      }
      if (o.plus) yield* roll(keep[0], String(v), T.update, q);
      else if (keep[0].text() !== String(v)) yield* roll(keep[0], String(v), T.update, q);
      for (const t of chips) t.remove();
    } else {
      yield* fly(this.fx, String(v), expr ? P.expr.position() : to.addY(-ROW_H), to, {font, size: FS.body, color: T.update}, tr);
    }
    P.txt[at[0]][at[1]].text(String(v)).fontFamily(font);
    P.settled = at;
    yield* all(ring(this.fx, to, P.cw / 2, T.update, mv), this.setCell(at, 'final', q));
  }

  /** The traceback's marker, on cell a (added to the effects layer). */
  makeMarker(a: Cell): Rect {
    const P = this.p;
    const m = (<Rect position={P.at(a)} width={P.cw - 4} height={ROW_H - 4} radius={10} stroke={this.T.current} lineWidth={7} />) as Rect;
    this.fx.add(m);
    return m;
  }

  /** The traceback's marker goes; an answer line with a `finish` rolls into it first. */
  *release() {
    if (this.finish) {
      const t = this.p.expr;
      yield* roll(t, this.finish, this.T.final, DUR.move);
      this.finish = undefined;
    }
    yield* super.release();
  }
}

export interface IntervalOptions<I> {
  algorithm: Algorithm<I, TableEvent, unknown>;
  input: I;
  table: TableOptions;
  intro: string;
  frame?: FrameOptions;
  /** Called with the events and the table before the run: set the plans of the cells here. */
  setup?: (events: TableEvent[], tb: CandTable) => void;
  make?: (T: Theme, box: Box, o: TableOptions) => CandTable;
  beats: (events: TableEvent[], T: Theme, tb: CandTable) => Beats<TableEvent, TableCtx>;
}

/** A table scene with a CandTable: the frame, the table, then the run of the algorithm through playTable. */
export function* intervalScene<I>(view: View2D, o: IntervalOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36, ...o.frame});
  const tb = o.make ? o.make(T, F.L.stage, o.table) : new CandTable(T, F.L.stage, o.table);
  o.setup?.(events, tb);
  F.put('stage', tb.root);
  yield* F.enter(tb.appear());
  yield* F.cap.say(o.intro);
  yield* playTable({table: tb, code: F.code, cap: F.cap}, events, o.beats(events, T, tb));
}
