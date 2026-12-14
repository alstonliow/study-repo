import {useScene, useThread} from '@motion-canvas/core';

/**
 * Marks are named moments in a scene. The player turns them into step
 * buttons and scrubber ticks; key marks become the static figures.
 * A scene calls resetMarks() first, then mark() at each moment.
 * They are kept per scene (its name is the block id), so several players
 * can share a page.
 *
 * Scene contract v2 (meta/SPEC.md §18.2 item 4): every mark also records the
 * pseudocode lines lit at that moment, the narration under the canvas and
 * the event it belongs to, so the export can write the event → line + frame
 * map and the steps (src/lib/contract.ts). The pseudocode and the caption
 * report what they show (`noteLines`, `noteSay`); a report at the time of the
 * last mark also updates that mark, since a family marks a step just before
 * it focuses the lines and says the sentence.
 */
export interface Mark {
  time: number; // seconds from scene start
  title: string;
  caption: string;
  key: boolean;
  /** Indices into the scene's pseudocode lines (gen/<id>.json algorithm.lines), lit at this moment. */
  lines: number[];
  /** The narration under the canvas at this moment. */
  say: string;
  /** The event this mark belongs to: its index in the scene's event stream and its type; null for a scene's own mark. */
  event: {i: number; t: string} | null;
}

interface SceneState {
  marks: Mark[];
  lines: number[];
  say: string;
  events: number; // events marked so far
  last: object | null; // the event object marked last
}

const all = new Map<string, SceneState>();

export function marksOf(scene: string): Mark[] {
  return all.get(scene)?.marks ?? [];
}

export function resetMarks() {
  all.set(useScene().name, {marks: [], lines: [], say: '', events: 0, last: null});
}

function state(): SceneState | undefined {
  try {
    return all.get(useScene().name);
  } catch {
    return undefined; // outside a scene (a view built under test)
  }
}

/**
 * A mark. `of` is the event it belongs to (a family's step or key frame):
 * the first mark of an event object numbers it, later marks of the same
 * object (its key frame) share the number. Without `of`, a scene's own mark.
 */
export function mark(title: string, opts: {key?: boolean; caption?: string; of?: {t: string}} = {}) {
  const s = state();
  if (!s) throw new Error('mark() before resetMarks()');
  let event: Mark['event'] = null;
  if (opts.of) {
    const prev = [...s.marks].reverse().find(m => m.event);
    if (s.last === opts.of && prev?.event) event = prev.event;
    else event = {i: s.events++, t: opts.of.t};
    s.last = opts.of;
  }
  const m: Mark = {time: useThread().time(), title, caption: opts.caption ?? '', key: !!opts.key, lines: [...s.lines], say: s.say, event};
  s.marks.push(m);
  if (!m.key) open.set(m, new Set(['lines', 'say']));
  for (const x of s.marks.slice(0, -1)) open.delete(x); // only the newest mark waits for reports
}

/**
 * A step mark takes the first lines and the first sentence reported after
 * it (a family marks a step, then focuses the lines and says what happens,
 * sometimes after a first motion); a key mark keeps what is on screen.
 */
const open = new WeakMap<Mark, Set<'lines' | 'say'>>();
function patch(s: SceneState, k: 'lines' | 'say', v: number[] | string) {
  for (let i = s.marks.length - 1; i >= 0; i--) {
    const m = s.marks[i], o = open.get(m);
    if (!o?.has(k)) break;
    (m as any)[k] = v;
    o.delete(k);
  }
}

/** The pseudocode lit lines `lines` (indices; [] when it clears). */
export function noteLines(lines: number[]) {
  const s = state();
  if (!s) return;
  s.lines = [...lines];
  patch(s, 'lines', s.lines);
}

/** The caption now says `text`. */
export function noteSay(text: string) {
  const s = state();
  if (!s) return;
  s.say = text;
  patch(s, 'say', text);
}
