import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {CompareBadge, Pointers, VarsPanel} from '../widgets';
import type {CallStackView} from './callstack';
import type {ArrayView, CellState} from './array';
import type {ArrayEvent, Key} from './array-events.ts';

/**
 * Default choreography of the array family (meta/SPEC.md §18.2 item 3).
 * Every event is a step; the scene's beats give lines, narration and key
 * frames. Pointers and variables are optional panels.
 */
export interface ArrayCtx {
  base: number; // the first index as the note writes it (0 or 1)
  values: (Key | null)[];
  vars: Record<string, Key>;
  held: Key | null;
}
export interface ArrayStage {
  a: ArrayView;
  out?: ArrayView; // an optional second row (prefix sums, a second list): out and outmark events drive it
  code?: Pseudocode;
  cap?: Caption;
  ptr?: Pointers;
  vars?: VarsPanel;
  badge?: CompareBadge;
  stack?: CallStackView; // the call stack of a recursive algorithm: call, local and return events drive it
}

const yes = (ok: boolean) => (ok ? 'yes' : 'no');

/** Default narration of the array family, from the events (scenes override it per event). */
export const SAY: PerEvent<ArrayEvent, ArrayCtx, string> = {
  compare: (e, c) => `Is A[${e.i + c.base}] ${e.op} A[${e.j + c.base}]? ${c.values[e.i]} ${e.op} ${c.values[e.j]}: ${yes(e.result)}.`,
  probe: (e, c) => `Is A[${e.i + c.base}] ${e.op} ${e.key}? ${c.values[e.i]} ${e.op} ${e.key}: ${yes(e.result)}.`,
  swap: (e, c) => `Swap A[${e.i + c.base}] and A[${e.j + c.base}].`,
  write: (e, c) => `A[${e.i + c.base}] ← ${e.value}.`,
  shift: (e, c) => `A[${e.from + c.base}] moves one place, to A[${e.to + c.base}].`,
  lift: (e, c) => `Hold ${c.values[e.i]} aside: A[${e.i + c.base}] is free.`,
  drop: (e, c) => `The held ${c.held} goes into A[${e.i + c.base}].`,
  range: (e, c) => (e.lo > e.hi ? 'The whole array again.' : `Work on A[${e.lo + c.base}..${e.hi + c.base}].`),
  split: (e, c) => `Split A[${e.lo + c.base}..${e.hi + c.base}] after A[${e.mid + c.base}].`,
  merge: (e, c) => `Merge A[${e.lo + c.base}..${e.mid + c.base}] with A[${e.mid + 1 + c.base}..${e.hi + c.base}].`,
  take: (e, c) => `A[${e.to + c.base}] ← ${c.values[e.from]}, the ${e.side === 'R' ? 'right' : 'left'} head.`,
  copy: (e, c) => `L = [${c.values.slice(e.lo, e.mid + 1).join(', ')}] and R = [${c.values.slice(e.mid + 1, e.hi + 1).join(', ')}] are sorted: merge them.`,
  merged: (e, c) => `A[${e.lo + c.base}..${e.hi + c.base}] is merged.`,
  call: e => `Call ${e.fn}(${e.args.join(', ')}).`,
  local: e => `${e.name} = ${e.value}.`,
  return: () => 'Return to the caller.',
  out: (e, c) => `Slot ${e.i} of the second row ← ${e.value}.`,
  pick: (e, c) => `${c.values[e.i]} at A[${e.i + c.base}] is chosen.`,
  bucket: (e, c) => `${c.values[e.i]} goes into bucket ${e.b}.`,
  sorttray: e => `Sort bucket ${e.b} by insertion sort.`,
  gather: () => 'The buckets empty back into the array, in order.',
  final: (e, c) => `${e.i.map(i => `A[${i + c.base}]`).join(', ')} ${e.i.length > 1 ? 'are' : 'is'} in place for good.`,
  done: () => 'Done: every value is in place.',
};

