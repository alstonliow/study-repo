import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {Vector2, all, tween} from '@motion-canvas/core';
import {watchEmpty} from '../checks.ts';
import {fly, ring, roll} from '../fx';
import {spot} from '../glow';
import {type Box, SPACE, UNIT, centre, tier} from '../layouts.ts';
import {DUR, EASE, arc, spring} from '../motion.ts';
import {inkOf, look, type State} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';
import {face} from '../widgets';
import type {End, Key} from './seq-events.ts';

/**
 * The sequence views (meta/SPEC.md §18.4 item 6).
 *
 * SeqView: a stack (a column on a floor, `dir: 'up'`), a queue or a deque (a
 * row, `dir: 'right'`, centred). Items are cells that arrive along an arc
 * from outside the end they join and leave the same way; the others glide
 * to close the gap. The ends are named by markers that glide with them: top
 * (over a stack), front and back (under a row). Empty, it shows ∅.
 *
 * RingView: a queue in a circular buffer: the slots on a circle, indices
 * inside, head and tail outside, pointing in; they move round the circle,
 * and wrapping from the last slot to slot 0 is just one more step round.
 */
interface Item {
  g: Node;
  box: Rect;
  txt: Txt;
  value: Key;
}

const C = UNIT.cell;
const PITCH = C + SPACE.s;

/** A cell holding a value, in a state. */
function cell(T: Theme, v: Key | null, s: State) {
  const L = look(T, s);
  const box = (<Rect width={C} height={C} radius={10} fill={L.fill} stroke={L.stroke} lineWidth={L.width} lineDash={L.dash} />) as Rect;
  const text = v === null ? '' : String(v);
  const txt = (<Txt text={text} fontFamily={face(text)} fontSize={FS.body} fill={L.ink} />) as Txt;
  return {box, txt};
}
function* paint(T: Theme, g: Node, box: Rect, txt: Txt, s: State, dur: number = DUR.quick) {
  const L = look(T, s);
  box.lineDash(L.dash);
  yield* all(box.stroke(L.stroke, dur), box.fill(L.fill, dur), box.lineWidth(L.width, dur), txt.fill(L.ink, dur), spot(g, L.glow, L.stroke, T, dur));
}

/** An end marker: a name and a short arrow to the item it names. */
class Marker {
  readonly g: Node;
  constructor(T: Theme, name: string, side: 'above' | 'below', lane = 0) {
    const s = side === 'below' ? 1 : -1, len = 40 + lane * 52;
    const color = inkOf(T, 'frontier');
    this.g = (<Node opacity={0}>
      <Line points={[[0, s * (6 + len)], [0, s * 6]]} stroke={color} lineWidth={4} endArrow arrowSize={12} lineCap="round" />
      <Txt text={name} y={s * (6 + len + 22)} fontFamily={face(name)} fontSize={FS.label} fill={color} />
    </Node>) as Node;
  }
}

