import {Node, Rect, Txt} from '@motion-canvas/2d';
import {Vector2, all, easeInOutCubic, sequence, tween} from '@motion-canvas/core';
import {fly, ring} from '../fx';
import type {Box} from '../layouts.ts';
import {DUR, EASE} from '../motion.ts';
import {FONT, FS, Theme, alpha} from '../theme';
import {face} from '../widgets';
import type {Key} from './array-events.ts';

/**
 * The array view (meta/SPEC.md §18.4 item 5): a row of cells (or bars) in a
 * stage box, with indices. Cells are objects: a swap moves them, a split
 * lowers a range one level and opens a gap, a merge brings them back in the
 * merged order, buckets take cells out and give them back. Values that are
 * copied (write, shift, lift and drop) fly.
 */
export type CellState = 'idle' | 'frontier' | 'current' | 'final' | 'dim' | 'reject';

interface Cell {
  g: Node;
  box: Rect;
  txt: Txt;
  value: Key | null;
}

export interface ArrayOptions {
  cellW?: number;
  cellH?: number;
  gap?: number; // between cells
  cutGap?: number; // extra space a split opens
  levelH?: number; // a split lowers its range by this much
  bars?: boolean; // values as bar heights (numbers only)
  indices?: boolean | number; // show indices, from 0 (default) or the number given
  top?: number; // y of the row's centre; default: near the top of the box
}

