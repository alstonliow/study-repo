import {mark} from './marks';
import type {Caption} from './panels';
import type {Pseudocode} from './pseudo';

/**
 * What a scene says about each event of its family (meta/SPEC.md §18.2 item 3):
 * the pseudocode lines it runs, its narration, and whether it is a key frame.
 * Every family's default choreography takes these, so a scene writes only
 * what is its own. `C` is the family's running context, for narration.
 */
type Ev = {t: string};
type Of<E extends Ev, K extends E['t']> = Extract<E, {t: K}>;
export type PerEvent<E extends Ev, C, V> = {[K in E['t']]?: (e: Of<E, K>, ctx: C) => V};

export interface Beats<E extends Ev, C> {
  /** Pseudocode lines each event runs: one text, or the first and last line. */
  lines?: {[K in E['t']]?: string | [string, string]};
  /** Narration under the canvas. */
  say?: PerEvent<E, C, string>;
  /** Key frames: a caption, written after the event's motion; null for none. */
  key?: PerEvent<E, C, string | null>;
  /** Step titles; default: the event type and its first argument. */
  title?: PerEvent<E, C, string>;
}

/** The three hooks a choreography calls per event. */
export function beatsOf<E extends Ev, C>(b: Beats<E, C>, code: Pseudocode | undefined, cap: Caption | undefined, ctx: C) {
  const pick = <V>(m: PerEvent<E, C, V> | undefined, e: E) =>
    (m?.[e.t as E['t']] as ((e: E, c: C) => V) | undefined)?.(e, ctx);
  return {
    say(e: E) {
      const s = pick(b.say, e);
      return s !== undefined && cap ? cap.say(s) : undefined;
    },
    focus(e: E) {
      const l = b.lines?.[e.t as E['t']];
      if (l === undefined || !code) return undefined;
      return typeof l === 'string' ? code.focus(l) : code.focus(l[0], l[1]);
    },
    /** Mark a step, before the event's motion. */
    step(e: E, fallback: string) {
      mark(pick(b.title, e) ?? fallback);
    },
    /** After the motion: a key frame when the scene gives a caption; true if so. */
    key(e: E, fallback: string) {
      const c = pick(b.key, e);
      if (c) mark(pick(b.title, e) ?? fallback, {key: true, caption: c});
      return !!c;
    },
  };
}
