// The scene body of the hash family (open addressing): the frame, a row of slots with the key's chip floating
// over it, pointers h(k) and f, the variables dock, then the run through playHash.
import {Node} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {useFrame, type FrameOptions} from '../frame';
import {ArrayView} from '../families/array';
import type {HashEvent} from '../families/hash-events.ts';
import {type HashCtx, playHash} from '../families/hash-play';
import type {Beats} from '../beats';
import {noteLines, resetMarks} from '../marks';
import {useData} from '../data.ts';
import {line} from '../lines.ts';
import {Pseudocode} from '../pseudo';
import {DUR} from '../motion.ts';
import {FS, useTheme, type Theme} from '../theme';
import type {Box} from '../layouts.ts';
import {Pointers} from '../widgets';

/**
 * Name pseudocode lines by the number the note prints, '#12': an algorithm block with several procedures repeats
 * line texts (two `for` lines, two `end if`), which the usual match by text refuses. The number is the one
 * shown in the code column.
 */
export function numbered(code: Pseudocode | undefined) {
  if (!code) return;
  const by = code.at.bind(code);
  code.at = (text: string) => {
    if (!text.startsWith('#')) return by(text);
    const i = code.lines.findIndex(l => l.n === Number(text.slice(1)));
    if (i < 0) throw new Error(`pseudocode: no line numbered ${text.slice(1)}`);
    return i;
  };
}

/**
 * A long algorithm block (several procedures, more rows than the code column holds at 28 px) shown one procedure
 * at a time: a panel per group of lines, the one the lit lines belong to fades in. Groups are ranges of line
 * numbers [first, last] (the Input line goes with the group that contains line 1). Lines are named as usual, by text, or '#n' by their printed number; the
 * contract gets indices into the whole block.
 */
export function procedurePanels(T: Theme, root: Node, box: Box, groups: [number, number][]) {
  const data = useData(), all_ = data.algorithm.lines;
  const range = groups.map(([a, b]) => {
    const i = all_.findIndex(l => l.n === a), j = all_.findIndex(l => l.n === b);
    return [a === 1 ? 0 : i, j] as [number, number];
  });
  const panels = range.map(([i, j]) => {
    data.algorithm.lines = all_.slice(i, j + 1);
    try {
      const p = new Pseudocode(T, {position: [box.x, box.y], width: box.w, fontSize: FS.min, lineHeight: 48, height: box.h});
      p.root.opacity(0);
      root.add(p.root);
      return p;
    } finally {
      data.algorithm.lines = all_;
    }
  });
  let cur = 0;
  // a line is named by its printed number ('#12') or, as in any scene, by a piece of its text (with #k for the k-th match)
  const idx = (t: string) => {
    if (!/^#\d+$/.test(t)) return line(all_, t);
    const i = all_.findIndex(l => l.n === Number(t.slice(1)));
    if (i < 0) throw new Error(`pseudocode panels: no line numbered ${t.slice(1)}`);
    return i;
  };
  const named = (i: number) => (all_[i].n === null ? '^Input' : `#${all_[i].n}`);
  const group = (i: number) => range.findIndex(([a, b]) => i >= a && i <= b);
  const panel = {
    root: panels[0].root,
    *focus(from: string, to = from, dur = DUR.move): Generator<unknown, void, undefined> {
      const a = idx(from), b = idx(to), g = group(a);
      if (g !== cur) {
        yield* all(panels[cur].root.opacity(0, DUR.quick), panels[g].root.opacity(1, DUR.quick));
        cur = g;
      }
      const run = panels[g].focus(named(a), named(b), dur);
      let r = run.next();
      noteLines(Array.from({length: Math.abs(b - a) + 1}, (_, k) => Math.min(a, b) + k));
      while (!r.done) r = run.next((yield r.value) as undefined);
    },
  };
  for (const p of panels) numbered(p);
  return panel as unknown as Pseudocode;
}

export interface HashSceneOptions<I> {
  algorithm: Algorithm<I, HashEvent, unknown>;
  input: I;
  slots: number;
  intro: string;
  vars?: string[];
  pointers?: [string, 'frontier' | 'update' | 'current'][]; // below the slots, in the order they stack
  frame?: FrameOptions;
  procedures?: [number, number][]; // show the pseudocode one procedure at a time (see procedurePanels)
  beats: (events: HashEvent[]) => Beats<HashEvent, HashCtx>;
}

/** A hash scene: every event of the algorithm is a step; the beats give lines, narration and key frames. */
export function* hashScene<I>(view: View2D, o: HashSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: !!o.vars, speed: 0.6, code: !o.procedures, ...o.frame});
  numbered(F.code);
  const code = o.procedures ? procedurePanels(T, F.root, F.L.code, o.procedures) : F.code;
  const table = new ArrayView(T, Array(o.slots).fill(null) as unknown as number[], F.L.stage, {indices: 0, room: {above: 130, below: 150}});
  const layer = (<Node />) as Node;
  const ptr = (o.pointers ?? [['h(k)', 'frontier']]).reduce((p, [n, r]) => p.add(n, T[r]), new Pointers(T));
  F.put('stage', table.root, layer);
  F.root.add(ptr.root);
  if (o.vars) F.vars!.declare(...o.vars);
  yield* F.enter(table.appear(), o.procedures ? code.root.opacity(1, DUR.travel) : undefined);
  yield* all(table.setCell([...Array(o.slots).keys()], 'dim'), F.cap.say(o.intro));
  yield* playHash({T, table, layer, ptr, cap: F.cap, code, vars: F.vars}, events, o.beats(events));
}
