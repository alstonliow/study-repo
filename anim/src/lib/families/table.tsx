import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic, sequence} from '@motion-canvas/core';
import {fly, forget, ring, roll, strike} from '../fx';
import {type Box, SPACE, UNIT, centre, tier} from '../layouts.ts';
import {DUR, EASE, arc} from '../motion.ts';
import {look, tint, type State} from '../states.ts';
import {FONT, FS, Theme} from '../theme';
import {face} from '../widgets';
import type {Cell, Key, Labels} from './table-events.ts';

/**
 * The table view (meta/SPEC.md §18.4 item 5): a DP table with row and column
 * headers, or a matrix in brackets, at canonical cell size times the largest
 * size tier that fits, centred in its region. A computed cell draws arrows
 * from the cells it uses and shows its expression; they stay up until the
 * next cell, so a key frame shows them. A traceback lights its cells (thick
 * border) and joins them with arrows that run under the digits, from cell
 * edge to cell edge.
 */
export type TCellState = Extract<State, 'idle' | 'frontier' | 'current' | 'update' | 'final' | 'path' | 'dim' | 'reject'>;

export interface TableOptions {
  rows: number;
  cols: number;
  rowLabels?: string[];
  colLabels?: string[];
  matrix?: boolean; // brackets instead of a grid, no headers
  name?: string; // a matrix's name, left of it (A =)
  expr?: boolean; // room under the table for a cell's expression (default: not for a matrix)
  maxTier?: number;
  pick?: 'max' | 'min' | 'sum'; // which of two used values a computed cell keeps (default max); the other is struck; sum: none is struck, all flow in
  answer?: {label: string; sep: string; prepend?: boolean}; // the traceback's line (default `S = ` and letters one after another); prepend: each new item goes in front
  arcs?: boolean; // a one-row table: arrows between its cells are arcs under the row, so they do not run through the digits
  cellW?: number; // a narrower cell (default 72; at least 52) for a table of many columns
}

const CH = UNIT.row + SPACE.xs;
/** Size tiers of a table: finer than TIERS so that it fills its region (text never shrinks below tier 1). */
const TABLE_TIERS = [1.5, 1.375, 1.25, 1.125, 1];

