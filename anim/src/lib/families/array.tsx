import {spot} from '../glow';
import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic, sequence, tween} from '@motion-canvas/core';
import {fly, ring} from '../fx';
import {type Box, SPACE, UNIT, centre, tier} from '../layouts.ts';
import {DUR, EASE, arc} from '../motion.ts';
import {DIM, look, tint, type State} from '../states.ts';
import {FONT, FS, Theme} from '../theme';
import {watchEmpty} from '../checks.ts';
import {face} from '../widgets';
import type {Key} from './array-events.ts';

/**
 * The array view (meta/SPEC.md §18.4 item 5): a row of cells (or bars) with
 * indices, drawn at canonical size (UNIT.cell) times the largest size tier
 * that fits its region, centred in it. Cells are objects: a swap moves them;
 * a split copies a range one recursion level down, aligned under the
 * original slots, with a bracket under each half; a merge sends the values
 * back up in merged order; bucket trays take cells and give them back. A
 * value that is copied (write, shift, lift and drop) flies.
 *
 * Coordinates: everything inside is local (tier 1, origin at the row's
 * centre); the public points (`at`, `top`, `below`, `held`) are canvas
 * coordinates, for pointers, the badge and other views.
 */
export type CellState = Extract<State, 'idle' | 'frontier' | 'current' | 'update' | 'final' | 'path' | 'dim' | 'reject'>;

interface Cell {
  g: Node;
  box: Rect;
  txt: Txt;
  value: Key | null;
  state: CellState;
  lift: number; // px the cell stands above its slot (a pivot): kept by swaps, ends when the cell becomes final
}

export interface ArrayOptions {
  bars?: boolean; // values as bar heights (numbers only)
  indices?: boolean | number; // show indices, from 0 (default) or the number given
  levels?: number; // recursion levels a split may open below the row (merge sort)
  buckets?: string[]; // labels of bucket trays under the row (radix, counting, bucket sort)
  bucketDepth?: number; // cells a tray holds (default 3)
  lift?: boolean; // a value is held above the row (insertion sort's key): more room above
  room?: {above?: number; below?: number}; // px kept free above the cells and under the indices (default: a badge above, pointers below)
  narrow?: boolean; // narrower bucket trays (ten digit buckets in one row)
  maxTier?: number;
  label?: string; // a name for the row, set left of its first cell (the second row of a scene: S, B)
}

const PITCH = UNIT.cell + SPACE.xs; // one slot: a cell and the gap after it
const BAR_H = 4 * UNIT.cell; // the tallest bar
const IDX = 56; // an index's centre under the cell's centre