export class ArrayView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly cellLayer = (<Node />) as Node;
  private readonly back = (<Node />) as Node;
  private cells: (Cell | null)[] = [];
  private depth: number[] = [];
  private readonly cuts = new Set<number>();
  private readonly idx: Txt[] = [];
  private held: Txt | null = null;
  private bucketAt: Vector2[] = [];
  private bucketIn: Cell[][] = [];
  private band: Rect | null = null;
  readonly cw: number;
  readonly ch: number;
  private readonly pitch: number;
  private readonly o: Required<Omit<ArrayOptions, 'indices' | 'top'>> & {indices: number | false; top: number};
  private readonly maxV: number;

  constructor(private readonly T: Theme, values: Key[], private readonly box: Box, opts: ArrayOptions = {}) {
    const n = values.length;
    this.cw = opts.cellW ?? 88;
    this.ch = opts.cellH ?? 72;
    const gap = opts.gap ?? 12;
    this.pitch = this.cw + gap;
    this.o = {
      cellW: this.cw, cellH: this.ch, gap, cutGap: opts.cutGap ?? 36, levelH: opts.levelH ?? 112, bars: !!opts.bars,
      indices: opts.indices === false ? false : typeof opts.indices === 'number' ? opts.indices : 0,
      top: opts.top ?? (opts.bars ? box.y + box.h - 70 : box.y + 130),
    };
    this.maxV = Math.max(1, ...values.map(v => Math.abs(Number(v)) || 0));
    this.root.add(this.back);
    this.root.add(this.cellLayer);
    this.root.add(this.fx);
    this.depth = values.map(() => 0);
    values.forEach((v, i) => {
      const c = this.makeCell(v);
      c.g.position(this.slot(i));
      this.cells.push(c);
      if (this.o.indices !== false) {
        const t = (<Txt text={String(i + this.o.indices)} position={this.slot(i).addY(this.ch / 2 + 26)} fontFamily={FONT.serif}
                       fontSize={FS.min} fill={T.sub} opacity={0} />) as Txt;
        this.idx.push(t);
        this.back.add(t);
      }
    });
    if (n * this.pitch > box.w) throw new Error(`array of ${n} cells is wider than its box`);
  }

  get length() {
    return this.cells.length;
  }
  values() {
    return this.cells.map(c => c?.value ?? null);
  }
  value(i: number) {
    return this.cell(i).value;
  }

  private barH(v: Key | null) {
    return 30 + ((Math.abs(Number(v)) || 0) / this.maxV) * (this.box.h - 190);
  }

  private makeCell(v: Key | null): Cell {
    const T = this.T, text = v === null ? '' : String(v);
    const box = this.o.bars
      ? ((<Rect width={this.cw - 10} height={this.barH(v)} offset={[0, 1]} y={this.ch / 2} radius={[8, 8, 2, 2]} fill={alpha(T.sub, 0.25)} stroke={T.sub} lineWidth={3} />) as Rect)
      : ((<Rect width={this.cw} height={this.ch} radius={10} fill={T.bg} stroke={T.sub} lineWidth={3} />) as Rect);
    const txt = (<Txt text={text} fontFamily={face(text)} fontSize={FS.body} fill={T.ink} y={this.o.bars ? this.ch / 2 - this.barH(v) - 26 : 0} />) as Txt;
    const g = (<Node opacity={0}>{box}{txt}</Node>) as Node;
    this.cellLayer.add(g);
    return {g, box, txt, value: v};
  }

  private cell(i: number): Cell {
    const c = this.cells[i];
    if (!c) throw new Error(`array slot ${i} is empty (in a bucket)`);
    return c;
  }

  /** Centre of slot i at its depth (or at `d`), with the gaps of the splits left of it. */
  slot(i: number, d = this.depth[i] ?? 0) {
    const n = this.depth.length;
    const cuts = [...this.cuts].filter(c => c < i).length;
    const total = n * this.pitch + this.cuts.size * this.o.cutGap;
    const x0 = this.box.x + (this.box.w - total) / 2 + this.pitch / 2;
    return new Vector2(x0 + i * this.pitch + cuts * this.o.cutGap, this.o.top + d * this.o.levelH);
  }
  /** Where a pointer below slot i aims (under the index), and one above. */
  below(i: number) {
    return this.slot(i).addY(this.ch / 2 + (this.o.indices === false ? 6 : 46));
  }
  above(i: number) {
    return this.slot(i).addY(this.o.bars ? this.ch / 2 - this.barH(this.cells[i]?.value ?? 0) - 52 : -this.ch / 2 - 6);
  }

  *appear() {
    yield* sequence(0.04, ...this.cells.map(c => c!.g.opacity(1, DUR.move)), ...this.idx.map(t => t.opacity(1, DUR.move)));
  }

  /** Glide every cell and index to its slot (after a split, a merge, a gather). */
  private *relayout(dur: number = DUR.move) {
    yield* all(
      ...this.cells.map((c, i) => c?.g.position(this.slot(i), dur, EASE.move)),
      ...this.idx.map((t, i) => t.position(this.slot(i, 0).addY(this.ch / 2 + 26), dur, EASE.move)),
    );
  }

  style(s: CellState) {
    const T = this.T;
    return {
      idle: {stroke: T.sub, fill: this.o.bars ? alpha(T.sub, 0.25) : T.bg, glow: 0},
      dim: {stroke: T.faint, fill: this.o.bars ? alpha(T.faint, 0.5) : T.bg, glow: 0},
      frontier: {stroke: T.frontier, fill: alpha(T.frontier, this.o.bars ? 0.45 : 0.16), glow: 0},
      current: {stroke: T.current, fill: alpha(T.current, this.o.bars ? 0.5 : 0.24), glow: T.glow},
      final: {stroke: T.final, fill: alpha(T.final, this.o.bars ? 0.45 : 0.2), glow: 0},
      reject: {stroke: T.reject, fill: alpha(T.reject, 0.2), glow: 0},
    }[s];
  }

  *setCell(i: number | number[], s: CellState, dur: number = DUR.quick) {
    const st = this.style(s);
    yield* all(...[i].flat().map(k => {
      const c = this.cell(k);
      return all(c.box.stroke(st.stroke, dur), c.box.fill(st.fill, dur), c.box.shadowColor(st.stroke, dur), c.box.shadowBlur(st.glow, dur),
                 c.txt.fill(s === 'dim' ? this.T.sub : this.T.ink, dur));
    }));
  }

  /** The two cells being compared light up; then green or red for the outcome. */
  *compare(i: number, j: number, ok?: boolean) {
    yield* this.setCell([i, j], 'frontier');
    if (ok !== undefined) yield* this.setCell([i, j], ok ? 'final' : 'reject');
  }

  /** Cells i and j trade places along two arcs, one over and one under. */
  *swap(i: number, j: number, dur: number = DUR.travel) {
    if (i === j) return;
    const a = this.cell(i), b = this.cell(j);
    const pa = this.slot(i), pb = this.slot(j);
    const lift = Math.min(120, Math.abs(pb.x - pa.x) * 0.35) + 30;
    yield* tween(dur, x => {
      const e = easeInOutCubic(x), s = Math.sin(Math.PI * e) * lift;
      a.g.position(Vector2.lerp(pa, pb, e).addY(-s));
      b.g.position(Vector2.lerp(pb, pa, e).addY(this.o.bars ? -s * 0.4 : s));
    });
    [this.cells[i], this.cells[j]] = [b, a];
  }

  private *setText(c: Cell, v: Key | null, color?: string) {
    const text = v === null ? '' : String(v);
    c.value = v;
    c.txt.text(text).fontFamily(face(text)).opacity(1);
    if (color) c.txt.fill(color);
    if (this.o.bars) yield* all(c.box.height(this.barH(v), DUR.move, EASE.move), c.txt.y(this.ch / 2 - this.barH(v) - 26, DUR.move, EASE.move));
  }

  /** A new value lands in cell i, flying from `from` (a point or another slot) when given. */
  *write(i: number, v: Key, from?: number | Vector2, color = this.T.update) {
    const c = this.cell(i);
    const to = c.g.position().add(c.txt.position());
    if (from !== undefined) {
      const p = typeof from === 'number' ? this.cell(from).g.position().add(this.cell(from).txt.position()) : from;
      yield* fly(this.fx, String(v), p, to, {font: face(String(v)), size: FS.body, color}, DUR.travel);
    }
    yield* all(this.setText(c, v, this.T.ink), ring(this.fx, c.g.position(), this.cw / 2, color, DUR.travel));
  }

  /** The value of `from` moves into `to`; `from` is left empty (an insertion sort's shift). */
  *shift(from: number, to: number) {
    const v = this.cell(from).value!;
    const c = this.cell(from);
    c.txt.opacity(0);
    yield* this.write(to, v, from, this.T.ink);
    c.value = null;
    c.txt.text('');
  }

  /** Lift cell i's value above the row (a key held aside); the cell is left empty. */
  *lift(i: number, color = this.T.current) {
    const c = this.cell(i);
    const p = c.g.position().add(c.txt.position());
    const v = String(c.value);
    this.held = (<Txt text={v} position={p} fontFamily={face(v)} fontSize={FS.body} fill={color} shadowColor={color} shadowBlur={this.T.glow} />) as Txt;
    this.fx.add(this.held);
    c.txt.opacity(0);
    yield* this.held.position(p.addY(-this.ch - 20), DUR.travel, EASE.move);
    c.value = null;
    c.txt.text('');
  }

  /** The held value glides over to slot i and drops in. */
  *drop(i: number) {
    const h = this.held;
    if (!h) throw new Error('drop() without lift()');
    const c = this.cell(i);
    const to = c.g.position();
    yield* h.position(new Vector2(to.x, h.position().y), DUR.travel, EASE.move);
    yield* h.position(to, DUR.move, EASE.move);
    h.remove();
    this.held = null;
    yield* this.setText(c, h.text(), this.T.ink);
  }

  /** Mark slots lo..hi as the range in play (a band behind them, others dim); lo > hi clears it. */
  *range(lo: number, hi: number, color = this.T.frontier) {
    const old = this.band;
    this.band = null;
    const out = [];
    if (old) out.push((function* () {
      yield* old.opacity(0, DUR.quick);
      old.remove();
    })());
    if (lo <= hi) {
      const a = this.slot(lo), b = this.slot(hi);
      this.band = (<Rect position={[(a.x + b.x) / 2, a.y]} width={b.x - a.x + this.cw + 24} height={this.ch + 24} radius={16}
                         fill={alpha(color, 0.1)} stroke={alpha(color, 0.6)} lineWidth={2} opacity={0} />) as Rect;
      this.back.add(this.band);
      out.push(this.band.opacity(1, DUR.move));
    }
    out.push(...this.cells.map((c, k) => c?.g.opacity(lo > hi || (k >= lo && k <= hi) ? 1 : 0.4, DUR.move)));
    yield* all(...out);
  }

  /** Split lo..hi after mid: the range drops a level and a gap opens between the halves. */
  *split(lo: number, mid: number, hi: number) {
    for (let k = lo; k <= hi; k++) this.depth[k]++;
    this.cuts.add(mid);
    yield* this.relayout(DUR.travel);
  }

  /**
   * Merge lo..mid and mid+1..hi back up a level: `order[k]` is the slot whose
   * cell comes k-th; cells rise one by one into their places.
   */
  *merge(lo: number, mid: number, hi: number, order: number[]) {
    const moved = order.map(s => this.cells[s]!);
    for (let k = lo; k <= hi; k++) this.depth[k]--;
    this.cuts.delete(mid);
    moved.forEach((c, k) => (this.cells[lo + k] = c));
    for (const [k, c] of moved.entries())
      yield* all(c.g.position(this.slot(lo + k), DUR.move, EASE.move), this.setCellObj(c, 'final'));
    yield* this.relayout();
    yield* all(...moved.map(c => this.setCellObj(c, 'idle')));
  }

  private *setCellObj(c: Cell, s: CellState) {
    const st = this.style(s);
    yield* all(c.box.stroke(st.stroke, DUR.quick), c.box.fill(st.fill, DUR.quick));
  }

  /** Buckets: labelled places under the row (radix, counting, bucket sort). */
  buckets(labels: string[], y = this.box.y + this.box.h - 60) {
    const w = Math.min(this.cw + 40, this.box.w / labels.length);
    const x0 = this.box.x + (this.box.w - w * labels.length) / 2 + w / 2;
    this.bucketAt = labels.map((_, b) => new Vector2(x0 + b * w, y));
    this.bucketIn = labels.map((): Cell[] => []);
    labels.forEach((l, b) => {
      this.back.add(<Txt text={l} position={this.bucketAt[b].addY(this.ch / 2 + 22)} fontFamily={face(l)} fontSize={FS.min} fill={this.T.sub} />);
      this.back.add(<Rect position={this.bucketAt[b].addY(this.ch / 2 + 2)} width={w - 16} height={3} fill={this.T.faint} />);
    });
  }

  /** Cell i drops into bucket b, on top of what is there. */
  *toBucket(i: number, b: number) {
    const c = this.cell(i);
    this.cells[i] = null;
    const at = this.bucketAt[b].addY(-this.bucketIn[b].length * (this.ch + 6));
    this.bucketIn[b].push(c);
    yield* c.g.position(at, DUR.travel, EASE.move);
  }

  /** Buckets empty back into the row, bucket by bucket, bottom first. */
  *gather() {
    const all_ = this.bucketIn.flat();
    this.bucketIn = this.bucketIn.map((): Cell[] => []);
    this.cells = all_;
    this.depth = all_.map(() => 0);
    yield* sequence(0.08, ...all_.map((c, i) => c.g.position(this.slot(i), DUR.travel, EASE.move)));
  }
}
