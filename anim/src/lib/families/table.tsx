import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {Vector2, all, easeInOutCubic, sequence} from '@motion-canvas/core';
import {fly, ring, roll} from '../fx';
import type {Box} from '../layouts.ts';
import {DUR} from '../motion.ts';
import {FONT, FS, Theme, alpha} from '../theme';
import {face} from '../widgets';
import type {Cell, Key} from './table-events.ts';

/**
 * The table view (meta/SPEC.md §18.4 item 5): a DP table with row and column
 * headers, or a matrix in brackets. A computed cell draws arrows from the
 * cells it uses, shows its expression, and the value flies in; the fill order
 * is a path drawn through the cells; a traceback lights a path backwards.
 */
export type TCellState = 'idle' | 'frontier' | 'current' | 'final' | 'path' | 'dim';

export interface TableOptions {
  rows: number;
  cols: number;
  rowLabels?: string[];
  colLabels?: string[];
  cellW?: number;
  cellH?: number;
  matrix?: boolean; // brackets instead of a grid, no headers
  name?: string; // a matrix's name, left of it (A =)
}

export class TableView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly txt: Txt[][] = [];
  private readonly bg: Rect[][] = [];
  private readonly expr: Txt;
  readonly cw: number;
  readonly ch: number;
  private readonly x0: number;
  private readonly y0: number;

  constructor(readonly T: Theme, private readonly box: Box, private readonly o: TableOptions) {
    const {rows, cols} = o;
    this.cw = o.cellW ?? Math.min(96, (box.w - 80) / cols);
    this.ch = o.cellH ?? Math.min(70, (box.h - 140) / rows);
    const head = o.matrix ? 0 : 1;
    const W = this.cw * (cols + (o.rowLabels ? 1 : 0)), H = this.ch * (rows + (o.colLabels ? head : 0));
    this.x0 = box.x + (box.w - W) / 2 + (o.rowLabels ? this.cw : 0);
    this.y0 = box.y + (box.h - H - 60) / 2 + (o.colLabels ? this.ch : 0);
    const back = (<Node />) as Node;
    const grid = (<Node opacity={0} />) as Node;
    this.root.add(back);
    this.root.add(grid);
    this.root.add(this.fx);
    for (let r = 0; r < rows; r++) {
      this.txt.push([]);
      this.bg.push([]);
      for (let c = 0; c < cols; c++) {
        const p = this.at([r, c]);
        const b = (<Rect position={p} width={this.cw - 6} height={this.ch - 6} radius={6} fill={alpha(T.sub, 0)} />) as Rect;
        const t = (<Txt text="" position={p} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
        back.add(b);
        grid.add(t);
        this.bg[r].push(b);
        this.txt[r].push(t);
      }
    }
    const L = this.x0, R = this.x0 + cols * this.cw, Tp = this.y0, Bt = this.y0 + rows * this.ch;
    if (o.matrix) {
      for (const [x, s] of [[L, 1], [R, -1]] as [number, number][])
        grid.add(<Line points={[[x + s * 16, Tp], [x, Tp], [x, Bt], [x + s * 16, Bt]]} stroke={T.ink} lineWidth={3} />);
      if (o.name) grid.add(<Txt text={`${o.name} =`} position={[L - 24, (Tp + Bt) / 2]} offset={[1, 0]} fontFamily={FONT.math} fontSize={FS.big} fill={T.ink} />);
    } else {
      for (let r = 0; r <= rows; r++) grid.add(<Line points={[[L, Tp + r * this.ch], [R, Tp + r * this.ch]]} stroke={T.faint} lineWidth={2} />);
      for (let c = 0; c <= cols; c++) grid.add(<Line points={[[L + c * this.cw, Tp], [L + c * this.cw, Bt]]} stroke={T.faint} lineWidth={2} />);
      o.colLabels?.forEach((l, c) => grid.add(<Txt text={l} position={[L + (c + 0.5) * this.cw, Tp - this.ch / 2]} fontFamily={face(l)} fontSize={FS.small} fill={T.sub} />));
      o.rowLabels?.forEach((l, r) => grid.add(<Txt text={l} position={[L - this.cw / 2, Tp + (r + 0.5) * this.ch]} fontFamily={face(l)} fontSize={FS.small} fill={T.sub} />));
    }
    this.grid = grid;
    this.expr = (<Txt text="" position={[(L + R) / 2, Bt + 50]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.frontier} opacity={0} />) as Txt;
    this.root.add(this.expr);
  }
  private readonly grid: Node;

  /** Centre of a cell. */
  at([r, c]: Cell) {
    return new Vector2(this.x0 + (c + 0.5) * this.cw, this.y0 + (r + 0.5) * this.ch);
  }

  *appear() {
    yield* this.grid.opacity(1, DUR.travel);
  }

  /** Fill every cell from a matrix of values (no motion per cell). */
  *fill(values: Key[][]) {
    yield* sequence(0.03, ...values.flatMap((row, r) => row.map((v, c) => roll(this.txt[r][c].fontFamily(face(String(v))), String(v), undefined, DUR.quick))));
  }

  *setCell(cells: Cell | Cell[], s: TCellState, dur: number = DUR.quick) {
    const T = this.T;
    const list = (Array.isArray(cells[0]) ? cells : [cells]) as Cell[];
    const st = {
      idle: {f: alpha(T.sub, 0), ink: T.ink},
      dim: {f: alpha(T.sub, 0), ink: T.sub},
      frontier: {f: alpha(T.frontier, 0.2), ink: T.ink},
      current: {f: alpha(T.current, 0.26), ink: T.ink},
      final: {f: alpha(T.final, 0.22), ink: T.ink},
      path: {f: alpha(T.current, 0.4), ink: T.ink},
    }[s];
    yield* all(...list.map(([r, c]) => all(this.bg[r][c].fill(st.f, dur), this.txt[r][c].fill(st.ink, dur))));
  }

  *set(cell: Cell, v: Key, color?: string) {
    const t = this.txt[cell[0]][cell[1]];
    t.fontFamily(face(String(v)));
    yield* roll(t, String(v), color, DUR.move);
  }

  /** Cell `at` from the cells it uses: arrows in, the expression, the value flies in. */
  *compute(at: Cell, v: Key, from: Cell[], expr?: string) {
    const T = this.T, to = this.at(at);
    const arrows = from.map(f => {
      const a = this.at(f), d = to.sub(a).normalized;
      return (<Line points={[a.add(d.scale(18)), to.sub(d.scale(26))]} stroke={T.frontier} lineWidth={4} endArrow arrowSize={12}
                    end={0} lineCap="round" shadowColor={T.frontier} shadowBlur={T.glow * 0.6} />) as Line;
    });
    for (const l of arrows) this.fx.add(l);
    yield* all(this.setCell(from, 'frontier'), this.setCell(at, 'current'), ...arrows.map(l => l.end(1, DUR.move, easeInOutCubic)),
               expr ? all(this.expr.text(expr).opacity(0).opacity(1, DUR.quick)) : undefined);
    const src = from.length ? this.at(from[from.length - 1]) : to.addY(-this.ch);
    if (expr) yield* fly(this.fx, String(v), this.expr.position(), to, {font: face(String(v)), size: FS.body, color: T.update}, DUR.travel);
    else if (from.length) yield* fly(this.fx, String(v), src, to, {font: face(String(v)), size: FS.body, color: T.update}, DUR.travel);
    const t = this.txt[at[0]][at[1]];
    t.text(String(v)).fontFamily(face(String(v)));
    yield* all(ring(this.fx, to, this.cw / 2, T.update, DUR.move), ...arrows.map(l => l.opacity(0, DUR.move)), this.expr.opacity(0, DUR.move),
               this.setCell(from, 'idle'), this.setCell(at, 'final'));
    for (const l of arrows) l.remove();
  }

  /** The fill order, as a path drawn through the cells and taken away. */
  *order(cells: Cell[]) {
    const T = this.T;
    const path = (<Line points={cells.map(c => this.at(c))} stroke={alpha(T.current, 0.7)} lineWidth={5} radius={12} end={0} endArrow arrowSize={14} lineCap="round" />) as Line;
    this.fx.add(path);
    yield* path.end(1, Math.min(2.5, 0.08 * cells.length + 0.6), easeInOutCubic);
    yield* path.opacity(0, DUR.move);
    path.remove();
  }

  /** Traceback: the path lights cell by cell, with a line joining them. */
  *traceback(path: Cell[]) {
    const T = this.T;
    const line = (<Line points={path.map(c => this.at(c))} stroke={T.current} lineWidth={5} end={0} lineCap="round" lineJoin="round" opacity={0.8} />) as Line;
    this.fx.add(line);
    for (let k = 0; k < path.length; k++)
      yield* all(this.setCell(path[k], 'path'), line.end(path.length > 1 ? k / (path.length - 1) : 1, DUR.quick));
  }
}
