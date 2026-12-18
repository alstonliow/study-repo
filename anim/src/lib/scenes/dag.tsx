// Table scenes whose cells are fed by candidates (round 4): a Flow draws the arrows, the chips that fly between cells, the
// pick of the best candidate and the marker of a read-back over a TableView; the piano-fingering scene (a cell guesses the
// next finger) and the Held-Karp scene (a cell pushes to the cells that add a city) are built on it, each next to the table
// of difficulties or distances it reads. The weighted-interval and memo scenes reuse the Flow too.
import {Line, Node, Rect, Txt, type View2D} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {forget, fly, ring, roll, strike} from '../fx';
import {useFrame} from '../frame';
import {TableView} from '../families/table';
import type {Cell, Key} from '../families/table-events.ts';
import {type Box, SPACE, UNIT} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DUR, EASE, arc} from '../motion.ts';
import {tint} from '../states.ts';
import {FONT, FS, useTheme, type Theme} from '../theme';
import {face} from '../widgets';
import pianoAlgorithm, {example as pianoExample, type PianoEvent} from '../../../scenes/fig-piano-fingering-1.algo.ts';
import hkAlgorithm, {example as hkExample, maskOf, type HKEvent} from '../../../scenes/fig-bitmask-dp-2.algo.ts';

/** Height of a table row at tier 1 (TableView's). */
export const ROW = UNIT.row + SPACE.xs;

/** Motion durations at a pace factor (routine cells run at 0.4, as the table family does). */
export const times = (fast?: boolean) => {
  const f = fast ? 0.4 : 1;
  return {q: DUR.quick * f, mv: DUR.move * f, tr: DUR.travel * f};
};

/**
 * Motion over a TableView in canvas coordinates: arrows from cell edge to cell edge, chips that fly from cells to a
 * point and compete there (the losers struck through), a marker that walks over cells while the answer line grows.
 * The line under the table (the one the table family calls its expression) is the Flow's.
 */
export class Flow {
  readonly layer = (<Node />) as Node;
  readonly k: number;
  readonly line: Txt;
  private arrows: Line[] = [];
  private lit: Cell[] = [];
  private marker?: Rect;
  private parts: string[] = [];

  constructor(readonly T: Theme, readonly tb: TableView, readonly cw: number, readonly rows: number, readonly cols: number,
              private readonly o: {prefix?: string; join?: string; prepend?: boolean} = {}) {
    this.k = tb.k;
    this.line = (<Txt text="" position={this.lineAt()} fontFamily={FONT.serif} fontSize={FS.body * this.k} fill={T.frontier} opacity={0} />) as Txt;
    this.layer.add(this.line);
  }

  /** Canvas centre of the line under the table. */
  lineAt() {
    const a = this.tb.cellAt([0, 0]), b = this.tb.cellAt([this.rows - 1, this.cols - 1]);
    return new Vector2((a.x + b.x) / 2, b.y + (ROW + SPACE.s) * this.k);
  }

  /** The line under the table says `text` (it fades in). */
  *say(text: string, color: string = this.T.frontier, dur: number = DUR.quick) {
    this.line.text(text).fill(color);
    yield* this.line.opacity(1, dur);
  }

  /** Edge-to-edge segment between two cells, a little inside the grid lines. */
  private edge(a: Cell, b: Cell): [Vector2, Vector2] {
    const p = this.tb.cellAt(a), q = this.tb.cellAt(b), d = q.sub(p), u = d.normalized, k = this.k;
    const s = Math.min(Math.abs(u.x) > 1e-6 ? (this.cw * k / 2 - 6 * k) / Math.abs(u.x) : Infinity,
                       Math.abs(u.y) > 1e-6 ? (ROW * k / 2 - 6 * k) / Math.abs(u.y) : Infinity);
    return [p.add(u.scale(s)), q.sub(u.scale(s))];
  }

