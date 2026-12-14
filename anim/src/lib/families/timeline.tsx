import {spot} from '../glow';
import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {all, easeInOutCubic, sequence} from '@motion-canvas/core';
import {shake} from '../fx';
import {type Box, UNIT} from '../layouts.ts';
import {DUR, EASE} from '../motion.ts';
import {look} from '../states.ts';
import {FONT, FS, Theme} from '../theme';
import {face} from '../widgets';
import type {Interval} from './timeline-events.ts';

/**
 * The timeline view (meta/SPEC.md §18.4 item 5): an axis along the bottom of
 * the stage box and one bar per interval above it. Bars can be re-sorted
 * (they glide to their new rows), taken, rejected, and a sweep line moves
 * along the axis.
 */
export type BarState = 'idle' | 'frontier' | 'current' | 'final' | 'reject';

interface BarRefs {
  g: Node;
  rect: Rect;
  label: Txt;
  iv: Interval;
}

export class TimelineView {
  readonly root = (<Node />) as Node;
  private readonly B = new Map<string, BarRefs>();
  private readonly axis = (<Node opacity={0} />) as Node;
  private readonly sweepLine: Line;
  private order: string[] = [];
  private readonly rowH: number;

  constructor(readonly T: Theme, private readonly box: Box, private readonly o: {t0: number; t1: number; step?: number; rowH?: number; rows?: number}) {
    this.rowH = o.rowH ?? Math.min(UNIT.cell, (box.h - 80) / (o.rows ?? 6));
    const y = box.y + box.h - 56;
    this.axis.add(<Line points={[[this.x(o.t0) - 20, y], [this.x(o.t1) + 30, y]]} stroke={T.sub} lineWidth={3} endArrow arrowSize={14} />);
    for (let t = o.t0; t <= o.t1; t += o.step ?? 1) {
      this.axis.add(<Line points={[[this.x(t), y - 8], [this.x(t), y + 8]]} stroke={T.sub} lineWidth={2} />);
      this.axis.add(<Txt text={String(t)} position={[this.x(t), y + 30]} fontFamily={FONT.serif} fontSize={FS.min} fill={T.sub} />);
    }
    this.sweepLine = (<Line points={[[0, box.y], [0, y]]} stroke={T.current} lineWidth={4} lineDash={[12, 10]} opacity={0}
                           shadowColor={T.current} shadowBlur={T.glow} />) as Line;
    this.root.add(this.axis);
    this.root.add(this.sweepLine);
  }

  x(t: number) {
    return this.box.x + 40 + ((t - this.o.t0) / (this.o.t1 - this.o.t0)) * (this.box.w - 110);
  }
  private rowY(k: number) {
    return this.box.y + this.box.h - 56 - (k + 1) * this.rowH;
  }

  /** The axis, then the bars, one per row in order. */
  *show(bars: Interval[]) {
    const T = this.T;
    this.order = bars.map(b => b.id);
    for (const [k, iv] of bars.entries()) {
      const w = this.x(iv.end) - this.x(iv.start);
      const label = iv.label ?? iv.id;
      const L = look(T, 'idle');
      const rect = (<Rect width={w} height={this.rowH - 14} radius={8} fill={L.bar} stroke={L.stroke} lineWidth={L.width} />) as Rect;
      const txt = (<Txt text={label} fontFamily={face(label)} fontSize={FS.small} fill={T.ink} />) as Txt;
      const g = (<Node position={[(this.x(iv.start) + this.x(iv.end)) / 2, this.rowY(k)]} scale={[0, 1]}>{rect}{txt}</Node>) as Node;
      this.root.add(g);
      this.B.set(iv.id, {g, rect, label: txt, iv});
    }
    yield* this.axis.opacity(1, DUR.move);
    yield* sequence(0.06, ...[...this.B.values()].map(b => b.g.scale([1, 1], DUR.move, easeInOutCubic)));
  }

  /** Bars glide to the rows of a new order. */
  *sort(order: string[]) {
    this.order = order;
    yield* all(...order.map((id, k) => this.B.get(id)!.g.y(this.rowY(k), DUR.travel, EASE.move)));
  }

  *set(id: string, s: BarState, dur: number = DUR.move) {
    const b = this.B.get(id)!, L = look(this.T, s);
    b.rect.lineDash(L.dash);
    yield* all(b.rect.stroke(L.stroke, dur), b.rect.fill(L.bar, dur), b.rect.lineWidth(L.width, dur), b.g.opacity(s === 'reject' ? 0.6 : 1, dur),
               spot(b.rect, L.glow, L.stroke, this.T, dur));
  }

  *reject(id: string, by?: string) {
    yield* this.set(id, 'reject', DUR.quick);
    if (by) yield* all(shake(this.B.get(id)!.g), this.set(by, 'final', DUR.quick));
  }

  *sweep(t: number) {
    const x = this.x(t);
    if (this.sweepLine.opacity() === 0) {
      this.sweepLine.x(x);
      yield* this.sweepLine.opacity(1, DUR.quick);
    } else yield* this.sweepLine.x(x, DUR.travel, EASE.move);
  }
}
