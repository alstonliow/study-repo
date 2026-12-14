import {mark} from './marks';
import {setPace} from './motion';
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

type Lines = string | [string, string];

export interface Beats<E extends Ev, C> {
  /** Pseudocode lines each event runs: one text, or the first and last line. */
  lines?: {[K in E['t']]?: Lines | ((e: Of<E, K>) => Lines)};
  /** Narration under the canvas. */
  say?: PerEvent<E, C, string>;
  /** Key frames: a caption, written after the event's motion; null for none. */
  key?: PerEvent<E, C, string | null>;
  /**
   * Which events run their motion at the slow pace (MOTION.slow), checked
   * before the motion, so it must not depend on state the motion changes.
   * Default: events of a type that has a `key` entry.
   */
  slow?: PerEvent<E, C, boolean>;
  /** Step titles; default: the event type and its first argument. */
  title?: PerEvent<E, C, string>;
}

/**
 * The three hooks a choreography calls per event. `defaults` is the family's
 * narration template (`SAY` in <family>-play.tsx): a sentence per event made
 * from the event's data, which the scene's `say` overrides event by event;
 * an override that returns '' keeps the caption as it is.
 */
export function beatsOf<E extends Ev, C>(b: Beats<E, C>, code: Pseudocode | undefined, cap: Caption | undefined, ctx: C,
                                         defaults: PerEvent<E, C, string> = {}) {
  const pick = <V>(m: PerEvent<E, C, V> | undefined, e: E) =>
    (m?.[e.t as E['t']] as ((e: E, c: C) => V) | undefined)?.(e, ctx);
  return {
    say(e: E) {
      const s = pick(b.say, e) ?? pick(defaults, e);
      if (s === '') return undefined;
      return s !== undefined && cap ? cap.say(s) : undefined;
    },
    focus(e: E) {
      const spec = b.lines?.[e.t as E['t']] as Lines | ((e: E) => Lines) | undefined;
      const l = typeof spec === 'function' ? spec(e) : spec;
      if (l === undefined || !code) return undefined;
      return typeof l === 'string' ? code.focus(l) : code.focus(l[0], l[1]);
    },
    /** Mark a step, before the event's motion; motion before a key frame runs slower. */
    step(e: E, fallback: string) {
      const slow = pick(b.slow, e);
      setPace(slow ?? b.key?.[e.t as E['t']] !== undefined);
      mark(pick(b.title, e) ?? fallback, {of: e});
    },
    /** After the motion: a key frame when the scene gives a caption; true if so. */
    key(e: E, fallback: string) {
      const c = pick(b.key, e);
      if (c) mark(pick(b.title, e) ?? fallback, {key: true, caption: c, of: e});
      setPace(false);
      return !!c;
    },
  };
}
