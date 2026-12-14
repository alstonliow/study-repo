import {Circle, Latex, Line, Node, Txt} from '@motion-canvas/2d';
import {DUR, EASE, arc, stagger} from './motion';
import {
  Color,
  Vector2,
  all,
  easeInOutCubic,
  easeOutCubic,
  tween,
  waitFor,
} from '@motion-canvas/core';

/** Replace a label's text with a vertical roll: the old value drops away, the new one lands. */
export function* roll(t: Txt, text: string, color?: string | Color, dur = 0.5) {
  const parent = t.parent();
  if (!parent || t.text() === text) {
    t.text(text);
    if (color) t.fill(color);
    return;
  }
  const y = t.y();
  const d = t.fontSize() * 0.75;
  const next = (
    <Txt
      text={text}
      fontFamily={t.fontFamily()}
      fontSize={t.fontSize()}
      fontWeight={t.fontWeight()}
      fill={color ?? t.fill()}
      position={[t.x(), y - d]}
      opacity={0}
      offset={t.offset()}
    />
  ) as Txt;
  parent.add(next);
  yield* all(
    t.y(y + d, dur, easeInOutCubic),
    t.opacity(0, dur * 0.7),
    next.y(y, dur, easeInOutCubic),
    next.opacity(1, dur),
  );
  t.text(text);
  if (color) t.fill(color);
  t.y(y);
  t.opacity(1);
  next.remove();
}

/** A copy of a value that flies along an arc from `from` to `to` (both in `layer` coordinates). */
export function* fly(
  layer: Node,
  text: string,
  from: Vector2,
  to: Vector2,
  style: {font: string; size: number; color: string | Color; toSize?: number},
  dur = 0.7,
) {
  const t = (
    <Txt
      text={text}
      fontFamily={style.font}
      fontSize={style.size}
      fill={style.color}
      position={from}
      shadowColor={style.color}
      shadowBlur={16}
    />
  ) as Txt;
  layer.add(t);
  yield* all(
    arc(from, to, p => t.position(p), dur),
    t.fontSize(style.toSize ?? style.size, dur, EASE.move),
  );
  t.remove();
}

/** An expanding ring that fades, used to say "this changed". */
export function* ring(layer: Node, at: Vector2, r: number, color: string | Color, dur = 0.7) {
  const c = (
    <Circle position={at} size={2 * r} stroke={color} lineWidth={5} opacity={0.9} />
  ) as Circle;
  layer.add(c);
  yield* all(c.size(2 * r + 70, dur, easeOutCubic), c.opacity(0, dur), c.lineWidth(1, dur));
  c.remove();
}

/** A short horizontal shake, used for a rejected comparison. */
export function* shake(n: Node, amp = 10, dur = 0.4) {
  const x = n.x();
  yield* tween(dur, v => n.x(x + Math.sin(v * Math.PI * 6) * amp * (1 - v)));
  n.x(x);
}

export function* hold(s: number) {
  yield* waitFor(s);
}

/**
 * Value history: a copy of `t`'s current text stays where it was, is struck
 * through, then slides `dx` to the side and dims, so the reader still sees the
 * value it replaced. Returns the struck copy (remove it with `forget`).
 */
export function* strike(layer: Node, t: Txt, color: string | Color, dx: number, dur: number = DUR.move) {
  const w = t.width();
  const at = t.absolutePosition();
  const old = (
    <Node position={layer.worldToLocal().transformPoint(at)}>
      <Txt text={t.text()} offset={t.offset()} fontFamily={t.fontFamily()} fontSize={t.fontSize()} fill={t.fill()} />
    </Node>
  ) as Node;
  const x0 = -w * (t.offset().x + 1) / 2;
  const line = (<Line points={[[x0 - 4, 0], [x0 + w + 4, 0]]} stroke={color} lineWidth={4} end={0} />) as Line;
  old.add(line);
  layer.add(old);
  yield* line.end(1, dur, EASE.out);
  yield* all(old.x(old.x() + dx, dur, EASE.move), old.opacity(0.55, dur));
  return old;
}

/** Fade out and drop a struck copy. */
export function* forget(n: Node | undefined, dur: number = DUR.quick) {
  if (!n) return;
  yield* n.opacity(0, dur);
  n.remove();
}

/**
 * A TeX glyph morph: the formula turns into the next one, glyph groups that
 * both contain (written `{{...}}`) move to their new places, the rest fade
 * (Motion Canvas `Latex.tex` transition).
 */
export function* morphTex(l: Latex, next: string | string[], dur: number = DUR.travel) {
  yield* l.tex(next, dur);
}

/**
 * A structure morph: each node goes from where it is to its place in another
 * structure along an arc (an array becoming a heap tree, subarrays going back
 * into place), one after another. `to[i]` is in the node's parent coordinates.
 */
export function* regroup(nodes: Node[], to: Vector2[], dur: number = DUR.travel, lift?: number) {
  yield* stagger(...nodes.map((n, i) => arc(n.position(), to[i], p => n.position(p), dur, lift)));
}
