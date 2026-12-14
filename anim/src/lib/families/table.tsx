import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic, sequence} from '@motion-canvas/core';
import {fly, ring, roll} from '../fx';
import {type Box, SPACE, UNIT, centre, tier} from '../layouts.ts';
import {DUR} from '../motion.ts';
import {look, tint, type State} from '../states.ts';
import {FONT, FS, Theme} from '../theme';
import {face} from '../widgets';
import type {Cell, Key} from './table-events.ts';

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
}

const CW = UNIT.cell, CH = UNIT.row + SPACE.xs;

export class TableView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly fills = (<Node />) as Node; // cell fills, under everything
  private readonly under = (<Node />) as Node; // traceback and dependency arrows, under the digits
  private readonly grid = (<Node opacity={0} />) as Node;
  private readonly txt: Txt[][] = [];
  private readonly bg: Rect[][] = [];
  private readonly expr: Txt;
  private trail: Line[] = []; // the last computed cell's arrows
  readonly k: number;
  private readonly x0: number; // local left edge of the cells
  private readonly y0: number; // local top edge of the cells

  constructor(readonly T: Theme, readonly box: Box, private readonly o: TableOptions) {
    const {rows, cols} = o;
    const head = !o.matrix;
    const nameW = o.matrix && o.name ? 2 * CW : 0;
    const W = CW * cols + (head && o.rowLabels ? CW : 0) + nameW + (o.matrix ? 2 * SPACE.l : 0);
    const exprH = (o.expr ?? !o.matrix) ? CH + SPACE.s : 0;
    const H = CH * rows + (head && o.colLabels ? CH : 0) + exprH;
    this.k = tier(box, W, H, `a ${rows}×${cols} table`, o.maxTier);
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
      o.colLabels?.forEach((l, c) => l && this.grid.add(<Txt text={l} position={[Lx + (c + 0.5) * CW, Ty - CH / 2]} fontFamily={face(l)}
                                                              fontSize={FS.small} fill={T.sub} />));
      o.rowLabels?.forEach((l, r) => l && this.grid.add(<Txt text={l} position={[Lx - CW / 2, Ty + (r + 0.5) * CH]} fontFamily={face(l)}
                                                              fontSize={FS.small} fill={T.sub} />));
    }
    this.expr = (<Txt text="" position={[(Lx + Rx) / 2, By + SPACE.s + CH / 2]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.frontier}
                      opacity={0} />) as Txt;
    this.root.add(this.expr);
  }

  /** Local centre of a cell. */
  private at([r, c]: Cell) {
    return new Vector2(this.x0 + (c + 0.5) * CW, this.y0 + (r + 0.5) * CH);
  }
  /** Canvas centre of a cell. */
  cellAt(cell: Cell) {
    return this.root.position().add(this.at(cell).scale(this.k));
  }

  /** A connector from cell a to cell b, from a's edge to b's edge (a little inside the grid lines). */
  private connector(a: Cell, b: Cell, color: string, width: number, arrow: boolean) {
    const p = this.at(a), q = this.at(b), d = q.sub(p), u = d.normalized;
    const s = Math.min(Math.abs(u.x) > 1e-6 ? (CW / 2 - 6) / Math.abs(u.x) : Infinity, Math.abs(u.y) > 1e-6 ? (CH / 2 - 6) / Math.abs(u.y) : Infinity);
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
  *clear(): ThreadGenerator {
    const old = this.trail;
    this.trail = [];
    yield* all(...old.map(l => l.opacity(0, DUR.quick)), this.expr.opacity(0, DUR.quick));
    for (const l of old) l.remove();
  }

  /**
   * Cell `at` from the cells it uses: arrows in, the expression, the value
   * flies in. The arrows, the expression and the used cells' tint stay until
   * the next event clears them.
   */
  *compute(at: Cell, v: Key, from: Cell[], expr?: string, prev: Cell[] = []) {
    const T = this.T, to = this.at(at);
    yield* all(this.clear(), this.setCell(prev, 'idle'));
    const arrows = from.map(f => this.connector(f, at, T.frontier, 4, true));
    this.trail = arrows;
    for (const l of arrows) this.under.add(l);
    yield* all(this.setCell(from, 'frontier'), this.setCell(at, 'current'), ...arrows.map(l => l.end(1, DUR.move, easeInOutCubic)),
               expr ? this.expr.text(expr).opacity(0).opacity(1, DUR.quick) : undefined);
    const src = expr ? this.expr.position() : from.length ? this.at(from[from.length - 1]) : to.addY(-CH);
    yield* fly(this.fx, String(v), src, to, {font: face(String(v)), size: FS.body, color: T.update}, DUR.travel);
    this.txt[at[0]][at[1]].text(String(v)).fontFamily(face(String(v)));
    yield* all(ring(this.fx, to, CW / 2, T.update, DUR.move), this.setCell(at, 'final'));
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
}