  /** An arrow from cell a to cell b; it stays until `tidy`. */
  *arrow(a: Cell, b: Cell, color: string = this.T.frontier, width = 4, dur: number = DUR.move) {
    const [p, q] = this.edge(a, b);
    const l = (<Line points={[p, q]} stroke={color} lineWidth={width * this.k} endArrow arrowSize={12 * this.k} lineCap="round" end={0} />) as Line;
    this.layer.add(l);
    this.arrows.push(l);
    yield* l.end(1, dur, easeInOutCubic);
  }

  /** The cells this Flow has lit (`mark`), back to idle at the next `tidy`. */
  *mark(cells: Cell[], s: 'frontier' | 'current' | 'update' | 'final' | 'path', dur: number = DUR.quick) {
    this.lit.push(...cells);
    yield* this.tb.setCell(cells, s, dur);
  }

  /** Arrows go, lit cells return to idle, the line is cleared. */
  *tidy(dur: number = DUR.quick, keepLine = false): ThreadGenerator {
    const old = this.arrows, cells = this.lit;
    this.arrows = [];
    this.lit = [];
    yield* all(...old.map(l => l.opacity(0, dur)), cells.length ? this.tb.setCell(cells, 'idle', dur) : undefined,
               keepLine ? undefined : this.line.opacity(0, dur));
    for (const l of old) l.remove();
  }

  private chip(text: string, at: Vector2) {
    const t = (<Txt text={text} fontFamily={face(text)} fontSize={FS.min * this.k} fill={this.T.frontier} position={at}
                    shadowColor={this.T.frontier} shadowBlur={12} />) as Txt;
    this.layer.add(t);
    return t;
  }

  /**
   * Chips with `texts` fly from the cells (or points) `from` to slots around `dest`; the competitors other than `win`
   * are struck through and fade; the winner moves to `dest` and takes the size of a table value. The winner is
   * returned, still in the layer: `land` it in a cell, or keep it as an answer.
   */
  *pick(from: (Cell | Vector2)[], texts: string[], win: number, dest: Vector2, fast?: boolean): Generator<any, Txt, any> {
    const {mv, tr} = times(fast), k = this.k;
    const start = from.map(c => (Array.isArray(c) ? this.tb.cellAt(c as Cell) : (c as Vector2)));
    const chips = texts.map((s, j) => this.chip(s, start[j]));
    const gap = Math.min(this.cw * k * 0.5, 72 * k);
    const slot = (j: number) => dest.add(new Vector2((j - (chips.length - 1) / 2) * gap, 0));
    yield* all(...chips.map((t, j) => arc(start[j], slot(j), p => t.position(p), tr)));
    const lose = chips.filter((_, j) => j !== win), old: Node[] = [];
    if (lose.length) yield* all(...lose.map(t => (function* () { old.push(yield* strike(this.layer, t, this.T.reject, 14 * k, mv)); }).call(this)));
    for (const t of lose) t.remove();
    const w = chips[win];
    yield* all(w.position(dest, mv, EASE.move), w.fontSize(FS.body * k, mv, EASE.move), ...old.map(n => forget(n, mv)));
    return w;
  }

  /** Chips with `texts` fly from points to slots around `dest` and merge into one chip showing `total`, returned. */
  *sum(from: Vector2[], texts: string[], total: string, dest: Vector2, fast?: boolean): Generator<any, Txt, any> {
    const {mv, tr} = times(fast), k = this.k;
    const chips = texts.map((s, j) => this.chip(s, from[j]));
    const gap = Math.min(this.cw * k * 0.5, 72 * k);
    yield* all(...chips.map((t, j) => arc(from[j], dest.add(new Vector2((j - (chips.length - 1) / 2) * gap, 0)), p => t.position(p), tr)));
    const w = this.chip(total, dest);
    w.opacity(0).fontSize(FS.body * k);
    yield* all(...chips.map(t => t.opacity(0, mv)), w.opacity(1, mv));
    for (const t of chips) t.remove();
    return w;
  }

  /** The winning chip lands in a cell: the cell shows the value, the chip is gone, a ring marks the change. */
  *land(w: Txt, cell: Cell, value: Key, fast?: boolean) {
    const {q, mv} = times(fast);
    const at = this.tb.cellAt(cell);
    yield* all(this.tb.set(cell, value, this.T.ink), w.opacity(0, mv), ring(this.layer, at, this.cw * this.k / 2, this.T.update, mv),
               this.tb.setCell(cell, 'final', q));
    w.remove();
    this.lit.push(cell);
  }