export class SeqView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly layer = (<Node />) as Node;
  private readonly items: Item[] = [];
  private readonly empty: Txt;
  private readonly marks: Partial<Record<End, Marker>> = {};
  readonly k: number;

  constructor(readonly T: Theme, readonly box: Box, private readonly o: {dir: 'up' | 'right'; cap: number; ends?: Partial<Record<End, string>>; maxTier?: number}) {
    const up = o.dir === 'up';
    const w = up ? C + 2 * PITCH + 2 * SPACE.l : (o.cap + 2) * PITCH;
    const h = up ? o.cap * PITCH + 124 : C + 2 * 130;
    this.k = tier(box, w, h, `a ${up ? 'stack' : 'row'} of ${o.cap}`, o.maxTier ?? 1.25);
    const [cx, cy] = centre(box);
    this.root.position([cx, cy + (up ? 0 : -24 * this.k)]).scale(this.k);
    const parts: Node[] = [];
    if (up) {
      const y = this.floorY;
      parts.push((<Line points={[[-C / 2 - SPACE.m, y], [C / 2 + SPACE.m, y]]} stroke={T.sub} lineWidth={4} lineCap="round" />) as Line);
    }
    this.empty = (<Txt text="∅" y={up ? this.floorY - C / 2 - SPACE.xs : 0} fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} opacity={0} />) as Txt;
    parts.push(this.empty);
    this.root.add([...parts, this.layer, this.fx]);
    watchEmpty(this.layer, `the ${up ? 'stack' : 'row'}`, () => !this.items.length && this.empty.opacity() < 0.5);
    const ends = o.ends ?? (up ? {back: 'top'} : {front: 'front', back: 'back'});
    for (const [end, name] of Object.entries(ends) as [End, string][]) {
      const m = new Marker(T, name, up ? 'above' : 'below');
      this.marks[end] = m;
      this.root.add(m.g);
    }
  }

  private get floorY() {
    return (this.o.cap * PITCH) / 2 + 20 + 40;
  }
  get size() {
    return this.items.length;
  }
  values() {
    return this.items.map(i => i.value);
  }
  /** Local centre of item k when there are n. */
  private place(k: number, n: number) {
    return this.o.dir === 'up' ? new Vector2(0, this.floorY - SPACE.xs - C / 2 - k * PITCH) : new Vector2((k - (n - 1) / 2) * PITCH, 0);
  }
  /** Where items come from and go to at an end: beside the column, or past the row's end. */
  private outside(end: End, n: number) {
    if (this.o.dir === 'up') return this.place(n, n + 1).add(new Vector2(PITCH + SPACE.l, -C));
    const p = this.place(end === 'back' ? n : -1, n);
    return p.add(new Vector2(end === 'back' ? PITCH : -PITCH, -C - SPACE.m));
  }
  private toCanvas(p: Vector2) {
    return this.root.position().add(p.scale(this.k));
  }
  /** Canvas centre of item k. */
  at(k: number) {
    return this.toCanvas(this.items[k].g.position());
  }

  *appear() {
    yield* all(this.empty.opacity(this.items.length ? 0 : 1, DUR.move));
  }

  /** The end markers glide to the ends (and hide when the structure is empty). */
  private *aim(n: number) {
    const up = this.o.dir === 'up';
    yield* all(...(Object.entries(this.marks) as [End, Marker][]).map(([end, m]) => {
      if (!n) return m.g.opacity(0, DUR.quick);
      const k = end === 'back' ? n - 1 : 0;
      // a row of one item: the two markers part sideways
      const p = this.place(k, n).addY(up ? -C / 2 : C / 2).addX(!up && n === 1 && Object.keys(this.marks).length > 1 ? (end === 'front' ? -44 : 44) : 0);
      if (m.g.opacity() >= 0.5) return m.g.position(p, DUR.move, EASE.move);
      m.g.position(p);
      return m.g.opacity(1, DUR.move);
    }));
  }

  /** Close ranks: every item to its place for the current count. */
  private *settle(dur: number = DUR.move) {
    const n = this.items.length;
    yield* all(...this.items.map((it, k) => it.g.position(this.place(k, n), dur, EASE.move)), this.aim(n));
  }

  /** A value joins at an end: it flies in along an arc and lands with a spring; the others make room. */
  *push(end: End, v: Key) {
    const n = this.items.length;
    const {box, txt} = cell(this.T, v, 'update');
    const g = (<Node position={this.outside(end, n)} opacity={0}>{box}{txt}</Node>) as Node;
    this.layer.add(g);
    const it = {g, box, txt, value: v};
    if (end === 'back') this.items.push(it);
    else this.items.unshift(it);
    const k = end === 'back' ? n : 0;
    const to = this.place(k, n + 1);
    yield* all(
      this.empty.opacity(0, DUR.quick),
      g.opacity(1, DUR.quick),
      arc(g.position(), to, p => g.position(p), DUR.travel),
      ...this.items.filter(x => x !== it).map(x => x.g.position(this.place(this.items.indexOf(x), n + 1), DUR.travel, EASE.move)),
      this.aim(n + 1),
    );
    yield* all(spring(s => g.scale(1 + 0.12 * (1 - s)), DUR.move), ring(this.fx, to, C / 2, this.T.update, DUR.move));
    yield* paint(this.T, g, box, txt, 'idle', DUR.move);
  }

  /** The value at an end leaves: it lights, flies out the way it came, and the rest close ranks. */
  *pop(end: End) {
    const it = end === 'back' ? this.items.pop() : this.items.shift();
    if (!it) throw new Error('pop from an empty sequence');
    const n = this.items.length;
    yield* paint(this.T, it.g, it.box, it.txt, 'current', DUR.quick);
    yield* all(
      arc(it.g.position(), this.outside(end, n), p => it.g.position(p), DUR.travel),
      it.g.opacity(0, DUR.travel),
      this.settle(DUR.travel),
    );
    it.g.remove();
    if (!n) yield* this.empty.opacity(1, DUR.move);
    return it.value;
  }

  /** The value at an end is looked at, not taken. */
  *peek(end: End) {
    const it = end === 'back' ? this.items[this.items.length - 1] : this.items[0];
    if (!it) return;
    yield* all(paint(this.T, it.g, it.box, it.txt, 'current'), ring(this.fx, it.g.position(), C / 2, this.T.current, DUR.move));
    yield* paint(this.T, it.g, it.box, it.txt, 'idle', DUR.move);
  }

  /** Start with items already in place. */
  *fill(vs: Key[]) {
    for (const v of vs) {
      const {box, txt} = cell(this.T, v, 'idle');
      const g = (<Node opacity={0}>{box}{txt}</Node>) as Node;
      this.layer.add(g);
      this.items.push({g, box, txt, value: v});
    }
    this.items.forEach((it, k) => it.g.position(this.place(k, vs.length)));
    yield* all(this.empty.opacity(vs.length ? 0 : 1, DUR.move), ...this.items.map(it => it.g.opacity(1, DUR.move)), this.aim(vs.length));
  }
}

