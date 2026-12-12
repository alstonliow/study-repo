import {Circle, Node, Txt} from '@motion-canvas/2d';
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
  const lift = Math.min(140, from.sub(to).magnitude * 0.25);
  yield* all(
    tween(dur, v => {
      const e = easeInOutCubic(v);
      t.position(Vector2.lerp(from, to, e).addY(-Math.sin(Math.PI * e) * lift));
    }),
    t.fontSize(style.toSize ?? style.size, dur, easeInOutCubic),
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