  /** The marker appears on `at` and takes the first piece of the answer. */
  *start(at: Cell, take?: string) {
    const T = this.T, k = this.k;
    this.parts = [];
    yield* this.tidy(DUR.quick);
    this.marker = (<Rect position={this.tb.cellAt(at)} width={(this.cw - 4) * k} height={(ROW - 4) * k} radius={10 * k} stroke={T.current}
                         lineWidth={7 * k} opacity={0} />) as Rect;
    this.layer.add(this.marker);
    this.line.text(this.o.prefix ?? '').fill(T.final).opacity(0);
    yield* all(this.marker.opacity(1, DUR.quick), this.tb.setCell(at, 'path'), this.line.opacity(1, DUR.quick));
    if (take) yield* this.take(at, take);
  }

  /** One step of the read-back: the marker moves from cell a to cell b with an arrow; the piece `take` joins the answer. */
  *step(a: Cell, b: Cell, take?: string) {
    const m = this.marker!;
    let [p, q] = this.edge(a, b);
    // a long jump along a row runs on the grid line above the row, not through the digits of the cells between
    if (a[0] === b[0] && Math.abs(b[1] - a[1]) > 1) {
      const dy = -ROW * this.k * 0.5, dx = 8 * this.k;
      p = this.tb.cellAt(a).add(new Vector2(dx, dy));
      q = this.tb.cellAt(b).add(new Vector2(-dx, dy));
    }
    const l = (<Line points={[p, q]} stroke={this.T.current} lineWidth={5 * this.k} endArrow arrowSize={12 * this.k} lineCap="round" end={0} />) as Line;
    this.layer.add(l);
    yield* all(l.end(1, DUR.move, easeInOutCubic), arc(this.tb.cellAt(a), this.tb.cellAt(b), v => m.position(v), DUR.move, 0), this.tb.setCell(b, 'path'));
    if (take) yield* this.take(b, take);
  }

  /** A piece of the answer flies from a cell to the answer line. */
  private *take(from: Cell, piece: string) {
    yield* fly(this.layer, piece, this.tb.cellAt(from), this.line.position(), {font: face(piece), size: FS.body * this.k, color: this.T.final}, DUR.travel);
    this.parts = this.o.prepend ? [piece, ...this.parts] : [...this.parts, piece];
    this.line.text(`${this.o.prefix ?? ''}${this.parts.join(this.o.join ?? ' ')}`);
  }

  /** Append the closing piece of the answer without a flight (the tour's return to city 0). */
  closeWith(piece: string) {
    this.line.text(`${this.o.prefix ?? ''}${this.parts.join(this.o.join ?? ' ')}${this.o.join ?? ' '}${piece}`);
  }

  /** The marker goes. */
  *release() {
    const m = this.marker;
    this.marker = undefined;
    if (m) yield* m.opacity(0, DUR.move);
    m?.remove();
  }
}

const sub = (n: number) => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[Number(c)]).join('');

/** The title of a side table, above its header row. */
function heading(T: Theme, tb: TableView, text: string, cols: number) {
  const a = tb.cellAt([0, 0]), b = tb.cellAt([0, cols - 1]);
  return (<Txt text={text} position={[(a.x + b.x) / 2, a.y - (ROW + 64) * tb.k]} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} opacity={0} />) as Txt;
}

/* ------------------------------------------------------------------ */
/* Piano fingering                                                     */
/* ------------------------------------------------------------------ */

