import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {CallStackView} from './callstack';
import {callText, type CallEvent} from './callstack-events.ts';

/** Default choreography of the call-stack family (meta/SPEC.md §18.2 item 3). */
export interface CallCtx {
  stack: string[]; // the calls on the stack, bottom first
}
export interface CallStage {
  stack: CallStackView;
  code?: Pseudocode;
  cap?: Caption;
}

const top = (c: CallCtx) => c.stack[c.stack.length - 1] ?? '';

/** Default narration of the call-stack family, from the events (scenes override it per event). */
export const SAY: PerEvent<CallEvent, CallCtx, string> = {
  call: (e, c) => (c.stack.length ? `${top(c)} calls ${callText(e.fn, e.args)}: a new frame on top.` : `Call ${callText(e.fn, e.args)}.`),
  local: (e, c) => `In ${top(c)}: ${e.name} = ${e.value}.`,
  return: (e, c) => `${top(c)} returns${e.value !== undefined ? ` ${e.value}` : ''}; its frame goes.`,
  done: () => 'The stack is empty again.',
};

export function* playCallStack(S: CallStage, events: CallEvent[], beats: Beats<CallEvent, CallCtx> = {}): ThreadGenerator {
  const {stack: v} = S;
  const ctx: CallCtx = {stack: []};
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  for (const e of events) {
    const title = e.t === 'call' ? callText(e.fn, e.args) : e.t === 'return' ? `Return${e.value !== undefined ? ` ${e.value}` : ''}` : e.t === 'local' ? `${e.name} = ${e.value}` : 'Done';
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'call':
        ctx.stack.push(callText(e.fn, e.args));
        yield* v.push(e.fn, e.args, e.locals);
        break;
      case 'local':
        yield* v.local(e.name, e.value);
        break;
      case 'return':
        yield* v.pop(e.value, e.into);
        ctx.stack.pop();
        break;
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