/* ------------------------------------------------------------------ */

export class RingView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly slots: {g: Node; box: Rect; txt: Txt; value: Key | null}[] = [];
  private readonly heads: Record<'head' | 'tail', {g: Node; line: Line; txt: Txt; at: number; lane: number}>;
  readonly R: number;
  readonly k: number;

  /** `names`: what the two markers are called (default head and tail); a ring of more than 8 slots packs its cells closer. */
  constructor(readonly T: Theme, readonly box: Box, readonly cap: number, o: {maxTier?: number; names?: {head?: string; tail?: string}} = {}) {
    this.R = Math.max(cap <= 6 ? 176 : 128, Math.ceil((cap * (C + (cap > 8 ? SPACE.s : SPACE.xl))) / (2 * Math.PI) / 8) * 8);
    // a slot, its marker arrow, a second lane, the name beyond (a name is wider than it is tall)
    const out = this.R + C / 2 + 8 + 28 + 40 + 16;
    this.k = tier(box, 2 * (out + 32), 2 * (out + 18), `a circular buffer of ${cap}`, o.maxTier ?? 1.25);
    const [cx, cy] = centre(box);
    this.root.position([cx, cy]).scale(this.k);
    const back = (<Node />) as Node;
    this.root.add([back, this.fx]);
    for (let i = 0; i < cap; i++) {
      const {box, txt} = cell(T, null, 'dim');
      const idx = (<Txt text={String(i)} position={this.polar(i, this.R - C / 2 - 34)} fontFamily={FONT.serif} fontSize={FS.min} fill={T.sub} />) as Txt;
      const g = (<Node position={this.polar(i, this.R)} opacity={0}>{box}{txt}</Node>) as Node;
      back.add([idx, g]);
      this.slots.push({g, box, txt, value: null});
      watchEmpty(idx, `index ${i}`, () => g.opacity() < 0.5);
    }
    const mk = (name: 'head' | 'tail', s: State) => {
      const color = inkOf(T, s);
      const line = (<Line points={[[0, 0], [0, 0]]} stroke={color} lineWidth={4} endArrow arrowSize={12} lineCap="round" />) as Line;
      const label = o.names?.[name] ?? name;
      const txt = (<Txt text={label} fontFamily={FONT.serif} fontSize={FS.label} fill={color} />) as Txt;
      const g = (<Node opacity={0}>{line}{txt}</Node>) as Node;
      this.root.add(g);
      return {g, line, txt, at: 0, lane: 0};
    };
    this.heads = {head: mk('head', 'current'), tail: mk('tail', 'frontier')};
  }

  /** Slot i's angle: slot 0 on top, clockwise. */
  private angle(i: number) {
    return -Math.PI / 2 + (2 * Math.PI * i) / this.cap;
  }
  private polar(i: number, r: number) {
    const a = this.angle(i);
    return new Vector2(Math.cos(a) * r, Math.sin(a) * r);
  }
  /** Canvas centre of slot i. */
  at(i: number) {
    return this.root.position().add(this.polar(i, this.R).scale(this.k));
  }
  private toLocal(p: Vector2) {
    return p.sub(this.root.position()).scale(1 / this.k);
  }

  *appear() {
    yield* all(...this.slots.map((s, i) => s.g.opacity(1, DUR.move + i * DUR.stagger * 0.5)));
  }

  /** Place a marker at angle position x (a slot index, fractional while it moves) in a lane. */
  private put(m: {line: Line; txt: Txt}, x: number, lane: number) {
    const a = -Math.PI / 2 + (2 * Math.PI * x) / this.cap, u = new Vector2(Math.cos(a), Math.sin(a));
    const r0 = this.R + C / 2 + 8, r1 = r0 + 28 + lane * 40;
    m.line.points([u.scale(r1), u.scale(r0)]);
    // the name beyond the arrow, pushed out by its own half-width along the ray
    m.txt.position(u.scale(r1 + 16 + Math.abs(u.x) * m.txt.width() / 2 + Math.abs(u.y) * 4));
  }

  /** head and tail glide round to their slots (the short way: back for a push_front or a pop_back); on one slot, tail goes a lane further out. */
  *aim(head: number, tail: number, dur: number = DUR.travel) {
    const lanes = {head: 0, tail: head === tail ? 1 : 0};
    yield* all(...(['head', 'tail'] as const).map(n => {
      const m = this.heads[n], to = n === 'head' ? head : tail, lane = lanes[n];
      if (m.g.opacity() < 0.5) {
        m.at = to;
        m.lane = lane;
        this.put(m, to, lane);
        return m.g.opacity(1, DUR.move);
      }
      const from = m.at, l0 = m.lane;
      let d = (((to - from) % this.cap) + this.cap) % this.cap;
      if (d > this.cap / 2) d -= this.cap;
      m.at = to;
      m.lane = lane;
      return tween(dur, x => {
        const e = EASE.move(x);
        this.put(m, from + d * e, l0 + (lane - l0) * e);
      });
    }));
  }

  /** A value lands in slot i. */
  *write(i: number, v: Key, from?: Vector2) {
    const s = this.slots[i];
    s.value = v;
    if (from) {
      s.txt.opacity(0);
      yield* fly(this.fx, String(v), this.toLocal(from), s.g.position(), {font: face(String(v)), size: FS.body, color: this.T.update}, DUR.travel);
      s.txt.opacity(1);
    }
    s.txt.text(String(v)).fontFamily(face(String(v)));
    yield* all(paint(this.T, s.g, s.box, s.txt, 'update', DUR.move), ring(this.fx, s.g.position(), C / 2, this.T.update, DUR.move));
  }
  /** Slot i is emptied (its value has been taken). */
  *vacate(i: number, to?: Vector2) {
    const s = this.slots[i];
    const text = s.value === null ? '' : String(s.value);
    s.value = null;
    if (to && text) {
      s.txt.opacity(0);
      yield* all(fly(this.fx, text, s.g.position(), this.toLocal(to), {font: face(text), size: FS.body, color: this.T.ink}, DUR.travel),
                 paint(this.T, s.g, s.box, s.txt, 'dim', DUR.move));
    } else yield* all(s.txt.opacity(0, DUR.move), paint(this.T, s.g, s.box, s.txt, 'dim', DUR.move));
    s.txt.text('').opacity(1);
  }
  *setSlot(i: number | number[], st: State) {
    yield* all(...[i].flat().map(k => paint(this.T, this.slots[k].g, this.slots[k].box, this.slots[k].txt, st)));
  }
  values() {
    return this.slots.map(s => s.value);
  }
}

