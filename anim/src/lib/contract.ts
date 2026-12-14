/**
 * Scene contract v2 (meta/SPEC.md §18.2 item 4): what every scene's export
 * gives the website beside its key frames, for the synced HTML pseudocode and
 * the scrollytelling mode of the player (phase 0c).
 *
 *   events.json  the event → line + frame map: per event of the scene's event
 *                stream, its type, the frame its step starts at and the
 *                pseudocode lines lit while it runs;
 *   steps.json   the steps (beats): every mark with its frame, title,
 *                narration, key-frame caption and lines.
 *
 * Lines are indices into the scene's pseudocode lines (anim/gen/<id>.json,
 * `algorithm.lines`, Input and Output included); `numbers` gives the printed
 * line numbers beside them. Built in the browser from the marks
 * (src/player/mount.ts) and written by scripts/export.mjs, which also checks
 * them with `contractProblems`. Plain TS (no rendering imports): tested under
 * node.
 */

/** One mark as the player sees it: a frame instead of a time. */
export interface StepMark {
  frame: number;
  title: string;
  caption: string;
  key: boolean;
  lines: number[];
  say: string;
  event: {i: number; t: string} | null;
}

export interface EventEntry {
  i: number; // index in the scene's event stream (every family play call, in order)
  t: string; // the event's type
  frame: number; // the frame its step starts at
  end: number; // the frame the next event starts at (the scene's length for the last)
  lines: number[]; // pseudocode lines lit while it runs (indices)
  numbers: (number | null)[]; // their printed numbers (null: Input, Output)
  key: number | null; // the frame of its key frame, if it ends in one
}
export interface EventsDoc {
  id: string;
  fps: number;
  frames: number; // the scene's length
  events: EventEntry[];
}

export interface Step {
  frame: number;
  title: string;
  say: string; // the narration under the canvas
  caption: string; // the key frame's caption ('' for a plain step)
  key: boolean;
  lines: number[];
  numbers: (number | null)[];
  event: number | null; // index into events.json `events`; null for a scene's own step
}
export interface StepsDoc {
  id: string;
  fps: number;
  frames: number;
  steps: Step[];
}

/** The printed numbers of lines (pseudocode lines carry `n`, null for Input and Output). */
const numbersOf = (lines: number[], code: {n: number | null}[]) => lines.map(i => code[i]?.n ?? null);

/** The event map and the steps of a scene from its marks. */
export function contractDocs(id: string, marks: StepMark[], frames: number, fps: number, code: {n: number | null}[]):
  {events: EventsDoc; steps: StepsDoc} {
  const events: EventEntry[] = [];
  for (const m of marks) {
    if (!m.event) continue;
    const e = events.find(x => x.i === m.event!.i);
    if (!e) events.push({i: m.event.i, t: m.event.t, frame: m.frame, end: frames, lines: m.lines, numbers: numbersOf(m.lines, code), key: m.key ? m.frame : null});
    else if (m.key) e.key = m.frame;
  }
  events.sort((a, b) => a.i - b.i);
  events.forEach((e, k) => (e.end = events[k + 1]?.frame ?? frames));
  const steps: Step[] = marks.map(m => ({
    frame: m.frame, title: m.title, say: m.say, caption: m.caption, key: m.key, lines: m.lines,
    numbers: numbersOf(m.lines, code), event: m.event ? m.event.i : null,
  }));
  return {events: {id, fps, frames, events}, steps: {id, fps, frames, steps}};
}

/**
 * What breaks the contract. `strict` (a scene with a note): the pseudocode is
 * lit from the first event on, so a reader who clicks a line lands on a step;
 * a later event with no lines is one where the scene clears the highlight on
 * purpose (Dijkstra's settle, the end of the loop body), the only way lines
 * go out once lit. The gallery is not strict: its pages show one
 * demonstration pseudocode and light it only where it fits.
 */
export function contractProblems(ev: EventsDoc, st: StepsDoc, nLines: number, o: {strict?: boolean} = {}): string[] {
  const out: string[] = [];
  if (!st.steps.length) out.push('no steps');
  if (!ev.events.length) out.push('no events');
  if (!(ev.frames > 0)) out.push('the scene has no length');
  let last = -1;
  for (const [k, s] of st.steps.entries()) {
    const at = `step ${k} (${s.title})`;
    if (!Number.isInteger(s.frame) || s.frame < 0 || s.frame > st.frames) out.push(`${at}: frame ${s.frame} outside the scene`);
    if (s.frame < last) out.push(`${at}: frame ${s.frame} before the step above it`);
    last = s.frame;
    if (!s.title) out.push(`${at}: no title`);
    if (s.key && !s.caption) out.push(`${at}: a key frame without a caption`);
    if (!s.key && s.caption) out.push(`${at}: a caption on a plain step`);
    for (const i of s.lines) if (!Number.isInteger(i) || i < 0 || i >= nLines) out.push(`${at}: line ${i} is not a pseudocode line`);
    if (new Set(s.lines).size !== s.lines.length || s.lines.some((v, j) => j && v <= s.lines[j - 1])) out.push(`${at}: lines not sorted and distinct`);
    if (s.lines.length !== s.numbers.length) out.push(`${at}: numbers do not match lines`);
    if (s.event !== null && !ev.events.some(e => e.i === s.event)) out.push(`${at}: event ${s.event} is not in the event map`);
  }
  for (const [k, e] of ev.events.entries()) {
    const at = `event ${e.i} (${e.t})`;
    if (e.i !== k) out.push(`${at}: events are not numbered 0, 1, 2, … in order`);
    if (e.end < e.frame) out.push(`${at}: ends before it starts`);
    if (k && e.frame < ev.events[k - 1].frame) out.push(`${at}: starts before the event above it`);
    if (e.key !== null && (e.key < e.frame || e.key > e.end)) out.push(`${at}: its key frame lies outside it`);
  }
  if (o.strict && ev.events.length && !ev.events[0].lines.length) out.push(`the first event (${ev.events[0].t}) lights no pseudocode line`);
  if (o.strict && !ev.events.some(e => e.lines.length)) out.push('no event lights a pseudocode line');
  if (!st.steps.some(s => s.say)) out.push('no step has narration');
  return out;
}
