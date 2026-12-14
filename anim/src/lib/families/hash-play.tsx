import {Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {shake} from '../fx';
import {UNIT} from '../layouts.ts';
import {DUR, arc} from '../motion.ts';
import {opText} from '../ops.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import {look} from '../states.ts';
import {FS, type Theme} from '../theme';
import {face, type Pointers, type VarsPanel} from '../widgets';
import type {ArrayView, CellState} from './array';
import {TOMB, type HashEvent} from './hash-events.ts';

/**
 * Default choreography of open addressing (meta/SPEC.md §18.2 item 3), on the
 * array view: the key being placed or sought floats over the table as a chip
 * and hops from slot to slot along its probe sequence; `h(k)` points under
 * its home slot. A slot it passes lights for a moment; an empty slot ends the
 * probe; a tombstone (†, dashed) is walked past and may be reused.
 */
export interface HashCtx {
  op: string;
  m: number;
}
export interface HashStage {
  T: Theme;
  table: ArrayView;
  layer: Node; // where the chip floats (a node on the stage, canvas coordinates)
  ptr?: Pointers; // `h(k)` under the home slot; `f` under the first slot an insertion may use (if the scene declares it)
  vars?: VarsPanel; // i and j of the probe loop; f of an insertion (if the scene declares them)
  code?: Pseudocode;
  cap?: Caption;
}

/** Default narration of open addressing, from the events (scenes override it per event). */
export const SAY: PerEvent<HashEvent, HashCtx, string> = {
  op: (_, c) => `${c.op}.`,
  hash: (e, c) => `h(${e.key}) = ${e.key} mod ${c.m} = ${e.home}.`,
  probe: e => ({empty: `Slot ${e.slot} is empty.`, tomb: `Slot ${e.slot} holds a tombstone: keep going.`,
                other: `Slot ${e.slot} is taken: try the next.`, match: `Slot ${e.slot} holds ${e.key}.`})[e.seen],
  place: e => `${e.key} goes into slot ${e.slot}.`,
  found: e => (e.slot === null ? `${e.key} is not in the table.` : `Found ${e.key} in slot ${e.slot}.`),
  remove: e => `${e.key} leaves a tombstone in slot ${e.slot}, so later searches walk past it.`,
  full: () => 'Every slot is taken: the table is full.',
  done: () => 'Done.',
};

export function* playHash(S: HashStage, events: HashEvent[], beats: Beats<HashEvent, HashCtx> = {}): ThreadGenerator {
  const {table: a, layer} = S;
  const {T} = S;
  const ctx: HashCtx = {op: '', m: a.length};
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  const tombs = new Set<number>(a.values().flatMap((v, i) => (v === TOMB ? [i] : [])));
  let kind = '', f: number | null = null; // the operation in progress; the first slot without an item that an insertion passed
  const hasF = S.vars !== undefined && S.ptr !== undefined;
  const rest = (i: number): CellState => (tombs.has(i) ? 'reject' : a.value(i) === null ? 'dim' : 'idle');
  // the chip: the key in hand, a cell in state current, floating over the table
  const L = look(T, 'current');
  const txt = (<Txt text="" fontSize={FS.body} fill={L.ink} />) as Txt;
  const chip = (<Node opacity={0} scale={a.k}><Rect width={UNIT.cell} height={UNIT.cell} radius={10} fill={L.fill} stroke={L.stroke} lineWidth={L.width} />{txt}</Node>) as Node;
  layer.add(chip);
  const over = (i: number) => a.top(i).addY(-UNIT.cell * a.k * 0.5 - 24);
  let lit: number | null = null;
  const unlight = function* () {
    if (lit !== null) yield* a.setCell(lit, rest(lit));
  };

  for (const e of events) {
    if (e.t === 'op') ctx.op = opText(e.op);
    const title = e.t === 'op' ? ctx.op : {hash: 'Hash', probe: 'Probe', place: 'Place', found: 'Found', remove: 'Delete', full: 'Full', done: 'Done'}[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'op': {
        kind = e.op.op;
        f = null;
        yield* all(unlight(), chip.opacity(0, DUR.quick), S.ptr?.hide('h(k)'), hasF ? S.ptr!.hide('f') : undefined,
                   hasF ? (kind === 'insert' ? S.vars!.set('f', 'none') : S.vars!.hide('f')) : undefined);
        lit = null;
        const k = String(e.op.args[0]);
        txt.text(k).fontFamily(face(k));
        break;
      }
      case 'hash':
        chip.position(over(e.home).addY(-40));
        yield* all(chip.opacity(1, DUR.move), chip.position(over(e.home), DUR.move), S.ptr?.to('h(k)', a.below(e.home).addX(hasF ? -14 : 0), `h${e.home}`));
        break;
      case 'probe': {
        yield* unlight();
        if (e.i > 0) yield* arc(chip.position(), over(e.slot), p => chip.position(p), DUR.move, 36);
        const s: CellState = {empty: 'current', tomb: 'reject', other: 'frontier', match: 'final'}[e.seen] as CellState;
        const first = kind === 'insert' && f === null && (e.seen === 'empty' || e.seen === 'tomb');
        if (first) f = e.slot;
        yield* all(a.setCell(e.slot, s), S.vars?.set('i', e.i), S.vars?.set('j', e.slot),
                   first && hasF ? all(S.vars!.set('f', e.slot), S.ptr!.to('f', a.below(e.slot).addX(30), `f${e.slot}`)) : undefined);
        if (e.seen === 'other') yield* shake(chip, 6, DUR.quick);
        lit = e.slot;
        break;
      }
      case 'place':
        tombs.delete(e.slot);
        if (lit !== e.slot) yield* unlight();
        yield* all(chip.opacity(0, DUR.move), a.write(e.slot, e.key, chip.position()));
        yield* a.setCell(e.slot, 'update');
        lit = e.slot;
        break;
      case 'found':
        if (e.slot !== null) yield* a.setCell(e.slot, 'final');
        else yield* chip.opacity(0.4, DUR.move);
        lit = e.slot;
        break;
      case 'remove': {
        tombs.add(e.slot);
        yield* all(chip.opacity(0, DUR.move), a.write(e.slot, TOMB));
        yield* a.setCell(e.slot, 'reject');
        lit = null;
        break;
      }
      case 'full':
        yield* shake(chip);
        break;
      case 'done':
        yield* all(unlight(), chip.opacity(0, DUR.quick), S.ptr?.hide('h(k)'), hasF ? S.ptr!.hide('f') : undefined);
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
  chip.remove();
}