/* ------------------------------------------------------------------ */

/**
 * The register and the index arithmetic beside a ring: `x`, the value that
 * goes in or comes out (a cell the ring's values fly to and from), and rows
 * that show the formula of the step with its numbers: free = (head + n) mod m
 * over = (6 + 5) mod 12 = 11. The row in use is lit, the others rest.
 */
export class ExprView {
  readonly root = (<Node />) as Node;
  private readonly xBox: Rect;
  private readonly xTxt: Txt;
  private readonly rows: {label: Txt; value: Txt}[] = [];
  private readonly centre: Vector2;

  constructor(readonly T: Theme, readonly box: Box, o: {rows: [string, string][]; reg?: string}) {
    const [cx, cy] = centre(box);
    this.centre = new Vector2(cx, cy);
    const ROW = 104, top = cy - ((o.rows.length * ROW + C + 56) / 2);
    const L = look(T, 'idle');
    const regY = top + C / 2;
    const name = o.reg ?? 'x';
    this.xBox = (<Rect position={[cx + 40, regY]} width={C} height={C} radius={10} stroke={L.stroke} lineWidth={L.width} lineDash={L.dash} opacity={0} />) as Rect;
    this.xTxt = (<Txt position={[cx + 40, regY]} text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
    const nameT = (<Txt text={name} position={[cx - 40, regY]} fontFamily={face(name)} fontSize={FS.big} fill={T.sub} />) as Txt;
    const eq = (<Txt text="=" position={[cx, regY]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} />) as Txt;
    this.root.add([nameT, eq, this.xBox, this.xTxt]);
    for (let r = 0; r < o.rows.length; r++) {
      const y = top + C + 56 + r * ROW;
      const label = (<Txt text={o.rows[r][0]} position={[cx, y]} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} />) as Txt;
      const value = (<Txt text={o.rows[r][1]} position={[cx, y + 44]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} opacity={0.45} />) as Txt;
      this.rows.push({label, value});
      this.root.add([label, value]);
      watchEmpty(label, `row ${r}`, () => !label.text());
    }
    watchEmpty(this.xBox, 'the register', () => this.xBox.opacity() < 0.5);
  }

