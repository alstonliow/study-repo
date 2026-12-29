import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {Vector2, all, easeOutCubic} from '@motion-canvas/core';
import {forget, roll, shake, strike} from './fx';
import {DUR, EASE} from './motion.ts';
import {LABEL_R, type Box} from './layouts.ts';
import {watchEmpty} from './checks.ts';
import {DASH, WIDTH, tint} from './states.ts';
import {FONT, FS, Theme} from './theme';

/**
 * Panels every family shares (meta/SPEC.md §18.4 item 6): the variables
 * panel, named pointers and the comparison badge. Each has a `root` to add
 * to the scene; all positions are canvas coordinates.
 */

/** Names (i, key, lo) are maths, in italic; numbers and symbols stay upright. */
export const face = (text: string) => (/^[A-Za-z][A-Za-z0-9']*$/.test(text) ? FONT.math : FONT.serif);

/* ------------------------------------------------------------------ */
/* Variables: i = 3   key = 7, in the layout's dock; values roll        */
/* ------------------------------------------------------------------ */

interface Var {
  box: Node;
  value: Txt;
  flash: Rect;
  old?: Node; // the value it replaced, struck through (history)
}

/**
 * The variables dock: a row of `name = value`, left to right in the order
 * the variables are first set (or `declare`d). A variable is shown only once
 * it has a value, so the dock is never a row of empty names.
 */
export class VarsPanel {
  readonly root: Node;
  private readonly V = new Map<string, Var>();
  private readonly slot: number;
  private readonly history: boolean;

  /** `history`: the replaced value stays beside the new one, struck through. */
  constructor(private readonly T: Theme, private readonly box: Box, o: {slot?: number; history?: boolean} = {}) {
    this.root = (<Node position={[box.x, box.y + box.h / 2]} />) as Node;
    this.slot = o.slot ?? (o.history ? 288 : 216);
    this.history = !!o.history;
  }

  /** Fix the order of variables before any is set. */
  declare(...names: string[]) {
    for (const n of names) this.make(n);
    return this;
  }

  private make(n: string): Var {
    const have = this.V.get(n);
    if (have) return have;
    const T = this.T, fs = FS.body, k = this.V.size;
    if ((k + 1) * this.slot > this.box.w) throw new Error(`variables dock: no room for ${n}`);
    const nameW = fs * 0.55 * n.length;
    const value = (<Txt text="" x={nameW + 50} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={fs} fill={T.ink} />) as Txt;
    const flash = (<Rect x={() => nameW + 42 + value.width() / 2} width={() => value.width() + 20} height={fs + 14} radius={8}
                         fill={tint(T.update, 0.3)} opacity={0} />) as Rect;
    const box = (
      <Node x={k * this.slot} opacity={0}>
        {flash}
        <Txt text={n} offset={[-1, 0]} fontFamily={face(n)} fontSize={fs} fill={T.sub} />
        <Txt text="=" x={nameW + 12} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={fs} fill={T.sub} />
        {value}
      </Node>
    ) as Node;
    this.root.add(box);
    watchEmpty(box, `the variable ${n}`, () => !value.text());
    const v = {box, value, flash};
    this.V.set(n, v);
    return v;
  }

  /** Set a variable: it appears the first time, then its value rolls and flashes. */
  *set(name: string, value: string | number, color?: string) {
    const v = this.make(name);
    const text = String(value).replace(/^-/, '−');
    v.value.fontFamily(face(text));
    if (v.box.opacity() < 1) {
      v.value.text(text);
      v.value.fill(color ?? this.T.ink);
      yield* v.box.opacity(1, DUR.quick);
      return;
    }
    if (this.history && v.value.text() !== text) {
      const dx = Math.max(v.value.width(), FS.body * 0.55 * text.length) + 24;
      yield* forget(v.old);
      v.old = yield* strike(v.box, v.value, this.T.sub, dx);
    }
    v.flash.opacity(1);
    yield* all(roll(v.value, text, color ?? this.T.ink, DUR.move), v.flash.opacity(0, DUR.read, easeOutCubic));
  }

  *hide(name: string) {
    const v = this.V.get(name);
    if (v) yield* v.box.opacity(0, DUR.quick);
  }
}

/* ------------------------------------------------------------------ */
/* Pointers: named arrows (i, lo, mid, pivot) that glide                */
/* ------------------------------------------------------------------ */

interface Ptr {
  root: Node;
  label: Txt;
  arrow: Line;
  key: string;
  side: 'above' | 'below';
  at: Vector2;
}

export class Pointers {
  readonly root = (<Node />) as Node;
  private readonly P = new Map<string, Ptr>();
  private readonly order: string[] = [];

  constructor(private readonly T: Theme, private readonly o: {length?: number; lane?: number} = {}) {}

  /** Declare a pointer; it stays hidden until it first points somewhere. */
  add(name: string, color = this.T.current, side: 'above' | 'below' = 'below') {
    const label = (<Txt text={name} fontFamily={face(name)} fontSize={FS.label} fill={color} />) as Txt;
    const arrow = (<Line points={[[0, 0], [0, 0]]} stroke={color} lineWidth={4} endArrow arrowSize={14} lineCap="round" />) as Line;
    const root = (<Node opacity={0}>{arrow}{label}</Node>) as Node;
    this.root.add(root);
    this.P.set(name, {root, label, arrow, key: '', side, at: new Vector2(0, 0)});
    this.order.push(name);
    return this;
  }

  /** Lanes: pointers aimed at the same target stack outwards in the order they were added. */
  private lane(name: string) {
    const p = this.P.get(name)!;
    return this.order.filter(n => n !== name && this.P.get(n)!.root.opacity() > 0 && this.P.get(n)!.key === p.key && this.P.get(n)!.side === p.side)
      .filter(n => this.order.indexOf(n) < this.order.indexOf(name)).length;
  }

  private geometry(name: string) {
    const p = this.P.get(name)!;
    const s = p.side === 'below' ? 1 : -1;
    const len = (this.o.length ?? 46) + this.lane(name) * (this.o.lane ?? 44);
    return {tip: p.at.addY(s * 6), tail: p.at.addY(s * (6 + len)), label: p.at.addY(s * (6 + len + 22))};
  }

  /**
   * Aim `name` at the point `at` (an edge of the target: a cell's bottom for a
   * pointer below). `key` names the target, so pointers on one target stack.
   */
  *to(name: string, at: [number, number] | Vector2, key?: string, dur = DUR.move) {
    const p = this.P.get(name);
    if (!p) throw new Error(`no pointer ${name}`);
    const first = p.root.opacity() === 0;
    const before = this.order.filter(n => n !== name && this.P.get(n)!.key === p.key);
    p.at = new Vector2(at);
    p.key = key ?? `${p.at.x},${p.at.y}`;
    const after = this.order.filter(n => n !== name && this.P.get(n)!.key === p.key);
    if (first) p.root.opacity(0.001);
    const moves = [name, ...before, ...after].map(n => {
      const q = this.P.get(n)!, g = this.geometry(n);
      if (n === name && first) {
        q.arrow.points([g.tail, g.tip]);
        q.label.position(g.label);
        return q.root.opacity(1, DUR.quick);
      }
      return all(q.arrow.points([g.tail, g.tip], dur, EASE.move), q.label.position(g.label, dur, EASE.move));
    });
    yield* all(...moves);
  }

  *hide(name: string) {
    const p = this.P.get(name)!;
    yield* p.root.opacity(0, DUR.quick);
    p.key = '';
  }
}

/* ------------------------------------------------------------------ */
/* Comparison badge: drawn from its two operands, then ✓ or ✗           */
/* ------------------------------------------------------------------ */

/**
 * A comparison `lhs op rhs` in a pill, joined by two thin leads to the
 * operands it compares (points on their edges). The answer turns the pill
 * and its leads green with a drawn ✓ (thick border), or red with a ✗
 * (dashed border) and a shake: the verdict reads without colour too.
 */
export class CompareBadge {
  readonly root: Node;
  private readonly pill: Rect;
  private readonly text: Txt;
  private readonly glyph: Rect;
  private readonly mark: Line[] = [];
  private readonly leads: Line[];
  private ends: [Vector2, Vector2 | null] = [Vector2.zero, null];

  constructor(private readonly T: Theme) {
    const c = T.frontier;
    this.text = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
    this.glyph = (<Rect width={0} height={32} opacity={0} clip />) as Rect;
    this.pill = (<Rect layout alignItems="center" gap={0} padding={[8, 24]} radius={32} stroke={c} lineWidth={WIDTH.mid}
                       fill={tint(c, 0.12)}>{this.text}{this.glyph}</Rect>) as Rect;
    this.leads = [0, 1].map(k => (
      <Line points={() => this.lead(k)} stroke={c} lineWidth={2.5} lineDash={[2, 7]} lineCap="round" endArrow={false} />
    ) as Line);
    this.root = (<Node opacity={0}>{...this.leads}{this.pill}</Node>) as Node;
  }

  /** A lead from the pill's lower edge to operand k (in the badge's coordinates). */
  private lead(k: number): Vector2[] {
    const e = this.ends[k];
    if (!e) return [Vector2.zero, Vector2.zero];
    const to = e.sub(this.root.position());
    const w = this.pill.width() / 2, h = this.pill.height() / 2;
    // beside the pill: from its side; otherwise from its lower (or upper) edge
    if (Math.abs(to.y) < h + 8) return [new Vector2(Math.sign(to.x) * w, 0), to];
    return [new Vector2(Math.max(-(w - 28), Math.min(w - 28, to.x * 0.5)), to.y > 0 ? h : -h), to];
  }

  /**
   * Show `lhs op rhs` with leads to the operands `a` and `b` (b may be null:
   * a single operand, the other a constant). The pill sits `lift` px above
   * the higher operand, between them, unless `at` is given. `flip` is the
   * other place to stand (its own end of the lead and `at`, aligned the other
   * way) when the pill would run into the pseudocode.
   */
  *ask(a: Vector2, b: Vector2 | null, lhs: string | number, op: string, rhs: string | number,
       o: {at?: Vector2; lift?: number; align?: -1 | 0 | 1; flip?: {a: Vector2; at: Vector2}} = {}) {
    const T = this.T, c = T.frontier;
    this.text.text(`${lhs} ${op} ${rhs}`.replace(/-(\d)/g, '−$1'));
    this.glyph.width(0).opacity(0);
    for (const m of this.mark) m.remove();
    this.mark.length = 0;
    this.pill.stroke(c).fill(tint(c, 0.12)).lineDash([]).lineWidth(WIDTH.mid);
    for (const l of this.leads) l.stroke(c);
    this.ends = [a, b];
    let at = o.at ?? new Vector2(b ? (a.x + b.x) / 2 : a.x, Math.min(a.y, b?.y ?? a.y) - (o.lift ?? 72));
    let align = o.align ?? 0;
    if (o.flip && at.x + this.pill.width() > LABEL_R) {
      this.ends = [o.flip.a, b];
      at = o.flip.at;
      align = -align as -1 | 0 | 1;
    }
    if (align) at = at.addX((align * this.pill.width()) / 2); // -1: the pill ends at `at`, 1: it starts there
    this.leads[1].opacity(b ? 1 : 0);
    if (this.root.opacity() === 0) {
      this.root.position(at);
      this.pill.scale(0.7);
      yield* all(this.root.opacity(1, DUR.quick), this.pill.scale(1, DUR.move, EASE.pop));
    } else yield* this.root.position(at, DUR.move, EASE.move);
  }

  /** The answer: ✓ and green, or ✗, red, a dashed border and a shake. */
  *answer(ok: boolean) {
    const c = ok ? this.T.final : this.T.reject;
    const pts: [number, number][][] = ok ? [[[4, 17], [12, 25], [28, 7]]] : [[[6, 6], [26, 26]], [[26, 6], [6, 26]]];
    for (const p of pts) {
      const m = (<Line layout={false} points={p.map(([x, y]) => [x - 16 + 6, y - 16])} stroke={c} lineWidth={5} lineCap="round"
                       lineJoin="round" end={0} />) as Line;
      this.glyph.add(m);
      this.mark.push(m);
    }
    yield* all(this.pill.stroke(c, DUR.quick), this.pill.fill(tint(c, 0.14), DUR.quick),
               this.pill.lineWidth(ok ? WIDTH.thick - 2 : WIDTH.mid, DUR.quick), ...this.leads.map(l => l.stroke(c, DUR.quick)),
               this.glyph.width(44, DUR.quick), this.glyph.opacity(1, DUR.quick));
    if (!ok) this.pill.lineDash(DASH);
    yield* all(...this.mark.map((m, i) => m.end(1, DUR.move, EASE.out)));
    if (!ok) yield* shake(this.pill);
  }

  *hide() {
    yield* this.root.opacity(0, DUR.quick);
  }

  get shown() {
    return this.root.opacity() > 0;
  }
}