/** The piano-fingering scene: x(i,f) on the left, the difficulties d between the current pair of notes on the right. */
export function* pianoScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(pianoAlgorithm.run(pianoExample));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6});
  const S = F.L.stage;
  const d = pianoExample.d, n = d.length + 1, Fn = d[0].length;
  const names = Array.from({length: Fn}, (_, f) => `f=${f + 1}`);
  const tb = new TableView(T, {...S, w: 688}, {rows: Fn, cols: n, rowLabels: names, colLabels: Array.from({length: n}, (_, i) => `t${sub(i)}`), cellW: 88});
  const dt = new TableView(T, {...S, x: S.x + 704, w: S.w - 704}, {rows: Fn, cols: Fn, rowLabels: names, colLabels: names.map(s => `f′${s.slice(1)}`), cellW: 80, expr: false});
  const flow = new Flow(T, tb, 88, Fn, n, {prefix: 'fingers  ', join: ' '});
  const title = heading(T, dt, '', Fn);
  F.put('stage', tb.root, dt.root, title);
  F.stage.add(flow.layer);
  yield* F.enter(tb.appear(), dt.appear(), title.opacity(1, DUR.travel));
  yield* F.cap.say('x(i,f) is the least difficulty of tᵢ … t₃ when tᵢ is played with finger f; each cell guesses the finger of the next note.');

  // the beats: pseudocode lines, narration, key frames
  const cells = events.filter((e): e is Extract<PianoEvent, {t: 'cell'}> => e.t === 'cell');
  const firstCell = cells[0], lastOfColumn = cells.filter(c => c.at[1] === n - 2).pop()!, lastCell = cells[cells.length - 1];
  const walks = events.filter((e): e is Extract<PianoEvent, {t: 'walk'}> => e.t === 'walk');
  const answer = events.find((e): e is Extract<PianoEvent, {t: 'answer'}> => e.t === 'answer')!;
  const fingers = [events.find(e => e.t === 'start') as Extract<PianoEvent, {t: 'start'}>, ...walks].map(e => e.take).join(', ');
  const key = new Map<PianoEvent, string>([
    [events[0], 'The base: the last note has no next note, so x(3,f) = 0 for every finger.'],
    [firstCell, 'Each cell guesses the finger of the next note: three totals d + x compete, and the least lands.'],
    [lastOfColumn, `The column of t${sub(n - 2)} is done: each cell took the cheapest guess below it.`],
    [lastCell, 'All of x is filled; the first column holds the least difficulty for each starting finger.'],
    [answer, `The least difficulty is ${answer.value}, from finger ${answer.cands[answer.win].from[0] + 1} on the first note.`],
    [walks[0], 'Read back forward: each cell remembers which guess won, and the marker follows it to the next note.'],
    [events[events.length - 1], `The fingering is ${fingers}, with total difficulty ${answer.value}.`],
  ]);
  const sel = (e: PianoEvent) => key.get(e) ?? null;
  const slow = (e: PianoEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
  const beats: Beats<PianoEvent, {}> = {
    lines: {
      base: 'x(n-1,f)\\gets0',
      cell: 'x(i,f)\\gets\\min',
      answer: '^return',
      start: '^return',
      walk: '^return',
    },
    say: {
      base: () => 'x(3,f) = 0: after the last note nothing more is played.',
      cell: e => {
        const [f, i] = e.at, sum = e.cands.map(c => `${c.d}+${c.x}`).join(', ');
        return e.fast ? `x(${i},${f + 1}) = min(${sum}) = ${e.value}.`
          : `x(${i},${f + 1}): the next note t${sub(i + 1)} may take finger 1, 2 or 3, costing ${sum}; the least, ${e.value}, wins.`;
      },
      answer: e => `Any finger may start: min(${e.cands.map(c => c.total).join(', ')}) = ${e.value}.`,
      start: e => `Start with finger ${e.take}, the one that gave the least value.`,
      walk: e => `x(${e.from[1]},${e.from[0] + 1}) won with finger ${e.take} for t${sub(e.to[1])}, at difficulty ${e.d}.`,
      done: () => `The fingering ${fingers} costs ${answer.value}.`,
    },
    key: {base: sel, cell: sel, answer: sel, walk: sel, done: sel},
    slow: {base: slow, cell: slow, answer: slow, walk: slow, done: slow},
  };
  const B = beatsOf(beats, F.code, F.cap, {});
  let current = -1; // the pair of notes whose difficulties the right table shows
  const D = (i: number) => d[i].map(r => r.map(String));
  for (const e of events) {
    const kind = ({base: 'Base case', cell: 'Cell', answer: 'Answer', start: 'Read back', walk: 'Read back', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'base':
        yield* all(...e.cells.map(c => tb.set(c, e.value, T.ink)));
        break;
      case 'cell': {
        const {q, mv} = times(e.fast), [f, i] = e.at;
        const swap = i !== current;
        if (swap) {
          current = i;
          title.text(`d between t${sub(i)} and t${sub(i + 1)}`);
          yield* all(flow.tidy(q), dt.setCell(Array.from({length: Fn * Fn}, (_, j): Cell => [Math.floor(j / Fn), j % Fn]), 'idle', q),
                     ...D(i).flatMap((r, a) => r.map((v, b) => dt.set([a, b], v, T.ink))));
        } else yield* all(flow.tidy(q), dt.setCell(Array.from({length: Fn * Fn}, (_, j): Cell => [Math.floor(j / Fn), j % Fn]), 'idle', q));
        const srcs = e.cands.map(c => c.from);
        yield* all(flow.mark(srcs, 'frontier', q), flow.mark([e.at], 'current', q), dt.setCell(Array.from({length: Fn}, (_, g): Cell => [f, g]), 'frontier', q),
                   ...srcs.map(s => flow.arrow(s, e.at, T.frontier, 4, mv)),
                   flow.say(`min(${e.cands.map(c => `${c.d}+${c.x}`).join(', ')}) = ${e.value}`, T.frontier, q));
        const w: Txt = yield* flow.pick(srcs, e.cands.map(c => String(c.total)), e.win, tb.cellAt(e.at), e.fast);
        yield* flow.land(w, e.at, e.value, e.fast);
        break;
      }
      case 'answer': {
        yield* all(flow.tidy(DUR.quick), dt.setCell(Array.from({length: Fn * Fn}, (_, j): Cell => [Math.floor(j / Fn), j % Fn]), 'idle'));
        const srcs = e.cands.map(c => c.from);
        yield* all(flow.mark(srcs, 'frontier'), flow.say(`min(${e.cands.map(c => c.total).join(', ')}) = ${e.value}`));
        const w: Txt = yield* flow.pick(srcs, e.cands.map(c => String(c.total)), e.win, flow.lineAt().addY(-ROW * tb.k));
        yield* all(w.opacity(0, DUR.move), flow.say(`least difficulty ${e.value}`, T.final));
        w.remove();
        break;
      }
      case 'start':
        yield* flow.start(e.at, e.take);
        break;
      case 'walk':
        yield* flow.step(e.from, e.to, e.take);
        break;
      case 'done':
        yield* flow.release();
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, kind) ? DUR.key : DUR.quick);
  }
}

