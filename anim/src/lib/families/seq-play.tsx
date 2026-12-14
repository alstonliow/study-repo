import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import {opText} from '../ops.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {Pointers, VarsPanel} from '../widgets';
import type {ArrayView} from './array';
import type {RingView, SeqView} from './seq';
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
  ptr?: Pointers; // `head` and `tail` under the array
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
    S.array && S.ptr ? all(S.ptr.to('head', S.array.below(head), `s${head}`), S.ptr.to('tail', S.array.below(tail), `s${tail}`)) : undefined;
  for (const e of events) {
    if (e.t === 'op') ctx.op = opText(e.op);
    const title = e.t === 'op' ? ctx.op : {push: 'Push', pop: 'Pop', peek: 'Peek', done: 'Done'}[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'op':
        if (S.vars) yield* S.vars.set('op', ctx.op);
        break;
      case 'push':
        if (e.slot !== undefined && S.ring) {
          yield* all(S.ring.write(e.slot, e.value), S.array?.write(e.slot, e.value), S.array?.setCell(e.slot, 'update'));
          yield* all(S.ring.aim(e.head!, e.tail!), aimArray(e.head!, e.tail!), S.ring.setSlot(e.slot, 'idle'), S.array?.setCell(e.slot, 'idle'));
        } else if (S.seq) yield* S.seq.push(e.end, e.value);
        ctx.size++;
        break;
      case 'pop':
        if (e.value === null) break;
        if (e.slot !== undefined && S.ring) {
          yield* all(S.ring.setSlot(e.slot, 'current'), S.array?.setCell(e.slot, 'current'));
          yield* all(S.ring.vacate(e.slot), S.array?.vacate(e.slot));
          yield* all(S.ring.aim(e.head!, e.tail!), aimArray(e.head!, e.tail!));
        } else if (S.seq) yield* S.seq.pop(e.end);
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
