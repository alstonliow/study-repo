import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {all, easeInOutCubic} from '@motion-canvas/core';
import type {Box} from '../layouts.ts';
import {DUR, EASE} from '../motion.ts';
import {look} from '../states.ts';
import {FONT, FS, Theme} from '../theme';
import {tint} from '../states.ts';

/**
 * The curve view (ternary search, and other searches on a real interval): a function drawn over an axis,
 * the current interval [l, h] as a bar under the axis, two probe points on the curve with their values, and
 * the parts of the axis already discarded greyed out. Plain numbers in, canvas coordinates inside.
 */
export interface CurveOptions {
  x0: number;
  x1: number;
  f: (x: number) => number;
  /** The range of f the stage shows (the curve is scaled into it). */
  y0: number;
  y1: number;
  step?: number;
}

const fmt = (v: number) => (Math.round(v * 100) / 100).toString().replace('-', '−');

export class CurveView {
  readonly root = (<Node />) as Node;
  private readonly axisY: number;
  private readonly top: number;
  private readonly barY: number;
  private readonly curve: Line;
  private readonly shade = (<Node />) as Node; // grey rectangles over the discarded parts
  private readonly bar: Rect;
  private readonly probes: Node[] = [];
  private bounds: [number, number];

  constructor(readonly T: Theme, private readonly box: Box, private readonly o: CurveOptions) {
    this.top = box.y + 40;
    this.axisY = box.y + box.h - 150;
    this.barY = box.y + box.h - 40;
    this.bounds = [o.x0, o.x1];
    const T_ = T;
    const pts: [number, number][] = [];
    for (let k = 0; k <= 120; k++) {
      const x = o.x0 + ((o.x1 - o.x0) * k) / 120;
      pts.push([this.x(x), this.y(o.f(x))]);
    }
    this.curve = (<Line points={pts} stroke={T_.ink} lineWidth={7} lineCap="round" end={0} />) as Line;
    const axis = (<Line points={[[this.x(o.x0) - 30, this.axisY], [this.x(o.x1) + 40, this.axisY]]} stroke={T_.sub} lineWidth={3} endArrow arrowSize={14} />) as Line;
    this.root.add(this.shade);
    this.root.add(axis);
    for (let t = o.x0; t <= o.x1 + 1e-9; t += o.step ?? 1) {
      this.root.add(<Line points={[[this.x(t), this.axisY - 8], [this.x(t), this.axisY + 8]]} stroke={T_.sub} lineWidth={2} />);
      this.root.add(<Txt text={String(t)} position={[this.x(t), this.axisY + 36]} fontFamily={FONT.serif} fontSize={FS.min} fill={T_.sub} />);
    }
    this.bar = (<Rect height={30} radius={8} fill={tint(T_.final, 0.45)} stroke={T_.final} lineWidth={4} x={0} y={this.barY} opacity={0} />) as Rect;
    this.root.add(this.curve);
    this.root.add(this.bar);
    this.setBar(o.x0, o.x1);
    this.root.opacity(0);
  }

  x(t: number) {
    return this.box.x + 70 + ((t - this.o.x0) / (this.o.x1 - this.o.x0)) * (this.box.w - 170);
  }
  private y(v: number) {
    return this.axisY - 20 - ((v - this.o.y0) / (this.o.y1 - this.o.y0)) * (this.axisY - 20 - this.top);
  }
  private setBar(l: number, h: number) {
    this.bar.x((this.x(l) + this.x(h)) / 2).width(this.x(h) - this.x(l));
  }

  /** The axis, the curve drawing itself left to right, and the interval bar. */
  *appear() {
    yield* this.root.opacity(1, DUR.move);
    yield* all(this.curve.end(1, DUR.travel * 2, easeInOutCubic), this.bar.opacity(1, DUR.travel));
  }