/* ------------------------------------------------------------------ */
/* Held-Karp, forward form                                             */
/* ------------------------------------------------------------------ */

/** The Held-Karp scene: x(S,v) over the subsets containing city 0, and the distance table d(v,u) beside it. */
export function* heldKarpScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(hkAlgorithm.run(hkExample));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6});
  const S = F.L.stage;
  const d = hkExample.d, n = d.length, rows = 1 << (n - 1);
  const setName = (mask: number) => `{${Array.from({length: n}, (_, v) => v).filter(v => (mask >> v) & 1).join(',')}}`;
  const cities = Array.from({length: n}, (_, v) => String(v));
  const tb = new TableView(T, {...S, w: 744}, {rows, cols: n, rowLabels: Array.from({length: rows}, (_, r) => setName(maskOf(r))), colLabels: cities, cellW: 132});
  const dt = new TableView(T, {...S, x: S.x + 760, w: S.w - 760}, {rows: n, cols: n, rowLabels: cities.map(c => `v=${c}`), colLabels: cities.map(c => `u=${c}`), cellW: 64, expr: false});
  const flow = new Flow(T, tb, 132, rows, n, {prefix: 'tour  ', join: ' → ', prepend: true});
  const title = heading(T, dt, 'd(v,u)', n);
  F.put('stage', tb.root, dt.root, title);
  F.stage.add(flow.layer);
  yield* F.enter(tb.appear(), dt.appear(), title.opacity(1, DUR.travel));
  yield* dt.fill(d.map(r => r.map(String)));
  yield* F.cap.say('x(S,v): the shortest path from 0 through exactly the cities of S, ending at v. Each reached cell pushes forward to the sets that add one city.');

  const pushes = events.filter((e): e is Extract<HKEvent, {t: 'push'}> => e.t === 'push');
  const firstPush = pushes[0], firstReplace = pushes.find(p => p.prev !== null && p.win)!, firstLose = pushes.find(p => p.prev !== null && !p.win)!;
  const lastOfPairs = pushes.filter(p => p.from[0] > 0 && p.from[0] <= 3 && maskOf(p.from[0]).toString(2).split('1').length === 3).pop()!;
  const answer = events.find((e): e is Extract<HKEvent, {t: 'answer'}> => e.t === 'answer')!;
  const walks = events.filter((e): e is Extract<HKEvent, {t: 'walk'}> => e.t === 'walk');
  const route = [(events.find(e => e.t === 'start') as Extract<HKEvent, {t: 'start'}>).take, ...walks.map(w => w.take)].reverse().join(' → ');
  const key = new Map<HKEvent, string>([
    [events[0], 'Only x({0},0) = 0 is known; every other (set, last city) starts at ∞.'],
    [firstPush, 'The reached cell pushes forward: each unvisited city u offers x(S,v) + d(v,u) to the cell for S plus u.'],
    [firstReplace, 'A cell reached twice keeps the smaller offer: the larger value is struck through.'],
    [firstLose, 'An offer that is not smaller is struck itself, and the cell keeps its value.'],
    [lastOfPairs, 'Every cell of the sets with three cities is reached; their pushes complete the full set.'],
    [answer, `Close the tour: min over v of x(full,v) + d(v,0) = ${answer.value}.`],
    [walks[0], 'Read the tour back: each cell remembers the city that gave its value; the marker follows it to the smaller set.'],
    [events[events.length - 1], `The tour is ${route}, of length ${answer.value}.`],
  ]);
  const sel = (e: HKEvent) => key.get(e) ?? null;
  const slow = (e: HKEvent) => key.has(e) || (e.t === 'push' && !e.fast);
  const beats: Beats<HKEvent, {}> = {
    lines: {
      init: '$x(S,v)\\gets\\infty$',
      push: 'x(S\\cup\\{u\\},u)\\gets',
      answer: '^return',
      start: '^return',
      walk: '^return',
    },
    say: {
      init: () => 'Every x(S,v) is ∞ except x({0},0) = 0: the path that has only visited city 0.',
      push: e => {
        const v = e.from[1], u = e.to[1], S = setName(maskOf(e.from[0])), T2 = setName(maskOf(e.to[0]));
        const offer = `${e.x}+${e.total - e.x}`;
        if (e.fast) return e.prev === null ? `x(${T2},${u}) = ${e.x} + d(${v},${u}) = ${e.total}.` : `x(${T2},${u}) = min(${e.prev}, ${offer}) = ${e.win ? e.total : e.prev}.`;
        if (e.prev === null) return `x(${S},${v}) = ${e.x}; city ${u} is not in ${S}: x(${T2},${u}) gets ${e.x} + d(${v},${u}) = ${e.total}.`;
        return e.win ? `x(${T2},${u}) already holds ${e.prev}, but ${offer} = ${e.total} is smaller: it replaces it.`
          : `x(${T2},${u}) already holds ${e.prev}; ${offer} = ${e.total} is not smaller, so it is dropped.`;
      },
      answer: e => `Add the way home: ${e.cands.map(c => `${c.x}+${c.d}`).join(', ')}; the least is ${e.value}.`,
      start: e => `The best last city is ${e.take}: start the read-back at x(full,${e.take}).`,
      walk: e => `x(${setName(maskOf(e.from[0]))},${e.from[1]}) was reached from city ${e.take}, so the tour enters ${e.from[1]} from ${e.take}.`,
      done: () => `The tour ${route} has length ${answer.value}.`,
    },
    key: {init: sel, push: sel, answer: sel, walk: sel, done: sel},
    slow: {init: slow, push: slow, answer: slow, walk: slow, done: slow},
  };
  const B = beatsOf(beats, F.code, F.cap, {});
  const dAll = Array.from({length: n * n}, (_, j): Cell => [Math.floor(j / n), j % n]);
  const valid = (r: number, v: number) => (maskOf(r) >> v) & 1;
  const blank = Array.from({length: rows * n}, (_, j): Cell => [Math.floor(j / n), j % n]).filter(([r, v]) => !valid(r, v));
  for (const e of events) {
    const kind = ({init: 'Start', push: 'Push', answer: 'Answer', start: 'Read back', walk: 'Read back', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'init':
        yield* all(tb.setCell(e.inf, 'dim'), tb.setCell(blank, 'dim'), ...e.inf.map(c => tb.set(c, '∞', T.sub)));
        yield* tb.set(e.zero, 0, T.ink);
        yield* tb.setCell(e.zero, 'idle');
        break;
      case 'push': {
        const {q, mv} = times(e.fast), [v, u] = [e.from[1], e.to[1]];
        const offer = `${e.x}+${e.total - e.x}`;
        if (e.first) yield* all(flow.tidy(q), dt.setCell(dAll, 'idle', q));
        else yield* dt.setCell(dAll, 'idle', q);
        yield* all(e.first ? flow.mark([e.from], 'current', q) : undefined, flow.mark([e.to], 'frontier', q), dt.setCell([[v, u]], 'frontier', q),
                   flow.arrow(e.from, e.to, T.frontier, 4, mv),
                   flow.say(`min(${e.prev ?? '∞'}, ${offer}) = ${e.win ? e.total : e.prev}`, T.frontier, q));
        const old = e.prev !== null && e.win ? Number(e.prev) : null;
        const w: Txt = yield* flow.pick([e.from], [offer], 0, tb.cellAt(e.to), e.fast);
        if (e.prev === null || e.win) {
          if (old !== null) {
            const ghost = (<Txt text={String(old)} fontFamily={face(String(old))} fontSize={FS.body * flow.k} fill={T.ink} position={tb.cellAt(e.to)} />) as Txt;
            flow.layer.add(ghost);
            const struck: Node[] = [];
            yield* all(flow.land(w, e.to, e.total, e.fast), (function* () { struck.push(yield* strike(flow.layer, ghost, T.reject, 14 * flow.k, mv)); })());
            ghost.remove();
            yield* forget(struck[0], mv);
          } else yield* flow.land(w, e.to, e.total, e.fast);
        } else {
          // the offer loses: it is struck through next to the value that stays
          const old2 = yield* strike(flow.layer, w, T.reject, 14 * flow.k, mv);
          w.remove();
          yield* forget(old2, mv);
        }
        break;
      }
      case 'answer': {
        yield* all(flow.tidy(DUR.quick), dt.setCell(dAll, 'idle'));
        const srcs = e.cands.map(c => c.from);
        yield* all(flow.mark(srcs, 'frontier'), dt.setCell(e.cands.map((c, k) => [k + 1, 0] as Cell), 'frontier'),
                   flow.say(`min(${e.cands.map(c => `${c.x}+${c.d}`).join(', ')}) = ${e.value}`));
        const w: Txt = yield* flow.pick(srcs, e.cands.map(c => String(c.total)), e.win, flow.lineAt().addY(-ROW * tb.k));
        yield* all(w.opacity(0, DUR.move), flow.say(`shortest tour ${e.value}`, T.final));
        w.remove();
        break;
      }
      case 'start':
        yield* dt.setCell(dAll, 'idle');
        yield* flow.start(e.at, e.take);
        break;
      case 'walk':
        yield* flow.step(e.from, e.to, e.take);
        break;
      case 'done':
        flow.closeWith('0');
        yield* flow.release();
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, kind) ? DUR.key : DUR.quick);
  }
}
