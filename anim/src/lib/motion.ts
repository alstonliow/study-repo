import {
  type ThreadGenerator, type TimingFunction, Vector2, easeInOutCubic, easeInOutSine, easeOutBack, easeOutCubic,
  sequence, tween,
} from '@motion-canvas/core';
import {MOTION} from './tokens.gen.ts';

/**
 * The one table of timings and easings (meta/SPEC.md §18.4 item 4), from the
 * motion tokens of site/_assets/tokens.json (`make tokens`). Library code and
 * scenes use these names, never bare numbers, so the pace of every animation
 * changes in one place.
 *
 * Motion durations are read at the moment of use and scaled by the current
 * pace: the beats of an event that ends in a key frame set the pace to
 * MOTION.slow (`setPace`), so the choreography slows down before a key frame
 * by itself. Pauses (read, key, end) are not scaled.
 */
let pace = 1;
let speed = 1;
/** A scene's own speed factor on routine motion (its frame sets it; 1 unless a scene is faster). */
export function setSpeed(s: number) {
  speed = s;
}
/** The pace of the motion that follows: 1, or MOTION.slow before a key frame. */
export function setPace(slow: boolean) {
  pace = slow ? MOTION.slow : 1;
}
export const DUR: Readonly<Record<'quick' | 'move' | 'travel' | 'read' | 'key' | 'end' | 'stagger', number>> = {
  get quick() { return MOTION.quick * pace * speed; }, // a colour or opacity change
  get move() { return MOTION.move * pace * speed; }, // a state change, a focus
  get travel() { return MOTION.travel * pace * speed; }, // a value flying, a pulse along an edge
  get stagger() { return MOTION.stagger * pace * speed; }, // between the items of a group
  read: MOTION.read, // a pause to read a caption
  key: MOTION.key, // a pause on a key frame
  end: MOTION.end, // the last frame
};

const EASINGS: Record<string, TimingFunction> = {easeInOutCubic, easeOutCubic, easeOutBack, easeInOutSine};
const ease = (k: keyof typeof MOTION.ease) => EASINGS[MOTION.ease[k]] ?? easeInOutCubic;
export const EASE = {move: ease('move'), out: ease('out'), pop: ease('pop'), arc: ease('arc')};

/** The night glow strength per theme (0 by day: no glow). */
export const GLOW: Record<string, number> = MOTION.glow;

/**
 * Move along an arc instead of a straight line: `set` receives the point.
 * The arc bows by `lift` px (default a quarter of the distance, at most 140),
 * upwards for a positive lift.
 */
export function* arc(from: Vector2, to: Vector2, set: (p: Vector2) => void, dur: number = DUR.travel, lift?: number): ThreadGenerator {
  const h = lift ?? Math.min(140, from.sub(to).magnitude * 0.25);
  yield* tween(dur, v => {
    const e = EASE.move(v);
    set(Vector2.lerp(from, to, e).addY(-Math.sin(Math.PI * e) * h));
  });
}

/** x(t) = 1 − e^(−ζωt)·cos(ω_d t): a damped spring from 0 to 1 (ζ = 0.45). */
export function springAt(t: number) {
  const w = 14, z = 0.45;
  return 1 - Math.exp(-z * w * t) * Math.cos(w * Math.sqrt(1 - z * z) * t);
}

/** A pop that overshoots and settles, as a tween so it scrubs; ends exactly at 1. */
export function* spring(set: (v: number) => void, dur: number = DUR.move * 1.5): ThreadGenerator {
  yield* tween(dur, v => set(v === 1 ? 1 : springAt(v * 0.8)));
}

/** Start the motions one after another, DUR.stagger apart (a group that ripples). */
export function* stagger(...g: (ThreadGenerator | undefined | void)[]): ThreadGenerator {
  const list = g.filter((x): x is ThreadGenerator => !!x);
  if (list.length) yield* sequence(DUR.stagger, ...list);
}
