import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {CompareBadge, Pointers, VarsPanel} from '../widgets';
import type {ArrayView} from './array';
import type {ArrayEvent, Key} from './array-events.ts';

/**
 * Default choreography of the array family (meta/SPEC.md §18.2 item 3).
 * Every event is a step; the scene's beats give lines, narration and key
 * frames. Pointers and variables are optional panels.
 */
export interface ArrayCtx {
  values: (Key | null)[];
  vars: Record<string, Key>;
  held: Key | null;
}
export interface ArrayStage {
  a: ArrayView;
  code?: Pseudocode;
  cap?: Caption;
  ptr?: Pointers;
  vars?: VarsPanel;
  badge?: CompareBadge;
}

export function* playArray(S: ArrayStage, events: ArrayEvent[], beats: Beats<ArrayEvent, ArrayCtx>): ThreadGenerator {
  const {a, ptr, vars, badge} = S;
  const ctx: ArrayCtx = {values: a.values(), vars: {}, held: null};
  const B = beatsOf(beats, S.code, S.cap, ctx);
  const step = function* (e: ArrayEvent, title: string, body: () => ThreadGenerator | undefined | void): ThreadGenerator {
    B.step(e, title);
    // a comparison stays up (cells lit, badge shown) until the next event, so a key frame can show it
    const up = shown;
    shown = null;
    yield* all(B.focus(e), B.say(e), up ? a.setCell(up, 'idle') : undefined,
               up && badge && !(e.t === 'compare' || e.t === 'probe') ? badge.hide() : undefined);
    const g = body();
    if (g) yield* g;
    ctx.values = a.values();
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  };
  let shown: number[] | null = null;
  const badgeAt = (i: number, j?: number) => {
    const p = a.above(i), q = j === undefined ? p : a.above(j);
    return [(p.x + q.x) / 2, Math.min(p.y, q.y) - 50] as [number, number];
  };

  for (const e of events) {
    switch (e.t) {
      case 'compare':
        yield* step(e, `Compare ${e.i}, ${e.j}`, function* (): ThreadGenerator {
          yield* all(a.compare(e.i, e.j), badge?.ask(badgeAt(e.i, e.j), a.value(e.i) ?? '', e.op, a.value(e.j) ?? ''));
          yield* all(a.compare(e.i, e.j, e.result), badge?.answer(e.result));
          shown = [e.i, e.j];
        });
        break;
      case 'probe':
        yield* step(e, `Probe ${e.i}`, function* (): ThreadGenerator {
          yield* all(a.setCell(e.i, 'frontier'), badge?.ask(badgeAt(e.i), a.value(e.i) ?? '', e.op, e.key));
          yield* all(a.setCell(e.i, e.result ? 'final' : 'reject'), badge?.answer(e.result));
          shown = [e.i];
        });
        break;
      case 'swap':
        yield* step(e, `Swap ${e.i}, ${e.j}`, function* (): ThreadGenerator {
          yield* a.setCell([e.i, e.j], 'current');
          yield* a.swap(e.i, e.j);
          yield* a.setCell([e.i, e.j], 'idle');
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
      case 'bucket':
        yield* step(e, `Bucket ${e.b}`, () => a.toBucket(e.i, e.b));
        break;
      case 'gather':
        yield* step(e, 'Gather', () => a.gather());
        break;
      case 'pointer':
        if (!ptr) break;
        yield* e.i === null ? ptr.hide(e.name) : ptr.to(e.name, a.below(e.i), `slot${e.i}`);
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