  /** Canvas centre of the register's cell. */
  regAt() {
    return this.xBox.position();
  }
  *appear() {
    yield* this.xBox.opacity(1, DUR.move);
  }
  /** The register takes a value (it pops in), or empties. */
  *setReg(v: Key | null, flown = false) {
    const text = v === null ? '' : String(v);
    this.xTxt.fontFamily(face(text));
    if (flown || v === null) {
      this.xTxt.text(text);
      yield* paint(this.T, this.xBox, this.xBox, this.xTxt, v === null ? 'idle' : 'update', DUR.quick);
      return;
    }
    this.xTxt.text(text).opacity(0);
    yield* all(this.xTxt.opacity(1, DUR.move), spring(s => this.xTxt.scale(1 + 0.25 * (1 - s)), DUR.move), paint(this.T, this.xBox, this.xBox, this.xTxt, 'update', DUR.move));
  }
  /** Calm the register's look after its value has been used. */
  *rest() {
    yield* paint(this.T, this.xBox, this.xBox, this.xTxt, 'idle', DUR.move);
  }
  /** Show a row: its formula and its numbers; the others rest. */
  *row(i: number, label: string, value: string) {
    const r = this.rows[i];
    yield* all(roll(r.label, label, this.T.sub, DUR.move), roll(r.value, value, this.T.ink, DUR.move));
    this.rows.forEach((o, k) => o.value.opacity(k === i ? 1 : 0.45));
  }
}
