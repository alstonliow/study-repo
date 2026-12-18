// Helpers of the matrix scenes (all-pairs, Strassen, Freivalds): values that fly between cells of several TableViews,
// the old value of a cell struck out, index labels around a matrix. Everything here uses the public side of TableView
// (cellAt, root, fx, setCell) plus `cellText`, which reaches the cell's Txt (a wished public method of TableView).
import {Line, Node, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic} from '@motion-canvas/core';
import {forget, roll, strike} from '../fx';
import {UNIT, SPACE} from '../layouts.ts';
import {EASE, arc} from '../motion.ts';
import type {TableView} from '../families/table';
import type {Cell} from '../families/table-events.ts';
import {FONT, FS, type Theme} from '../theme';
import {face} from '../widgets';

/** A TableView's cell geometry (cell width 72, row pitch 64 at tier 1) times its tier. */
export const CELL_W = UNIT.cell;
export const CELL_H = UNIT.row + SPACE.xs;
export const cellW = (tb: TableView) => CELL_W * tb.k;
export const cellH = (tb: TableView) => CELL_H * tb.k;

/** The Txt of a table cell (private in TableView; the closest thing to a public accessor without editing the library). */
export const cellText = (tb: TableView, [r, c]: Cell): Txt => (tb as unknown as {txt: Txt[][]}).txt[r][c];

/** A value written into a cell at once (fontFamily follows the text). */
export function put(tb: TableView, cell: Cell, text: string) {
  cellText(tb, cell).text(text).fontFamily(face(text));
}

export const cells = (rows: number, cols: number): Cell[] => Array.from({length: rows * cols}, (_, i): Cell => [Math.floor(i / cols), i % cols]);

/** A chip: a copy of a value that travels (glowing, in `color`), in canvas coordinates. */
export function chip(T: Theme, layer: Node, text: string, at: Vector2, size: number, color: string): Txt {
  const t = (<Txt text={text} fontFamily={face(text)} fontSize={size} fill={color} position={at} shadowColor={color} shadowBlur={12} />) as Txt;
  layer.add(t);
  return t;
}

/** Chips arc to their targets (sizes follow); `lift` bows the arcs. */
export function* flyAll(chips: Txt[], to: Vector2[], size: number, dur: number, lift?: number): ThreadGenerator {
  yield* all(...chips.map((t, k) => all(arc(t.position(), to[k], p => t.position(p), dur, lift), t.fontSize(size, dur, EASE.move))));
}

/** Chips converge on `at`; the first turns into `text` (a roll), the others fade. */
export function* mergeInto(chips: Txt[], at: Vector2, text: string, color: string, size: number, dur: number): ThreadGenerator {
  yield* all(...chips.map(t => all(t.position(at, dur, EASE.move), t.fontSize(size, dur, EASE.move))));
  if (chips.length > 1) yield* all(...chips.slice(1).map(t => t.opacity(0, dur * 0.5)));
  for (const t of chips.slice(1)) t.remove();
  yield* roll(chips[0].fontFamily(face(text)), text, color, dur);
}

/** A connector under the digits of one table, from cell a to cell b (both of `tb`), drawn from edge to edge; returns it, not yet drawn. */
export function connector(tb: TableView, a: Cell, b: Cell, color: string, width = 4): Line {
  const local = (c: Cell) => tb.cellAt(c).sub(tb.root.position()).scale(1 / tb.k);
  const p = local(a), q = local(b), u = q.sub(p).normalized;
  const s = Math.min(Math.abs(u.x) > 1e-6 ? (CELL_W / 2 - 6) / Math.abs(u.x) : Infinity, Math.abs(u.y) > 1e-6 ? (CELL_H / 2 - 6) / Math.abs(u.y) : Infinity);
  const l = (<Line points={[p.add(u.scale(s)), q.sub(u.scale(s))]} stroke={color} lineWidth={width} endArrow arrowSize={12} lineCap="round" end={0} />) as Line;
  tb.root.insert(l, 1); // under the digits (after the cell fills)
  return l;
}

export function* drawAll(lines: Line[], dur: number): ThreadGenerator {
  yield* all(...lines.map(l => l.end(1, dur, easeInOutCubic)));
}

export function* removeAll(lines: Line[], dur: number): ThreadGenerator {
  yield* all(...lines.map(l => l.opacity(0, dur)));
  for (const l of lines) l.remove();
}

/**
 * The value now in `cell` is struck through and slides aside, while its text is cleared for the new value; the copy
 * stays (dim) until `forget`. Returns the copy (undefined when the cell shows nothing).
 */
export function* strikeOld(T: Theme, tb: TableView, cell: Cell, dur: number): Generator<any, Node | undefined, any> {
  const t = cellText(tb, cell);
  if (!t.text()) return undefined;
  const old = yield* strike(tb.fx, t, T.reject, Math.min(18, cellW(tb) / 4 / tb.k), dur);
  t.text('');
  return old as Node;
}

export {forget};

/** Row labels (left of a matrix) and column labels (above it), centred on its cells; returns the nodes. */
export function indexLabels(T: Theme, tb: TableView, rows: number, cols: number, rowText: (r: number) => string, colText: (c: number) => string): Node[] {
  const out: Node[] = [];
  const x0 = tb.cellAt([0, 0]).x, y0 = tb.cellAt([0, 0]).y;
  for (let c = 0; c < cols; c++)
    out.push(<Txt text={colText(c)} position={[tb.cellAt([0, c]).x, y0 - cellH(tb) / 2 - 26]} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} />);
  for (let r = 0; r < rows; r++)
    out.push(<Txt text={rowText(r)} position={[x0 - cellW(tb) / 2 - 32, tb.cellAt([r, 0]).y]} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} />);
  return out;
}