export class ArrayView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly cellLayer = (<Node />) as Node;
  private readonly back = (<Node />) as Node;
  /** cells by recursion level: rows[0] is the array itself. */
  private rows: (Cell | null)[][] = [];
  private brackets = new Map<string, Line>();
  private readonly idx: Txt[] = [];
  private tag: Txt | null = null;
  private held: Txt | null = null;
  private trays: {at: Vector2; cells: Cell[]; empty: Txt}[] = [];
  private band: Rect | null = null;
  readonly k: number; // the size tier
  readonly cw = UNIT.cell;
  readonly ch = UNIT.cell;
  private readonly n: number;
  private readonly o: ArrayOptions & {indices: number | false};
  private readonly maxV: number;

  constructor(private readonly T: Theme, values: (Key | null)[], readonly box: Box, opts: ArrayOptions = {}) {
    this.n = values.length;
    this.o = {...opts, indices: opts.indices === false ? false : typeof opts.indices === 'number' ? opts.indices : 0};
    this.maxV = Math.max(1, ...values.map(v => Math.abs(Number(v)) || 0));
    // the content's extent at tier 1, around the row's centre
    const above = (opts.bars ? BAR_H + 48 - this.ch / 2 : this.ch / 2 + (opts.lift ? 72 : 0)) + (opts.room?.above ?? 112);
    const trayH = opts.buckets ? (opts.bucketDepth ?? 3) * (this.ch + SPACE.xs) + 72 : 0;
    const below = this.ch / 2 + (this.o.indices !== false ? 48 : 0) + (opts.room?.below ?? 104) + (opts.levels ?? 0) * UNIT.level + trayH;
    const w = Math.max(this.n * PITCH + (opts.label ? 2 * PITCH : 0), (opts.buckets?.length ?? 0) * (this.cw + (opts.narrow ? 2 : 3) * SPACE.s));
    this.k = tier(box, w, above + below, `an array of ${this.n}`, opts.maxTier);
    const [cx, cy] = centre(box);
    this.root.position([cx, cy + this.k * (above - below) / 2]).scale(this.k);
    this.root.add([this.back, this.cellLayer, this.fx]);
    this.rows = [values.map((v, i) => {
      const c = this.makeCell(v);
      c.g.position(this.slot(i));
      return c;
    })];
    if (this.o.indices !== false)
      values.forEach((_, i) => {
        const t = (<Txt text={String(i + (this.o.indices as number))} position={this.slot(i).addY(IDX)} fontFamily={FONT.serif}
                       fontSize={FS.min} fill={T.sub} opacity={0} />) as Txt;
        watchEmpty(t, `index ${i}`, () => !this.rows[0][i]);
        this.idx.push(t);
        this.back.add(t);
      });
    if (opts.label) {
      this.tag = (<Txt text={opts.label} position={this.slot(0).addX(-PITCH)} fontFamily={FONT.math} fontSize={FS.body} fill={T.sub} opacity={0} />) as Txt;
      this.back.add(this.tag);
    }
    if (opts.buckets) this.makeTrays(opts.buckets, below - trayH);
  }

  get length() {
    return this.n;
  }
  /** The first index shown (0 or 1), for narration. */
  get base() {
    return this.o.indices === false ? 0 : this.o.indices;
  }
  /** The cell that holds slot i now: the deepest copy (merge sort), else the row's. */
  private cur(i: number): Cell {
    for (let d = this.rows.length - 1; d >= 0; d--) {
      const c = this.rows[d]?.[i];
      if (c) return c;
    }
    throw new Error(`array slot ${i} is empty (in a bucket)`);
  }
  values() {
    return [...Array(this.n).keys()].map(i => {
      try {
        return this.cur(i).value;
      } catch {
        return null;
      }
    });
  }
  value(i: number) {
    return this.cur(i).value;
  }
  stateOf(i: number): CellState {
    return this.cur(i).state;
  }

  /* ---------------------------------------------------------- geometry */

  /** Local centre of slot i at recursion level d. */
  private slot(i: number, d = 0) {
    return new Vector2((i - (this.n - 1) / 2) * PITCH, d * UNIT.level);
  }
  private toCanvas(p: Vector2) {
    return this.root.position().add(p.scale(this.k));
  }
  private toLocal(p: Vector2) {
    return p.sub(this.root.position()).scale(1 / this.k);
  }
  private depthOf(c: Cell) {
    return Math.round(c.g.position().y / UNIT.level);
  }
  /** Canvas centre of slot i (its current cell). */
  at(i: number) {
    return this.toCanvas(this.cur(i).g.position());
  }
  /** Canvas point on top of slot i's cell (a bar's top), where a lead or a pointer above aims. */
  top(i: number) {
    const c = this.cur(i);
    const p = c.g.position();
    return this.toCanvas(this.o.bars ? p.addY(this.ch / 2 - this.barH(c.value) - 48) : p.addY(-this.ch / 2 - 4));
  }
  /** Canvas point under slot i (under its index), where a pointer below aims. */
  below(i: number) {
    return this.toCanvas(this.slot(i).addY(this.o.indices !== false ? IDX + 22 : this.ch / 2 + 6));
  }
  /** Canvas point under the held value, where a lead aims. */
  heldAt() {
    if (!this.held) throw new Error('nothing held');
    return this.toCanvas(this.held.position().addY(-FS.body * 0.6));
  }

  private barH(v: Key | null) {
    return 24 + ((Math.abs(Number(v)) || 0) / this.maxV) * (BAR_H - 24);
  }

  /* ---------------------------------------------------------- cells */

  private makeCell(v: Key | null, s: CellState = 'idle'): Cell {
    const text = v === null ? '' : String(v);
    const L = look(this.T, s);
    const box = this.o.bars
      ? ((<Rect width={this.cw - SPACE.xs} height={this.barH(v)} offset={[0, 1]} y={this.ch / 2} radius={[8, 8, 2, 2]}
                fill={L.bar} stroke={L.stroke} lineWidth={L.width} lineDash={L.dash} />) as Rect)
      : ((<Rect width={this.cw} height={this.ch} radius={10} fill={L.fill} stroke={L.stroke} lineWidth={L.width} lineDash={L.dash} />) as Rect);
    const txt = (<Txt text={text} fontFamily={face(text)} fontSize={FS.body} fill={L.ink}
                      y={this.o.bars ? this.ch / 2 - this.barH(v) - 26 : 0} />) as Txt;
    const g = (<Node opacity={0}>{box}{txt}</Node>) as Node;
    this.cellLayer.add(g);
    return {g, box, txt, value: v, state: s, lift: 0};
  }

  private *paint(c: Cell, s: CellState, dur: number = DUR.quick) {
    const L = look(this.T, s);
    c.state = s;
    c.box.lineDash(L.dash);
    const down = s === 'final' && c.lift ? c.g.y(c.g.y() + c.lift, DUR.move, EASE.move) : undefined; // the pivot drops into its place
    if (down) c.lift = 0;
    yield* all(down,c.box.stroke(L.stroke, dur), c.box.fill(this.o.bars ? L.bar : L.fill, dur), c.box.lineWidth(L.width, dur),
               spot(c.g, L.glow, L.stroke, this.T, dur), c.txt.fill(this.o.bars ? this.T.ink : L.ink, dur));
  }

  *appear() {
    yield* sequence(DUR.stagger, ...this.rows[0].map(c => c!.g.opacity(1, DUR.move)), ...this.idx.map(t => t.opacity(1, DUR.move)), ...(this.tag ? [this.tag.opacity(1, DUR.move)] : []),
                    ...this.trays.map(t => t.empty.parent()!.opacity(1, DUR.move)));
  }

  *setCell(i: number | number[], s: CellState, dur: number = DUR.quick) {
    yield* all(...[i].flat().map(k => this.paint(this.cur(k), s, dur)));
  }

  /** Cell i stands up above its slot (a pivot chosen, kept lifted by swaps until it becomes final). */
  *raise(i: number, px = 40) {
    const c = this.cur(i);
    if (c.lift) return;
    c.lift = px;
    yield* c.g.y(c.g.y() - px, DUR.move, EASE.pop);
  }

  /** Cell i moves `dy` px (negative: up) from where it stands: a probe's lift and settle. */
  *nudge(i: number, dy: number) {
    const c = this.cur(i);
    yield* c.g.y(c.g.y() + dy, DUR.quick, EASE.pop);
  }

  /**
   * A comparison: without `ok` both cells light up and lift a little; with `ok` the answer settles
   * them (a failed test turns them to reject, dashed) and both come back down.
   */
  *compare(i: number, j: number, ok?: boolean) {
    const cs = [this.cur(i), this.cur(j)];
    const up = 16;
    if (ok === undefined) yield* all(this.setCell([i, j], 'frontier'), ...cs.map(c => c.g.y(c.g.y() - up, DUR.quick, EASE.pop)));
    else yield* all(ok === false ? this.setCell([i, j], 'reject') : undefined, ...cs.map(c => c.g.y(c.g.y() + up, DUR.move, EASE.pop)));
  }

  /** Cells i and j trade places along two arcs, one over and one under, and land with a small spring. */
  *swap(i: number, j: number, dur: number = DUR.travel) {
    if (i === j) return;
    const row = this.rows[0];
    const a = row[i]!, b = row[j]!;
    const pa = a.g.position(), pb = b.g.position();
    const ta = this.slot(j).addY(-a.lift), tb = this.slot(i).addY(-b.lift);
    const lift = Math.min(120, Math.abs(ta.x - pa.x) * 0.35) + 30;
    yield* tween(dur, x => {
      const e = easeInOutCubic(x), s = Math.sin(Math.PI * e) * lift;
      a.g.position(Vector2.lerp(pa, ta, e).addY(-s));
      b.g.position(Vector2.lerp(pb, tb, e).addY(this.o.bars ? -s * 0.4 : s));
    });
    yield* all(a.g.y(ta.y + 6, 0.07), b.g.y(tb.y + 6, 0.07));
    yield* all(a.g.y(ta.y, 0.12, EASE.pop), b.g.y(tb.y, 0.12, EASE.pop));
    [row[i], row[j]] = [b, a];
  }

  private *setText(c: Cell, v: Key | null) {
    const text = v === null ? '' : String(v);
    c.value = v;
    c.txt.text(text).fontFamily(face(text)).opacity(1);
    if (this.o.bars) yield* all(c.box.height(this.barH(v), DUR.move, EASE.move), c.txt.y(this.ch / 2 - this.barH(v) - 26, DUR.move, EASE.move));
  }

  /**
   * Cell i gives up its value (a heap's last slot after an extraction, a
   * queue's slot after a dequeue): the value fades and the cell goes `dim`,
   * an unused slot; `to` sends the value flying there first.
   */
  *vacate(i: number, to?: Vector2) {
    const c = this.cur(i);
    const text = c.value === null ? '' : String(c.value);
    if (to && text) {
      c.txt.opacity(0);
      yield* all(fly(this.fx, text, c.g.position().add(c.txt.position()), this.toLocal(to), {font: face(text), size: FS.body, color: this.T.ink}, DUR.travel),
                 this.paint(c, 'dim', DUR.move));
    } else yield* all(c.txt.opacity(0, DUR.move), this.paint(c, 'dim', DUR.move));
    c.value = null;
    c.txt.text('');
  }

  /** A new value lands in cell i, flying from `from` (a slot, or a canvas point) when given. */
  *write(i: number, v: Key, from?: number | Vector2, color = this.T.update) {
    const c = this.cur(i);
    const to = c.g.position().add(c.txt.position());
    if (from !== undefined) {
      const p = typeof from === 'number' ? this.cur(from).g.position().add(this.cur(from).txt.position()) : this.toLocal(from);
      yield* fly(this.fx, String(v), p, to, {font: face(String(v)), size: FS.body, color}, DUR.travel);
    }
    yield* all(this.setText(c, v), ring(this.fx, c.g.position(), this.cw / 2, color, DUR.travel));
  }

  /** The value of `from` moves into `to`; `from` is left empty (an insertion sort's shift). */
  *shift(from: number, to: number) {
    const c = this.cur(from);
    const v = c.value!;
    c.txt.opacity(0);
    yield* this.write(to, v, from, this.T.ink);
    c.value = null;
    c.txt.text('');
  }

  /** Lift cell i's value above the row (a key held aside); the cell is left empty. */
  *lift(i: number, color = this.T.current) {
    const c = this.cur(i);
    const p = c.g.position().add(c.txt.position());
    const v = String(c.value);
    this.held = (<Txt text={v} position={p} fontFamily={face(v)} fontSize={FS.body} fill={color} shadowColor={color} shadowBlur={this.T.glow} />) as Txt;
    this.fx.add(this.held);
    c.txt.opacity(0);
    yield* this.held.position(p.addY(-this.ch - SPACE.s), DUR.travel, EASE.move);
    c.value = null;
    c.txt.text('');
  }

  /** The held value glides over to slot i and drops in. */
  *drop(i: number) {
    const h = this.held;
    if (!h) throw new Error('drop() without lift()');
    const c = this.cur(i);
    const to = c.g.position();
    yield* h.position(new Vector2(to.x, h.position().y), DUR.travel, EASE.move);
    yield* h.position(to, DUR.move, EASE.move);
    h.remove();
    this.held = null;
    yield* this.setText(c, h.text());
  }

  /** Mark slots lo..hi as the range in play (a band behind them, the others dimmed); lo > hi clears it. */
  *range(lo: number, hi: number, color = this.T.frontier) {
    const old = this.band;
    this.band = null;
    const out: ThreadGenerator[] = [];
    if (old) out.push((function* () {
      yield* old.opacity(0, DUR.quick);
      old.remove();
    })());
    if (lo <= hi) {
      const a = this.slot(lo), b = this.slot(hi);
      this.band = (<Rect position={[(a.x + b.x) / 2, a.y]} width={b.x - a.x + this.cw + SPACE.m} height={this.ch + SPACE.m} radius={16}
                         fill={tint(color, 0.08)} stroke={tint(color, 0.6)} lineWidth={2} opacity={0} />) as Rect;
      this.back.add(this.band);
      out.push(this.band.opacity(1, DUR.move));
    }
    out.push(...this.rows[0].map((c, k) => c?.g.opacity(lo > hi || (k >= lo && k <= hi) ? 1 : DIM, DUR.move)));
    yield* all(...out);
  }

  /* ---------------------------------------------------------- recursion levels */

  /** A bracket under slots lo..hi of level d. */
  private bracket(lo: number, hi: number, d: number) {
    const a = this.slot(lo, d), b = this.slot(hi, d);
    const y = a.y + this.ch / 2 + SPACE.xs, x0 = a.x - this.cw / 2 + 4, x1 = b.x + this.cw / 2 - 4;
    const l = (<Line points={[[x0, y], [x0, y + 12], [x1, y + 12], [x1, y]]} stroke={this.T.sub} lineWidth={3} lineJoin="round"
                     end={0} />) as Line;
    this.back.add(l);
    this.brackets.set(`${d}:${lo}`, l);
    return l.end(1, DUR.move, EASE.move);
  }
  private *unbracket(lo: number, d: number) {
    const l = this.brackets.get(`${d}:${lo}`);
    if (!l) return;
    this.brackets.delete(`${d}:${lo}`);
    yield* l.opacity(0, DUR.quick);
    l.remove();
  }

  /**
   * Split lo..hi after mid: copies of the range drop one level, each to the
   * slot under its original, the halves bracketed; the range above dims
   * (it waits for the merge).
   */
  *split(lo: number, mid: number, hi: number) {
    if (!this.o.levels) throw new Error('split(): give the view `levels`');
    const d = this.depthOf(this.cur(lo)) + 1;
    if (d > this.o.levels) throw new Error(`split(): level ${d} is more than the view's ${this.o.levels}`);
    const row = (this.rows[d] ??= Array(this.n).fill(null));
    const born: Cell[] = [];
    for (let i = lo; i <= hi; i++) {
      const p = this.cur(i);
      const c = this.makeCell(p.value);
      c.g.position(p.g.position()).opacity(1);
      row[i] = c;
      born.push(c);
    }
    const parents = born.map((_, k) => this.rows[d - 1][lo + k]!);
    yield* all(...parents.map(p => this.paint(p, 'dim', DUR.move)),
               sequence(DUR.stagger, ...born.map((c, k) => c.g.position(this.slot(lo + k, d), DUR.travel, EASE.move))));
    yield* all(this.bracket(lo, mid, d), this.bracket(mid + 1, hi, d));
  }

  /**
   * One step of a merge: the value of slot `from` (a level down) rises into
   * slot `to` of the level above, which is that value's place now.
   */
  *take(from: number, to: number) {
    const d = this.depthOf(this.cur(from));
    if (d === 0) throw new Error('take(): nothing was split here');
    const src = this.rows[d][from]!, dst = this.rows[d - 1][to]!;
    const v = src.value!;
    yield* all(this.paint(src, 'current', DUR.quick),
               fly(this.fx, String(v), src.g.position(), dst.g.position(), {font: face(String(v)), size: FS.body, color: this.T.update}, DUR.move));
    yield* all(this.setText(dst, v), this.paint(dst, 'final', DUR.quick), this.paint(src, 'dim', DUR.quick));
  }

  /** The merge of lo..mid and mid+1..hi is complete: the level below fades, its brackets go, the merged values settle. */
  *merged(lo: number, mid: number, hi: number) {
    const d = this.depthOf(this.cur(lo));
    if (d === 0) throw new Error('merged(): nothing was split here');
    const kids = this.rows[d], up = this.rows[d - 1];
    const gone = kids.slice(lo, hi + 1);
    yield* all(...gone.map(c => c!.g.opacity(0, DUR.move)), this.unbracket(lo, d), this.unbracket(mid + 1, d));
    for (let i = lo; i <= hi; i++) {
      kids[i]!.g.remove();
      kids[i] = null;
    }
    yield* all(...up.slice(lo, hi + 1).map(c => this.paint(c!, 'idle', DUR.move)));
  }

  /**
   * Merge lo..mid and mid+1..hi into the level above: `order[k]` is the slot
   * whose value comes k-th; each value rises into its place in turn, then
   * the level below fades and its brackets go.
   */
  *merge(lo: number, mid: number, hi: number, order: number[]) {
    for (const [k, s] of order.entries()) yield* this.take(s, lo + k);
    yield* this.merged(lo, mid, hi);
  }

  /* ---------------------------------------------------------- buckets */

  private makeTrays(labels: string[], top: number) {
    const w = this.cw + (this.o.narrow ? SPACE.s : 2 * SPACE.s), pitch = w + (this.o.narrow ? SPACE.s : SPACE.s);
    const depth = this.o.bucketDepth ?? 3, h = depth * (this.ch + SPACE.xs) + SPACE.xs;
    labels.forEach((l, b) => {
      const x = (b - (labels.length - 1) / 2) * pitch, y0 = top + SPACE.m;
      const empty = (<Txt text="∅" position={[x, y0 + h - this.ch / 2 - SPACE.xs]} fontFamily={FONT.serif} fontSize={FS.body} fill={this.T.sub} />) as Txt;
      const g = (
        <Node opacity={0}>
          <Line points={[[x - w / 2, y0], [x - w / 2, y0 + h], [x + w / 2, y0 + h], [x + w / 2, y0]]} stroke={this.T.sub} lineWidth={3}
                lineJoin="round" />
          <Txt text={l} position={[x, y0 + h + 28]} fontFamily={face(l)} fontSize={FS.min} fill={this.T.sub} />
          {empty}
        </Node>
      ) as Node;
      this.back.add(g);
      const tray = this.trays.length;
      watchEmpty(empty, `the ∅ of bucket ${l}`, () => this.trays[tray].cells.length > 0);
      watchEmpty(g, `bucket ${l}`, () => !this.trays[tray].cells.length && empty.opacity() < 0.5);
      this.trays.push({at: new Vector2(x, y0 + h - SPACE.xs - this.ch / 2), cells: [], empty});
    });
  }

  /** Cell i drops into tray b, on top of what is there; its slot's index fades. */
  *toBucket(i: number, b: number) {
    const c = this.rows[0][i];
    if (!c) throw new Error(`array slot ${i} is already in a bucket`);
    this.rows[0][i] = null;
    const t = this.trays[b];
    const at = t.at.addY(-t.cells.length * (this.ch + SPACE.xs));
    t.cells.push(c);
    yield* all(arc(c.g.position(), at, p => c.g.position(p), DUR.travel), t.empty.opacity(0, DUR.quick), this.idx[i]?.opacity(0, DUR.move));
  }

  /** Bucket b is reordered in place (its own sort): `order[k]` is the place, counted from the bottom, of the cell that ends k-th. */
  *sortTray(b: number, order: number[]) {
    const t = this.trays[b];
    const old = t.cells;
    t.cells = order.map(k => old[k]);
    const at = (k: number) => t.at.addY(-k * (this.ch + SPACE.xs));
    yield* all(...t.cells.map((c, k) => arc(c.g.position(), at(k), p => c.g.position(p), DUR.travel)));
  }

  /** Trays empty back into the row in tray order, bottom first; empty trays show ∅ again. */
  *gather() {
    const cells = this.trays.flatMap(t => t.cells);
    for (const t of this.trays) t.cells = [];
    this.rows[0] = cells;
    yield* all(
      sequence(DUR.stagger * 2.5, ...cells.map((c, i) => all(arc(c.g.position(), this.slot(i), p => c.g.position(p), DUR.travel), this.idx[i]?.opacity(1, DUR.move)))),
      ...this.trays.map(t => t.empty.opacity(1, DUR.move)),
    );
  }
}
