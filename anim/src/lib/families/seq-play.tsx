import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import {opText} from '../ops.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {Pointers, VarsPanel} from '../widgets';
import type {ArrayView} from './array';
import type {ExprView, RingView, SeqView} from './seq';
import type {SeqEvent, SeqKind} from './seq-events.ts';

/**
 * Default choreography of the sequence family (meta/SPEC.md §18.2 item 3): a
 * stack, queue or deque in a SeqView; a queue in a circular buffer as a
 * RingView, linked (layout C) to an array view of the same slots with head
 * and tail pointers under it.
 */
export interface SeqCtx {
  kind: SeqKind;
  op: string;
  size: number;
}
export interface SeqStage {
  kind: SeqKind;
  seq?: SeqView;
  ring?: RingView;
  array?: ArrayView;
  ptr?: Pointers; // `head` and `tail` under the array; for a stack in an array, `n`
  expr?: ExprView; // the register x and the index arithmetic beside a ring
  track?: ('head' | 'n')[]; // the variables of the dock this scene keeps
  code?: Pseudocode;
  cap?: Caption;
  vars?: VarsPanel;
}

const WORD: Record<SeqKind, {push: Record<'front' | 'back', string>; pop: Record<'front' | 'back', string>}> = {
  stack: {push: {front: 'pushed', back: 'pushed on top'}, pop: {front: 'popped', back: 'popped off the top'}},
  queue: {push: {front: 'joins at the front', back: 'joins at the back'}, pop: {front: 'leaves from the front', back: 'leaves from the back'}},
  deque: {push: {front: 'joins at the front', back: 'joins at the back'}, pop: {front: 'leaves from the front', back: 'leaves from the back'}},
};

/** Default narration of the sequence family, from the events (scenes override it per event). */
export const SAY: PerEvent<SeqEvent, SeqCtx, string> = {
  op: (_, c) => `${c.op}.`,
  push: (e, c) => `${e.value} ${WORD[c.kind].push[e.end]}${e.slot !== undefined ? `, in slot ${e.slot}; tail moves on to ${e.tail}` : ''}.`,
  pop: (e, c) => (e.value === null ? `Empty: nothing to take (underflow).`
    : `${e.value} ${WORD[c.kind].pop[e.end]}${e.slot !== undefined ? `, slot ${e.slot}; head moves on to ${e.head}` : ''}.`),
  peek: (e, c) => (e.value === null ? 'Empty: nothing there.' : `At the ${c.kind === 'stack' ? 'top' : e.end}: ${e.value}.`),
  done: () => 'Done.',
};

export function* playSeq(S: SeqStage, events: SeqEvent[], beats: Beats<SeqEvent, SeqCtx> = {}): ThreadGenerator {
  const ctx: SeqCtx = {kind: S.kind, op: '', size: S.seq?.size ?? 0};
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  const aimArray = (head: number, tail: number) =>
    S.array && S.ptr && S.ring ? all(S.ptr.to('head', S.array.below(head), `s${head}`), S.ptr.to('tail', S.array.below(tail), `s${tail}`)) : undefined;
  const aimN = (n: number) => (S.array && S.ptr && S.kind === 'stack' && n < S.array.length ? S.ptr.to('n', S.array.below(n), `s${n}`) : undefined);
  const dock = (e: {head?: number; n?: number}) =>
    all(S.track?.includes('head') && e.head !== undefined ? S.vars?.set('head', e.head) : undefined, S.track?.includes('n') && e.n !== undefined ? S.vars?.set('n', e.n) : undefined);
  for (const e of events) {
    if (e.t === 'op') ctx.op = opText(e.op);
    const title = e.t === 'op' ? ctx.op : {test: 'Test', push: 'Push', pop: 'Pop', peek: 'Peek', done: 'Done'}[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'op':
        if (S.expr) yield* S.expr.setReg(e.op.args.length ? e.op.args[0] : null);
        break;
      case 'push':
        if (e.slot !== undefined && S.ring) {
          const m = S.ring.cap;
          if (S.expr) {
            if (e.end === 'back') yield* S.expr.row(0, 'free = (head + n) mod m', `= (${e.head} + ${e.n! - 1}) mod ${m} = ${e.slot}`);
            else yield* S.expr.row(1, 'head ← (head − 1) mod m', `= (${(e.head! + 1) % m} − 1) mod ${m} = ${e.head}`);
          }
          yield* all(S.ring.write(e.slot, e.value, S.expr?.regAt()), S.array?.write(e.slot, e.value), S.array?.setCell(e.slot, 'update'));
          yield* all(S.ring.aim(e.head!, e.tail!), aimArray(e.head!, e.tail!), S.ring.setSlot(e.slot, 'idle'), S.array?.setCell(e.slot, 'idle'), S.expr?.rest(), dock(e));
        } else if (S.seq) {
          yield* S.seq.push(e.end, e.value);
          if (S.array && e.slot !== undefined) {
            yield* all(S.array.write(e.slot, e.value, S.seq.at(S.seq.size - 1)), S.array.setCell(e.slot, 'update'));
            yield* all(S.array.setCell(e.slot, 'idle'), aimN(e.n!), dock(e));
          }
        }
        ctx.size++;
        break;
      case 'pop':
        if (e.value === null) break;
        if (e.slot !== undefined && S.ring) {
          const m = S.ring.cap;
          if (S.expr) {
            if (e.end === 'front') yield* S.expr.row(1, 'head ← (head + 1) mod m', `= (${(e.head! - 1 + m) % m} + 1) mod ${m} = ${e.head}`);
            else yield* S.expr.row(0, 'slot = (head + n) mod m', `= (${e.head} + ${e.n}) mod ${m} = ${e.slot}`);
          }
          yield* all(S.ring.setSlot(e.slot, 'current'), S.array?.setCell(e.slot, 'current'));
          yield* all(S.ring.vacate(e.slot, S.expr?.regAt()), S.array?.vacate(e.slot));
          yield* all(S.expr?.setReg(e.value, true), S.ring.aim(e.head!, e.tail!), aimArray(e.head!, e.tail!), dock(e));
          yield* S.expr?.rest();
        } else if (S.seq) {
          if (S.array && e.slot !== undefined) yield* S.array.setCell(e.slot, 'current');
          yield* all(S.seq.pop(e.end) as unknown as ThreadGenerator, S.array && e.slot !== undefined ? S.array.setCell(e.slot, 'dim') : undefined, e.slot !== undefined ? aimN(e.n!) : undefined, dock(e));
        }
        ctx.size--;
        break;
      case 'peek':
        if (S.seq) yield* S.seq.peek(e.end);
        break;
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