export function* playArray(S: ArrayStage, events: ArrayEvent[], beats: Beats<ArrayEvent, ArrayCtx>): ThreadGenerator {
  const {a, ptr, vars, badge, out} = S;
  const ctx: ArrayCtx = {base: a.base, values: a.values(), vars: {}, held: null};
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  const step = function* (e: ArrayEvent, title: string, body: () => ThreadGenerator | undefined | void): ThreadGenerator {
    B.step(e, title);
    // a comparison stays up (cells lit, badge shown) until the next event, so a key frame can show it
    const up = shown;
    shown = null;
    yield* all(B.focus(e), B.say(e), ...(up ?? []).map(([i, s]) => a.setCell(i, s)),
               up && badge && !(e.t === 'compare' || e.t === 'probe') ? badge.hide() : undefined);
    const g = body();
    if (g) yield* g;
    ctx.values = a.values();
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  };
  let shown: [number, CellState][] | null = null; // compared cells and the states they return to
  for (const e of events) {
    switch (e.t) {
      case 'compare':
        yield* step(e, `Compare ${e.i}, ${e.j}`, function* (): ThreadGenerator {
          const before: [number, CellState][] = [[e.i, a.stateOf(e.i)], [e.j, a.stateOf(e.j)]];
          yield* all(a.compare(e.i, e.j), badge?.ask(a.top(e.i), a.top(e.j), a.value(e.i) ?? '', e.op, a.value(e.j) ?? ''));
          yield* all(a.compare(e.i, e.j, e.result), badge?.answer(e.result));
          shown = before;
        });
        break;
      case 'probe':
        yield* step(e, `Probe ${e.i}`, function* (): ThreadGenerator {
          const before: [number, CellState][] = [[e.i, a.stateOf(e.i)]];
          yield* all(a.setCell(e.i, 'frontier'), a.nudge(e.i, -16), badge?.ask(a.top(e.i), ctx.held !== null ? a.heldAt() : null, a.value(e.i) ?? '', e.op, e.key));
          yield* all(a.setCell(e.i, e.result ? 'frontier' : 'reject'), a.nudge(e.i, 16), badge?.answer(e.result));
          shown = before;
        });
        break;
      case 'swap':
        yield* step(e, `Swap ${e.i}, ${e.j}`, function* (): ThreadGenerator {
          const was: [CellState, CellState] = [a.stateOf(e.i), a.stateOf(e.j)];
          yield* a.setCell([e.i, e.j], 'current');
          yield* a.swap(e.i, e.j);
          yield* all(a.setCell(e.i, was[1]), a.setCell(e.j, was[0]));
        });
        break;
      case 'write':
        yield* step(e, `Write ${e.i}`, () => a.write(e.i, e.value, e.from));
        break;
      case 'shift':
        yield* step(e, `Shift ${e.from}→${e.to}`, () => a.shift(e.from, e.to));
        break;
      case 'lift':
        ctx.held = a.value(e.i);
        yield* step(e, `Take ${e.i}`, () => a.lift(e.i));
        break;
      case 'drop':
        yield* step(e, `Place ${e.i}`, () => a.drop(e.i));
        ctx.held = null;
        break;
      case 'range':
        yield* step(e, e.lo > e.hi ? 'Whole array' : `Range ${e.lo}..${e.hi}`, () => a.range(e.lo, e.hi));
        break;
      case 'split':
        yield* step(e, `Split ${e.lo}..${e.hi}`, () => a.split(e.lo, e.mid, e.hi));
        break;
      case 'merge':
        yield* step(e, `Merge ${e.lo}..${e.hi}`, () => a.merge(e.lo, e.mid, e.hi, e.order));
        break;
      case 'take':
        yield* step(e, `Take ${e.from}→${e.to}`, () => a.take(e.from, e.to));
        break;
      case 'copy':
        yield* step(e, `L, R of ${e.lo}..${e.hi}`, () => undefined);
        break;
      case 'merged':
        yield* step(e, `Merged ${e.lo}..${e.hi}`, () => a.merged(e.lo, e.mid, e.hi));
        break;
      case 'call':
        yield* step(e, `${e.fn}(${e.args.join(', ')})`, () => S.stack?.push(e.fn, e.args, e.locals));
        break;
      case 'local':
        yield* step(e, `${e.name} = ${e.value}`, () => S.stack?.local(e.name, e.value));
        break;
      case 'return':
        yield* step(e, 'Return', () => S.stack?.pop(e.value));
        break;
      case 'mark':
        yield* a.setCell(e.i, e.state);
        break;
      case 'pick':
        yield* step(e, `Pick ${e.i}`, () => all(a.setCell(e.i, 'current'), e.lift ? a.raise(e.i) : undefined, e.name && ptr ? ptr.to(e.name, a.below(e.i), `slot${e.i}`) : undefined));
        break;
      case 'bucket':
        yield* step(e, `Bucket ${e.b}`, () => a.toBucket(e.i, e.b));
        break;
      case 'sorttray':
        yield* step(e, `Sort bucket ${e.b}`, () => a.sortTray(e.b, e.order));
        break;
      case 'gather':
        yield* step(e, 'Gather', () => a.gather());
        break;
      case 'pointer':
        if (!ptr) break;
        yield* e.i === null ? ptr.hide(e.name) : ptr.to(e.name, e.on === 'top' ? a.top(e.i) : (e.on === 'out' && out ? out : a).below(e.i), `slot${e.i}`);
        break;
      case 'out':
        if (!out) throw new Error("an 'out' event needs the scene's `out` row");
        yield* step(e, `Write ${e.i}`, () => out.write(e.i, e.value, e.from === undefined ? undefined : a.at(e.from)));
        break;
      case 'outmark':
        if (out) yield* out.setCell(e.i, e.state);
        break;
      case 'var':
        ctx.vars[e.name] = e.value;
        if (vars) yield* vars.set(e.name, e.value);
        break;
      case 'final':
        yield* step(e, 'In place', () => a.setCell(e.i, 'final'));
        break;
      case 'done':
        yield* step(e, 'Done', () => a.setCell([...e.values.keys()], 'final'));
        yield* waitFor(DUR.end);
        break;
    }
  }
}