export class TableView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  protected readonly fills = (<Node />) as Node; // cell fills, under everything
  protected readonly under = (<Node />) as Node; // traceback and dependency arrows, under the digits
  protected readonly grid = (<Node opacity={0} />) as Node;
  protected readonly txt: Txt[][] = [];
  protected readonly bg: Rect[][] = [];
  protected readonly expr: Txt;
  protected trail: Line[] = []; // the last computed cell's arrows
  protected readonly rowL: Txt[] = []; // header labels, by row and column
  protected readonly colL: Txt[] = [];
  protected lit: Txt[] = []; // header labels lit for the cell being computed
  protected marker?: Rect; // the traceback's marker
  protected settled?: Cell; // the last computed cell, still lit as `final`
  protected answer = ''; // what the traceback has read off so far
  readonly k: number;
  protected readonly cw: number;
  protected readonly x0: number; // local left edge of the cells
  protected readonly y0: number; // local top edge of the cells

  constructor(readonly T: Theme, readonly box: Box, protected readonly o: TableOptions) {
    const {rows, cols} = o;
    const CW = (this.cw = Math.max(52, o.cellW ?? UNIT.cell));
    const head = !o.matrix;
    const nameW = o.matrix && o.name ? 2 * CW : 0;
    const W = CW * cols + (head && o.rowLabels ? CW : 0) + nameW + (o.matrix ? 2 * SPACE.l : 0);
    const exprH = (o.expr ?? !o.matrix) ? CH + SPACE.s : 0;
    const H = CH * rows + (head && o.colLabels ? CH : 0) + exprH;
    this.k = tier(box, W, H, `a ${rows}×${cols} table`, o.maxTier, TABLE_TIERS);
    const [cx, cy] = centre(box);
    this.root.position([cx, cy]).scale(this.k);
    this.x0 = -W / 2 + (head && o.rowLabels ? CW : 0) + nameW + (o.matrix ? SPACE.l : 0);
    this.y0 = -H / 2 + (head && o.colLabels ? CH : 0);
    this.root.add([this.fills, this.grid, this.under, this.fx]);
    const textLayer = (<Node />) as Node;
    this.grid.add(textLayer);
    const L = look(T, 'idle');
    for (let r = 0; r < rows; r++) {
      this.txt.push([]);
      this.bg.push([]);
      for (let c = 0; c < cols; c++) {
        const p = this.at([r, c]);
        const b = (<Rect position={p} width={CW - 6} height={CH - 6} radius={6} fill={tint(T.bg, 0)} stroke={L.stroke} lineWidth={0} />) as Rect;
        const t = (<Txt text="" position={p} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
        this.fills.add(b);
        textLayer.add(t);
        this.bg[r].push(b);
        this.txt[r].push(t);
      }
    }
    const Lx = this.x0, Rx = this.x0 + cols * CW, Ty = this.y0, By = this.y0 + rows * CH;
    if (o.matrix) {
      for (const [x, s] of [[Lx, 1], [Rx, -1]] as [number, number][])
        this.grid.add(<Line points={[[x + s * 16, Ty], [x, Ty], [x, By], [x + s * 16, By]]} stroke={T.ink} lineWidth={3} />);
      if (o.name) this.grid.add(<Txt text={`${o.name} =`} position={[Lx - SPACE.m, (Ty + By) / 2]} offset={[1, 0]} fontFamily={FONT.math}
                                     fontSize={FS.big} fill={T.ink} />);
    } else {
      for (let r = 0; r <= rows; r++) this.grid.add(<Line points={[[Lx, Ty + r * CH], [Rx, Ty + r * CH]]} stroke={T.faint} lineWidth={2} />);
      for (let c = 0; c <= cols; c++) this.grid.add(<Line points={[[Lx + c * CW, Ty], [Lx + c * CW, By]]} stroke={T.faint} lineWidth={2} />);
      o.colLabels?.forEach((l, c) => {
        if (!l) return;
        const t = (<Txt text={l} position={[Lx + (c + 0.5) * CW, Ty - CH / 2]} fontFamily={face(l)} fontSize={FS.small} fill={T.sub} />) as Txt;
        this.colL[c] = t;
        this.grid.add(t);
      });
      o.rowLabels?.forEach((l, r) => {
        if (!l) return;
        const t = (<Txt text={l} position={[Lx - CW / 2, Ty + (r + 0.5) * CH]} fontFamily={face(l)} fontSize={FS.small} fill={T.sub} />) as Txt;
        this.rowL[r] = t;
        this.grid.add(t);
      });
    }
    this.expr = (<Txt text="" position={[(Lx + Rx) / 2, By + SPACE.s + CH / 2]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.frontier}
                      opacity={0} />) as Txt;
    this.root.add(this.expr);
  }

  /** The Txt node of a cell (for scenes that restyle it). */
  txtAt(cell: Cell): Txt {
    return this.txt[cell[0]][cell[1]];
  }

  /** The text of a cell. */
  cellText(cell: Cell) {
    return this.txt[cell[0]][cell[1]].text();
  }

  /** Local centre of a cell. */
  protected at([r, c]: Cell) {
    return new Vector2(this.x0 + (c + 0.5) * this.cw, this.y0 + (r + 0.5) * CH);
  }
  /** Canvas centre of a cell. */
  cellAt(cell: Cell) {
    return this.root.position().add(this.at(cell).scale(this.k));
  }

  /** A connector from cell a to cell b, from a's edge to b's edge (a little inside the grid lines). */
  protected connector(a: Cell, b: Cell, color: string, width: number, arrow: boolean) {
    if (this.o.arcs && a[0] === b[0] && a[1] !== b[1]) {
      // under the row: down from a, along, up into b; the depth grows with the span (the expression stays clear) and the head is
      // shifted so that heads on one cell do not meet
      const span = Math.abs(b[1] - a[1]), h = 6 + 4 * span, sh = (span - 2) * 7;
      const p = this.at(a), q = this.at(b), bot = p.y + CH / 2;
      return (<Line points={[[p.x, bot - 6], [p.x, bot + h], [q.x + sh, bot + h], [q.x + sh, bot - 6]]} radius={10} stroke={color} lineWidth={width}
                    endArrow={arrow} arrowSize={12} lineCap="round" end={0} />) as Line;
    }
    // a long arrow along a row runs low in its cells, under the digits
    const low = a[0] === b[0] && Math.abs(b[1] - a[1]) > 1 ? new Vector2(0, CH / 2 - 14) : Vector2.zero;
    const p = this.at(a).add(low), q = this.at(b).add(low), d = q.sub(p), u = d.normalized;
    const s = Math.min(Math.abs(u.x) > 1e-6 ? (this.cw / 2 - 6) / Math.abs(u.x) : Infinity, Math.abs(u.y) > 1e-6 ? (CH / 2 - 6) / Math.abs(u.y) : Infinity);
    return (<Line points={[p.add(u.scale(s)), q.sub(u.scale(s))]} stroke={color} lineWidth={width} endArrow={arrow} arrowSize={12}
                  lineCap="round" end={0} />) as Line;
  }

  *appear() {
    yield* this.grid.opacity(1, DUR.travel);
  }

  /** Fill every cell from a matrix of values (no motion per cell). */
  *fill(values: Key[][]) {
    yield* sequence(0.03, ...values.flatMap((row, r) => row.map((v, c) => roll(this.txt[r][c].fontFamily(face(String(v))), String(v), undefined, DUR.quick))));
  }

  *setCell(cells: Cell | Cell[], s: TCellState, dur: number = DUR.quick) {
    const list = (!cells.length || Array.isArray(cells[0]) ? cells : [cells]) as Cell[];
    const L = look(this.T, s), plain = s === 'idle' || s === 'dim';
    yield* all(...list.map(([r, c]) => {
      this.bg[r][c].lineDash(L.dash);
      return all(this.bg[r][c].fill(plain ? tint(this.T.bg, 0) : L.fill, dur), this.bg[r][c].stroke(L.stroke, dur),
                 this.bg[r][c].lineWidth(plain ? 0 : Math.round(L.width * 0.6), dur), this.txt[r][c].fill(L.ink, dur));
    }));
  }

  *set(cell: Cell, v: Key, color?: string) {
    const t = this.txt[cell[0]][cell[1]];
    t.fontFamily(face(String(v)));
    yield* roll(t, String(v), color, DUR.move);
  }

  /** The last cell's arrows and expression go (before the next cell, a fill order or a traceback). */
  *clear(dur: number = DUR.quick): ThreadGenerator {
    const old = this.trail;
    this.trail = [];
    yield* all(...old.map(l => l.opacity(0, dur)), this.expr.opacity(0, dur));
    for (const l of old) l.remove();
  }

  /** Light the header labels of a cell being computed (green when the two letters match). */
  protected *light(l: Labels, dur: number) {
    const hit = l.hit ? this.T.final : this.T.current;
    const ts = [l.row !== undefined ? this.rowL[l.row] : undefined, l.col !== undefined ? this.colL[l.col] : undefined].filter(Boolean) as Txt[];
    this.lit = ts;
    yield* all(...ts.map(t => t.fill(hit, dur)));
  }
  protected *unlight(dur: number = DUR.quick) {
    const old = this.lit;
    this.lit = [];
    yield* all(...old.map(t => t.fill(this.T.sub, dur)));
  }

  /**
   * Cell `at` from the cells it uses: arrows in, the expression, a copy of each
   * used value flies to the cell; with two the larger lands and the other is
   * struck through and fades; a match adds `plus` on the way. The arrows, the
   * expression and the used cells' tint stay until the next event clears them.
   * `fast` runs the same motion at 0.4 of the time (routine cells).
   */
  *compute(at: Cell, v: Key, from: Cell[], expr?: string, prev: Cell[] = [], o: {fast?: boolean; labels?: Labels; plus?: number} = {}) {
    const T = this.T, to = this.at(at), f = o.fast ? 0.4 : 1;
    const q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    yield* all(this.clear(q), this.setCell(this.settled ? [...prev, this.settled] : prev, 'idle', q), this.unlight(q));
    const arrows = from.map(c => this.connector(c, at, T.frontier, 4, true));
    this.trail = arrows;
    for (const l of arrows) this.under.add(l);
    yield* all(this.setCell(from, 'frontier', q), this.setCell(at, 'current', q), ...arrows.map(l => l.end(1, mv, easeInOutCubic)),
               expr ? this.expr.text(expr).opacity(0).opacity(1, q) : undefined, o.labels ? this.light(o.labels, q) : undefined);
    const font = face(String(v));
    const chips = from.map(c => {
      const t = (<Txt text={this.txt[c[0]][c[1]].text()} fontFamily={font} fontSize={FS.min} fill={T.frontier} position={this.at(c)}
                      shadowColor={T.frontier} shadowBlur={12} />) as Txt;
      this.fx.add(t);
      return t;
    });
    const slot = (k: number) => to.add(new Vector2((k - (chips.length - 1) / 2) * Math.min(40, this.cw * 0.5), 0));
    if (chips.length) {
      yield* all(...chips.map((t, k) => arc(this.at(from[k]), slot(k), p => t.position(p), tr)));
      const vals = chips.map(t => Number(t.text()));
      const win = vals.indexOf(this.o.pick === 'min' ? Math.min(...vals) : Math.max(...vals));
      const lose = this.o.pick !== 'sum' && chips.length > 1 && vals[0] !== vals[1] ? chips.filter((_, k) => k !== win) : [];
      const old: Node[] = [];
      yield* all(...lose.map(t => (function* () { old.push(yield* strike(this.fx, t, T.reject, 14, mv)); }).call(this)));
      for (const t of lose) t.remove();
      const keep = chips.filter(t => !lose.includes(t));
      yield* all(...keep.map(t => all(t.position(to, mv, EASE.move), t.fontSize(FS.body, mv, EASE.move))), ...old.map(n => forget(n, mv)));
      if (o.plus || (this.o.pick === 'sum' && keep.length > 1)) yield* roll(keep[0], String(v), T.update, q);
      for (const t of chips) t.remove();
    } else {
      yield* fly(this.fx, String(v), expr ? this.expr.position() : to.addY(-CH), to, {font, size: FS.body, color: T.update}, tr);
    }
    this.txt[at[0]][at[1]].text(String(v)).fontFamily(font);
    this.settled = at;
    yield* all(ring(this.fx, to, this.cw / 2, T.update, mv), this.setCell(at, 'final', q));
  }

  /** The fill order, as a path drawn through the cells and taken away. */
  *order(cells: Cell[]) {
    const path = (<Line points={cells.map(c => this.at(c))} stroke={tint(this.T.current, 0.7)} lineWidth={5} radius={12} end={0} endArrow
                        arrowSize={14} lineCap="round" />) as Line;
    this.under.add(path);
    yield* path.end(1, Math.min(2.5, 0.08 * cells.length + 0.6), easeInOutCubic);
    yield* path.opacity(0, DUR.move);
    path.remove();
  }

  /** Traceback: cell by cell, each lit (thick border) and joined to the last by an arrow under the digits. */
  *traceback(path: Cell[]) {
    yield* this.clear();
    for (let k = 0; k < path.length; k++) {
      const step: ThreadGenerator[] = [this.setCell(path[k], 'path')];
      if (k) {
        const l = this.connector(path[k - 1], path[k], this.T.current, 5, true);
        this.under.add(l);
        step.push(l.end(1, DUR.quick, easeInOutCubic));
      }
      yield* all(...step);
    }
  }

  /**
   * One step of a traceback: the marker moves from cell `a` to cell `b` with an
   * arrow under the digits; a `take`n letter flies to the answer line under the table.
   */
  *walk(a: Cell, b: Cell, take?: string) {
    const T = this.T;
    if (!this.marker) yield* all(this.clear(), this.unlight(), this.setCell(this.settled ?? [], 'idle'));
    this.settled = undefined;
    if (!this.marker) {
      this.answer = '';
      this.marker = (<Rect position={this.at(a)} width={this.cw - 4} height={CH - 4} radius={10} stroke={T.current} lineWidth={7} />) as Rect;
      this.fx.add(this.marker);
      yield* all(this.setCell(a, 'path'), this.expr.text(`${this.o.answer?.label ?? 'S'} = `).fill(T.final).opacity(0).opacity(1, DUR.quick));
    }
    const l = this.connector(a, b, T.current, 5, true);
    this.under.add(l);
    const m = this.marker;
    yield* all(l.end(1, DUR.move, easeInOutCubic), arc(this.at(a), this.at(b), p => m.position(p), DUR.move, 0), this.setCell(b, 'path'));
    if (take) {
      yield* fly(this.fx, take, this.at(b), this.expr.position(),
                 {font: face(take), size: FS.body, color: T.final}, DUR.travel);
      const A = this.o.answer;
      this.answer = A?.prepend ? (this.answer ? take + A.sep + this.answer : take) : this.answer ? this.answer + (A?.sep ?? '') + take : take;
      this.expr.text(`${A?.label ?? 'S'} = ${this.answer}`);
    }
  }

  /** The traceback's marker goes. */
  *release() {
    const m = this.marker;
    this.marker = undefined;
    if (m) yield* m.opacity(0, DUR.move);
    m?.remove();
  }
}
