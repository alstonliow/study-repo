import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic} from '@motion-canvas/core';
import {fly, ring, roll} from '../fx';
import type {Box} from '../layouts.ts';
import {DUR} from '../motion.ts';
import {look, tint, type State} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';
import {bits} from './masks-events.ts';

/**
 * The masks view (round 8, `sos-dp`): the 2^n masks of an n-bit universe as a grid of cells, the mask written in binary above its value, with
 * the bit of the running round picked out in every label. A round dims the masks without that bit; a pair arrow runs from the mask S\{b}
 * to the mask S, the value of the first flies over and is added or subtracted. The grid has `cols` columns (the low bits) and the high bits
 * select the row, so that bit 0 is a step to the next column, bit 1 a jump of two, bit 2 a step to the next row.
 */
export class MaskGrid {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly under = (<Node />) as Node;
  private readonly bg: Rect[] = [];
  private readonly val: Txt[] = [];
  private readonly lab: Txt[][] = []; // one Txt per binary digit of a label
  private readonly cell: Vector2[] = [];
  private readonly size: {w: number; h: number};
  private bit = -1;
  private arrow?: Line;
  readonly note: Txt;

  constructor(private readonly T: Theme, box: Box, readonly n: number, values: number[]) {
    const cols = Math.min(4, 1 << n), rows = (1 << n) / cols;
    const gap = 28, w = Math.min(190, Math.floor((box.w - (cols - 1) * gap) / cols)), h = Math.min(170, Math.floor((box.h - 140 - (rows - 1) * (gap + 44)) / rows));
    this.size = {w, h};
    const x0 = box.x + box.w / 2 - (cols * w + (cols - 1) * gap) / 2 + w / 2;
    const block = 56 + rows * (h + 44) + (rows - 1) * gap;
    const y0 = box.y + Math.max(0, (box.h - block) / 2) + 56 + 44 + h / 2;
    this.root.add(this.under);
    for (let S = 0; S < 1 << n; S++) {
      const c = S % cols, r = Math.floor(S / cols);
      const p = new Vector2(x0 + c * (w + gap), y0 + r * (h + gap + 44));
      this.cell.push(p);
      const rect = (<Rect width={w} height={h} radius={12} position={p} fill={tint(T.bg, 0)} stroke={T.sub} lineWidth={3} />) as Rect;
      const v = (<Txt text={String(values[S])} fontFamily={FONT.serif} fontSize={FS.body + 8} fill={T.ink} position={p} />) as Txt;
      const digits = bits(S, n).split('').map((d, k) => (<Txt text={d} fontFamily={FONT.mono} fontSize={FS.small} fill={T.sub}
                                                              position={p.add(new Vector2((k - (n - 1) / 2) * 22, -h / 2 - 22))} />) as Txt);
      this.bg.push(rect), this.val.push(v), this.lab.push(digits);
      this.root.add([rect, v, ...digits]);
    }
    this.note = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} position={[box.x + box.w / 2, box.y + Math.max(0, (box.h - block) / 2) + 22]} opacity={0} />) as Txt;
    this.root.add(this.note);
    this.root.add(this.fx);
    this.root.opacity(0);
  }

  at(S: number) {
    return this.cell[S];
  }

  *appear() {
    yield* this.root.opacity(1, DUR.travel);
  }

  private *state(S: number, s: State | 'off', dur = DUR.quick) {
    const T = this.T;
    if (s === 'off') yield* all(this.bg[S].opacity(0.35, dur), this.val[S].opacity(0.35, dur), this.bg[S].stroke(T.sub, dur), this.bg[S].fill(tint(T.bg, 0), dur), this.val[S].fill(look(T, 'idle').ink, dur));
    else {
      const L = look(T, s);
      yield* all(this.bg[S].opacity(1, dur), this.val[S].opacity(1, dur), this.bg[S].stroke(L.stroke, dur), this.bg[S].fill(L.fill, dur), this.bg[S].lineWidth(Math.round(L.width * 0.6), dur), this.val[S].fill(L.ink, dur));
    }
  }

  /** A round on `bit`: the masks without it dim, the ones with it light, and the digit of that bit is picked out in every label. */
  *round(bit: number, text: string) {
    const T = this.T, n = this.n;
    this.bit = bit;
    yield* this.clear();
    const g: ThreadGenerator[] = [];
    for (let S = 0; S < 1 << n; S++) {
      g.push(S >> bit & 1 ? this.state(S, 'frontier') : this.state(S, 'off'));
      this.lab[S].forEach((t, k) => g.push(t.fill(n - 1 - k === bit && S >> bit & 1 ? T.current : T.sub, DUR.quick)));
    }
    yield* all(...g, this.say(text));
  }

  /** g(mask) from g(from): an arrow from the smaller mask, the value flying over, the cell rolling to the new value. */
  *pair(mask: number, from: number, add: number, value: number, sign: 1 | -1, fast = false) {
    const T = this.T, f = fast ? 0.4 : 1;
    const q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    yield* this.clear(q);
    const a = this.cell[from], b = this.cell[mask], d = b.sub(a), u = d.normalized;
    const s = Math.min(Math.abs(u.x) > 1e-6 ? (this.size.w / 2 - 6) / Math.abs(u.x) : Infinity, Math.abs(u.y) > 1e-6 ? (this.size.h / 2 - 6) / Math.abs(u.y) : Infinity);
    const l = (<Line points={[a.add(u.scale(s)), b.sub(u.scale(s))]} stroke={T.frontier} lineWidth={5} endArrow arrowSize={14} lineCap="round" end={0} />) as Line;
    this.arrow = l;
    this.under.add(l);
    yield* all(this.state(from, 'current', q), this.state(mask, 'current', q), l.end(1, mv, easeInOutCubic));
    yield* fly(this.fx, `${sign < 0 ? '−' : '+'}${add}`, a, b.add(new Vector2(0, -this.size.h * 0.2)), {font: FONT.serif, size: FS.body, color: T.frontier}, tr);
    yield* all(roll(this.val[mask], String(value), T.update, mv), ring(this.fx, b, this.size.w / 2, T.update, mv));
    yield* all(this.state(mask, 'update', q), this.state(from, 'frontier', q));
  }

  *clear(dur = DUR.quick) {
    const l = this.arrow;
    this.arrow = undefined;
    if (l) {
      yield* l.opacity(0, dur);
      l.remove();
    }
  }

  /** After a round or at the end: every mask back to idle, labels grey. */
  *calm(text = '') {
    const T = this.T;
    yield* this.clear();
    yield* all(...Array.from({length: 1 << this.n}, (_, S) => all(this.state(S, 'idle'), ...this.lab[S].map(t => t.fill(T.sub, DUR.quick)))), text ? this.say(text) : this.note.opacity(0, DUR.quick));
  }

  *say(text: string) {
    this.note.text(text);
    yield* this.note.opacity(1, DUR.quick);
  }
}
