/**
 * The player's arithmetic on the scene contract (meta/SPEC.md §18.5): which
 * step a frame is in, where a pseudocode line seeks to, the frame a step
 * settles at, deep links, the time warp that keeps two scenes in step
 * (compare mode) and the colour role of an event kind (the minimap). Plain TS,
 * no DOM and no Motion Canvas: tested under node (tests/player.test.ts).
 */
import type {EventEntry, Step} from '../lib/contract.ts';

/** Frames after a key mark at which its key frame is taken: the mark's animations have settled. */
export const KEY_DELAY = 12;

/** The steps the player navigates: a plain step at the frame of the one above it is folded into it. */
export function beats(steps: Step[]): Step[] {
  const out: Step[] = [];
  for (const s of steps) {
    const prev = out[out.length - 1];
    if (prev && prev.frame === s.frame && !s.key) continue;
    out.push(s);
  }
  return out;
}

/** The index of the step frame f is in (-1 before the first). */
export function stepAt(steps: {frame: number}[], f: number): number {
  let lo = 0, hi = steps.length - 1, k = -1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (steps[m].frame <= f) (k = m), (lo = m + 1);
    else hi = m - 1;
  }
  return k;
}

/** The event frame f is in, or null. */
export function eventAt(events: EventEntry[], f: number): EventEntry | null {
  const k = stepAt(events, f);
  return k >= 0 ? events[k] : null;
}

/**
 * Where a click on pseudocode line `line` seeks: the next event that lights it
 * after frame f, wrapping round to the first; null if no event lights it.
 */
export function nextOnLine(events: EventEntry[], line: number, f: number): EventEntry | null {
  const on = events.filter(e => e.lines.includes(line));
  return on.find(e => e.frame > f + 1) ?? on[0] ?? null;
}

/** Lines that some event lights (the others are not links). */
export function liveLines(events: EventEntry[]): Set<number> {
  return new Set(events.flatMap(e => e.lines));
}

/**
 * The frame at which step k has settled: its key frame for a key step, else
 * the frame before the next step starts. Reduced motion and fast scrolling
 * jump here instead of playing.
 */
export function settle(steps: Step[], k: number, frames: number): number {
  const s = steps[k];
  if (!s) return k < 0 ? 0 : frames;
  if (s.key) return Math.min(s.frame + KEY_DELAY, frames);
  const next = steps[k + 1];
  return next ? Math.max(s.frame, next.frame - 1) : frames;
}

// ------------------------------------------------------------------ deep links

/** `#<block-id>@<step>`, step counted from 1. */
export function parseHash(hash: string): {id: string; step: number} | null {
  const m = /^#?([A-Za-z][\w-]*)@(\d{1,4})$/.exec(decodeURIComponent(hash));
  return m ? {id: m[1], step: Math.max(1, Number(m[2]))} : null;
}

export const formatHash = (id: string, k: number) => `#${id}@${k + 1}`;

// ------------------------------------------------------------- compare mode

export type SyncBy = 'step' | 'key' | 'time';

/** Matching frames of two scenes: [frame in A, frame in B], increasing, from 0 to both ends. */
export function anchors(a: {steps: Step[]; frames: number}, b: {steps: Step[]; frames: number}, by: SyncBy): [number, number][] {
  const pick = (s: Step[]) => (by === 'key' ? s.filter(x => x.key) : by === 'step' ? s : []).map(x => x.frame);
  const fa = pick(a.steps), fb = pick(b.steps);
  const n = Math.min(fa.length, fb.length);
  const out: [number, number][] = [[0, 0]];
  for (let i = 0; i < n; i++) {
    const last = out[out.length - 1];
    if (fa[i] > last[0] && fb[i] >= last[1]) out.push([fa[i], fb[i]]);
  }
  const last = out[out.length - 1];
  if (a.frames > last[0]) out.push([a.frames, Math.max(b.frames, last[1])]);
  return out;
}

/**
 * The frame of B that matches frame f of A: piecewise linear between the
 * anchors, so step i of A plays against step i of B, each at its own pace.
 */
export function warp(f: number, an: [number, number][]): number {
  if (f <= an[0][0]) return an[0][1];
  for (let i = 1; i < an.length; i++) {
    const [a0, b0] = an[i - 1], [a1, b1] = an[i];
    if (f <= a1) return Math.round(b0 + ((f - a0) / Math.max(1, a1 - a0)) * (b1 - b0));
  }
  return an[an.length - 1][1];
}

// ----------------------------------------------------------------- minimap

/** The animation colour roles an event kind is drawn in (tokens `anim.*`). */
export type Role = 'current' | 'frontier' | 'final' | 'update' | 'reject' | 'highlight' | 'sub';

/**
 * Event kinds by what they do, over every family's vocabulary: look at an
 * element, wait in a frontier, change a value, fail a test, finish something.
 * A kind not listed takes `sub`.
 */
const ROLES: [Role, RegExp][] = [
  ['final', /^(settle|finish|done|found|place|emit|output|return|commit|accept)/],
  ['reject', /^(reject|keep|fail|skip|discard|miss|prune|conflict)/],
  ['update', /^(improve|update|swap|write|set|assign|move|shift|merge|insert|delete|alloc|free|push|pop|enqueue|dequeue|link|cut|rotate|recolor|relabel|fill)/],
  ['frontier', /^(queue|consider|compare|probe|scan|visit|push-frontier|discover|test|check|look|split|call)/],
  ['current', /^(pick|select|choose|extract|pivot|focus|enter|start)/],
  ['highlight', /^(init|setup|build|begin)/],
];

export function eventRole(t: string): Role {
  const k = t.toLowerCase();
  for (const [r, re] of ROLES) if (re.test(k)) return r;
  return 'sub';
}