  /** The two probes: dots drop onto the curve at m1 and m2, with dashed lines to the axis and the values. */
  *probe(ms: [number, number], fs: [number, number]) {
    const T = this.T, L = look(T, 'frontier');
    const made = ms.map((m, k) => {
      const px = this.x(m), py = this.y(fs[k]);
      const name = k === 0 ? 'm₁' : 'm₂';
      const drop = (<Line points={[[px, py], [px, this.axisY]]} stroke={T.frontier} lineWidth={4} lineDash={[12, 10]} end={0} />) as Line;
      const dot = (<Circle size={30} fill={T.bg} stroke={L.stroke} lineWidth={7} position={[px, py - 90]} opacity={0} />) as Circle;
      const txt = (<Txt text={`f(${name}) = ${fmt(fs[k])}`} fontFamily={FONT.serif} fontSize={FS.min} fill={T.ink} />) as Txt;
      const val = (<Node position={[px, py - 64]} opacity={0}>
        <Rect width={() => txt.width() + 24} height={FS.min + 16} radius={8} fill={T.bg} stroke={T.faint} lineWidth={2} />
        {txt}
      </Node>) as Node;
      const g = (<Node>{drop}{dot}{val}</Node>) as Node;
      this.root.add(g);
      this.probes.push(g);
      return {drop, dot, val, txt, py, px};
    });
    yield* all(...made.map(m => all(m.dot.opacity(1, DUR.quick), m.dot.y(m.py, DUR.travel, EASE.move), m.drop.end(1, DUR.travel, easeInOutCubic))));
    yield* all(...made.map(m => m.val.opacity(1, DUR.move)));
    this.last = made;
  }
  private last: {drop: Line; dot: Circle; val: Node; txt: Txt; py: number; px: number}[] = [];

  /** The smaller probe lights (the minimum cannot lie beyond the larger one); the larger one dims. */
  *compare(lowerIsFirst: boolean) {
    const T = this.T, [a, b] = this.last, win = lowerIsFirst ? a : b, lose = lowerIsFirst ? b : a;
    yield* all(win.dot.stroke(T.final, DUR.move), win.dot.fill(tint(T.final, 0.4), DUR.move), win.txt.fill(T.final, DUR.move),
               lose.dot.stroke(T.reject, DUR.move), lose.dot.fill(tint(T.reject, 0.25), DUR.move), lose.txt.fill(T.reject, DUR.move));
  }

  /** The part [a, b] of the axis is discarded: it greys over, the probes fade, the interval bar shrinks to [l, h]. */
  *discard(a: number, b: number, l: number, h: number) {
    const T = this.T;
    const x0 = this.x(a), x1 = this.x(b);
    const tintR = (<Rect x={(x0 + x1) / 2} y={(this.box.y + this.barY + 24) / 2} width={x1 - x0} height={this.barY + 24 - this.box.y} fill={T.faint} opacity={0} />) as Rect;
    this.shade.add(tintR);
    // the shade lies under the curve, so the discarded curve part gets an overlay: a copy of the curve in the faint colour
    const part = this.partOfCurve(a, b);
    this.root.add(part);
    this.bar.opacity(1);
    yield* all(tintR.opacity(0.28, DUR.move), part.opacity(0.55, DUR.move), ...this.probes.map(p => p.opacity(0, DUR.move)),
               this.bar.x((this.x(l) + this.x(h)) / 2, DUR.travel, EASE.move), this.bar.width(this.x(h) - this.x(l), DUR.travel, EASE.move));
    for (const p of this.probes) p.remove();
    this.probes.length = 0;
    this.bounds = [l, h];
  }

  private partOfCurve(a: number, b: number) {
    const o = this.o, pts: [number, number][] = [];
    const n = 40;
    for (let k = 0; k <= n; k++) {
      const x = a + ((b - a) * k) / n;
      pts.push([this.x(x), this.y(o.f(x))]);
    }
    return (<Line points={pts} stroke={this.T.sub} lineWidth={9} lineCap="round" opacity={0} />) as Line;
  }

  /** The result: a mark on the axis at x. */
  *result(x: number) {
    const T = this.T;
    const px = this.x(x), py = this.y(this.o.f(x));
    const dot = (<Circle size={34} fill={tint(T.final, 0.5)} stroke={T.final} lineWidth={7} position={[px, this.axisY]} opacity={0} shadowColor={T.final} shadowBlur={T.glow} />) as Circle;
    const lab = (<Txt text="(l + h) / 2" position={[px, this.axisY - 50]} fontFamily={FONT.serif} fontSize={FS.min} fill={T.final} opacity={0} />) as Txt;
    this.root.add(dot);
    this.root.add(lab);
    void py;
    yield* all(dot.opacity(1, DUR.move), lab.opacity(1, DUR.move));
  }
}
