import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {Vector2, all, sequence} from '@motion-canvas/core';
import {watchEmpty} from '../checks.ts';
import {fly, roll} from '../fx';
import {spot} from '../glow';
import {type Box, SPACE, UNIT, centre, tier} from '../layouts.ts';
import {DUR, EASE, spring} from '../motion.ts';
import {look, type State} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';
import {face} from '../widgets';
import {callText, type Key} from './callstack-events.ts';

/**
 * The call stack (meta/SPEC.md §18.4 item 6): one frame per active call,
 * stacked upwards from a floor, the running call on top (state current, the
 * glow at night), its callers below it (idle). A frame shows the call, fn(args),
 * and its locals as name = value on the right. A call drops a new frame onto
 * the stack with a spring; a return lifts the top frame away, and its value
 * flies down into the caller's local. An empty stack shows ∅ on the floor.
 */
interface Frame {
  g: Node;
  box: Rect;
  call: Txt;
  locals: Map<string, Txt>;
  row: Node;
}

const FH = UNIT.row + SPACE.s; // a frame's height
const PITCH = FH + SPACE.xs;

export class CallStackView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly layer = (<Node />) as Node;
  private readonly frames: Frame[] = [];
  private readonly empty: Txt;
  readonly k: number;
  private readonly w: number;
  private readonly floorY: number;

  /** `depth`: the most frames the scene will push; `width`: a frame's width at tier 1 (default: as wide as the box allows, at most 560). */
  constructor(readonly T: Theme, readonly box: Box, o: {depth: number; width?: number; maxTier?: number}) {
    this.w = o.width ?? Math.min(560, box.w - 2 * SPACE.l);
    const h = o.depth * PITCH + 72; // the frames, the floor and the room a pushed frame drops from
    this.k = tier(box, this.w + 2 * SPACE.s, h, `a call stack ${o.depth} deep`, o.maxTier ?? 1.25);
    const [cx, cy] = centre(box);
    this.root.position([cx, cy]).scale(this.k);
    this.floorY = h / 2 - 24;
    const floor = (<Line points={[[-this.w / 2 - SPACE.s, this.floorY], [this.w / 2 + SPACE.s, this.floorY]]} stroke={T.sub} lineWidth={4} lineCap="round" />) as Line;
    this.empty = (<Txt text="∅" y={this.floorY - FH / 2} fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} opacity={0} />) as Txt;
    this.root.add([floor, this.empty, this.layer, this.fx]);
    watchEmpty(floor, 'the call stack', () => !this.frames.length && this.empty.opacity() < 0.5);
  }

  get size() {
    return this.frames.length;
  }
  private slotY(k: number) {
    return this.floorY - SPACE.xs - FH / 2 - k * PITCH;
  }
  /** Canvas centre of the frame k from the bottom (default: the top). */
  at(k = this.frames.length - 1) {
    return this.root.position().add(new Vector2(0, this.slotY(k)).scale(this.k));
  }

  *appear() {
    yield* this.empty.opacity(1, DUR.move);
  }

  private *paint(f: Frame, s: State, dur: number = DUR.quick) {
    const L = look(this.T, s);
    f.box.lineDash(L.dash);
    yield* all(f.box.stroke(L.stroke, dur), f.box.fill(L.fill, dur), f.box.lineWidth(L.width, dur), f.call.fill(L.ink, dur),
               spot(f.g, L.glow, L.stroke, this.T, dur));
  }

  /** The locals of a frame, right-aligned, laid out again after a change. */
  private relayout(f: Frame) {
    let x = this.w / 2 - SPACE.m;
    for (const t of [...f.locals.values()].reverse()) {
      t.x(x);
      x -= t.width() + SPACE.m;
    }
  }

  /** A call: its frame drops onto the stack and becomes the running one; the caller below goes idle. */
  *push(fn: string, args: Key[], locals: [string, Key][] = []) {
    const L = look(this.T, 'current');
    const text = callText(fn, args);
    const call = (<Txt text={text} x={-this.w / 2 + SPACE.m} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.label} fill={L.ink} />) as Txt;
    const box = (<Rect width={this.w} height={FH} radius={12} fill={L.fill} stroke={L.stroke} lineWidth={L.width} />) as Rect;
    const row = (<Node />) as Node;
    const y = this.slotY(this.frames.length);
    const g = (<Node y={y - 72} opacity={0}>{box}{call}{row}</Node>) as Node;
    this.layer.add(g);
    const f: Frame = {g, box, call, locals: new Map(), row};
    for (const [n, v] of locals) this.makeLocal(f, n, v);
    this.relayout(f);
    const below = this.frames[this.frames.length - 1];
    this.frames.push(f);
    yield* all(
      this.empty.opacity(0, DUR.quick),
      below ? this.paint(below, 'idle', DUR.move) : undefined,
      g.opacity(1, DUR.quick),
      spring(v => g.y(y - 72 * (1 - v)), DUR.move * 1.4),
      spot(g, L.glow, L.stroke, this.T, DUR.move),
    );
  }

  private makeLocal(f: Frame, name: string, value: Key) {
    const t = (<Txt text={`${name} = ${value}`} offset={[1, 0]} fontFamily={FONT.serif} fontSize={FS.small} fill={this.T.ink} />) as Txt;
    f.row.add(t);
    f.locals.set(name, t);
    return t;
  }

  /** A local of the top frame gets a value: it rolls in (or appears). */
  *local(name: string, value: Key, color = this.T.update) {
    const f = this.frames[this.frames.length - 1];
    if (!f) throw new Error('call stack: a local with no frame');
    const t = f.locals.get(name);
    if (!t) {
      const n = this.makeLocal(f, name, value);
      n.opacity(0);
      this.relayout(f);
      yield* n.opacity(1, DUR.move);
    } else {
      yield* roll(t, `${name} = ${value}`, color, DUR.move);
      this.relayout(f);
      yield* t.fill(this.T.ink, DUR.move);
    }
  }

  /** A return: the top frame lifts off and fades; its value flies into the caller's local `into`; the caller runs again. */
  *pop(value?: Key, into?: string) {
    const f = this.frames.pop();
    if (!f) throw new Error('call stack: return from an empty stack');
    const caller = this.frames[this.frames.length - 1];
    const from = f.g.position().add(new Vector2(this.w / 2 - SPACE.xl, 0));
    yield* all(f.g.y(f.g.y() - 72, DUR.move, EASE.out), f.g.opacity(0, DUR.move), spot(f.g, 0, this.T.current, this.T, DUR.quick));
    f.g.remove();
    if (value !== undefined && caller) {
      const text = String(value);
      const to = caller.g.position().add(new Vector2(this.w / 2 - SPACE.xl, 0));
      yield* fly(this.fx, text, from, to, {font: face(text), size: FS.body, color: this.T.update}, DUR.travel);
      if (into) yield* this.local(into, value); // the caller is the top frame now
    }
    yield* all(caller ? this.paint(caller, 'current', DUR.move) : undefined, !caller ? this.empty.opacity(1, DUR.move) : undefined);
  }

  /** Every frame glows briefly from the top down (the chain of callers). */
  *trace() {
    yield* sequence(DUR.stagger * 2, ...[...this.frames].reverse().map(f => this.paint(f, 'frontier', DUR.quick)));
    yield* all(...this.frames.map((f, k) => this.paint(f, k === this.frames.length - 1 ? 'current' : 'idle', DUR.move)));
  }
}
