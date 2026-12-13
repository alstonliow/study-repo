import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {Vector2, all, easeOutCubic} from '@motion-canvas/core';
import {roll, shake} from './fx';
import {DUR, EASE} from './motion.ts';
import {FONT, FS, Theme, alpha} from './theme';

/**
 * Panels every family shares (meta/SPEC.md §18.4 item 6): the variables
 * panel, named pointers and the comparison badge. Each has a `root` to add
 * to the scene; all positions are canvas coordinates.
 */

/** Names (i, key, lo) are maths, in italic; numbers and symbols stay upright. */
export const face = (text: string) => (/^[A-Za-z][A-Za-z0-9']*$/.test(text) ? FONT.math : FONT.serif);

/* ------------------------------------------------------------------ */
/* Variables: i = 3   key = 7, values roll when they change            */
/* ------------------------------------------------------------------ */

interface Var {
  box: Node;
  value: Txt;
  flash: Rect;
}

export class VarsPanel {
  readonly root: Node;
  private readonly V = new Map<string, Var>();

  /** `position`: left end of the row. Variables appear in the order given; `slot` px each. */
  constructor(private readonly T: Theme, names: string[], private readonly o: {position: [number, number]; slot?: number; size?: number}) {
    this.root = (<Node position={o.position} />) as Node;
    const fs = o.size ?? FS.body, slot = o.slot ?? 200;
    names.forEach((n, k) => {
      const value = (<Txt text="" x={fs * 0.55 * n.length + 50} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={fs} fill={T.ink} />) as Txt;
      const flash = (<Rect x={fs * 0.55 * n.length + 50 + 30} width={90} height={fs + 14} radius={8} fill={alpha(T.update, 0.3)} opacity={0} />) as Rect;
      const box = (
        <Node x={k * slot} opacity={0}>
          {flash}
          <Txt text={n} offset={[-1, 0]} fontFamily={FONT.math} fontSize={fs} fill={T.sub} />
          <Txt text="=" x={fs * 0.55 * n.length + 12} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={fs} fill={T.sub} />
          {value}
        </Node>
      ) as Node;
      this.root.add(box);
      this.V.set(n, {box, value, flash});
    });
  }

  /** Set a variable: it appears the first time, then its value rolls and flashes. */
  *set(name: string, value: string | number, color?: string) {
    const v = this.V.get(name);
    if (!v) throw new Error(`no variable ${name}`);
    const text = String(value).replace(/^-/, '−');
    v.value.fontFamily(face(text));
    if (v.box.opacity() < 1) {
      v.value.text(text);
      if (color) v.value.fill(color);
      yield* v.box.opacity(1, DUR.quick);
      return;
    }
    v.flash.opacity(1);
    yield* all(roll(v.value, text, color ?? this.T.ink, DUR.move), v.flash.opacity(0, DUR.read, easeOutCubic));
  }

  *hide(name: string) {
    yield* this.V.get(name)!.box.opacity(0, DUR.quick);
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
/* Comparison badge: a < b, then shown true or false                    */
/* ------------------------------------------------------------------ */

export class CompareBadge {
  readonly root: Node;
  private readonly pill: Rect;
  private readonly text: Txt;
  private readonly verdictTxt: Txt;

  constructor(private readonly T: Theme) {
    this.text = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
    this.pill = (<Rect layout padding={[8, 22]} radius={30} stroke={T.frontier} lineWidth={3} fill={alpha(T.frontier, 0.12)}>{this.text}</Rect>) as Rect;
    this.verdictTxt = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} offset={[1, 0]} x={() => -this.pill.width() / 2 - 14} />) as Txt;
    this.root = (<Node opacity={0}>{this.pill}{this.verdictTxt}</Node>) as Node;
  }

  /** Show `lhs op rhs` centred at `at`. */
  *ask(at: [number, number] | Vector2, lhs: string | number, op: string, rhs: string | number) {
    const T = this.T;
    this.text.text(`${lhs} ${op} ${rhs}`.replace(/-(\d)/g, '−$1'));
    this.verdictTxt.text('');
    this.pill.stroke(T.frontier).fill(alpha(T.frontier, 0.12));
    if (this.root.opacity() === 0) {
      this.root.position(at);
      this.root.scale(0.7);
      yield* all(this.root.opacity(1, DUR.quick), this.root.scale(1, DUR.move, EASE.pop));
    } else yield* this.root.position(at, DUR.move, EASE.move);
  }

  /** The answer: green and "true", or red, "false" and a shake. */
  *answer(ok: boolean) {
    const c = ok ? this.T.final : this.T.reject;
    this.verdictTxt.text(ok ? 'true' : 'false');
    this.verdictTxt.fill(c);
    yield* all(this.pill.stroke(c, DUR.quick), this.pill.fill(alpha(c, 0.14), DUR.quick), this.verdictTxt.opacity(0).opacity(1, DUR.quick));
    if (!ok) yield* shake(this.pill);
  }

  *hide() {
    yield* this.root.opacity(0, DUR.quick);
  }
}
