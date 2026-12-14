import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import {opText} from '../ops.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {VarsPanel} from '../widgets';
import type {MemoryView} from './memory';
import type {MemEvent} from './memory-events.ts';

/** Default choreography of the memory family (meta/SPEC.md §18.2 item 3). */
export interface MemoryCtx {
  view: MemoryView;
  blocks: Record<string, {at: number; n: number; label: string}>;
}
export interface MemoryStage {
  view: MemoryView;
  code?: Pseudocode;
  cap?: Caption;
  vars?: VarsPanel;
}

const name = (c: MemoryCtx, id: string) => c.blocks[id]?.label || id;

/** Default narration of the memory family, from the events (scenes override it per event). */
export const SAY: PerEvent<MemEvent, MemoryCtx, string> = {
  alloc: (e, c) => `Allocate ${e.n} word${e.n > 1 ? 's' : ''} for ${e.label ?? e.id}, at ${c.view.addr(e.at)}.`,
  free: (e, c) => `Free ${name(c, e.id)}: its words can be handed out again.`,
  write: (e, c) => (e.value === undefined && e.from !== undefined ? `Copy ${c.view.value(e.from)} from ${c.view.addr(e.from)} to ${c.view.addr(e.at)}.`
    : `Store ${e.value} at ${c.view.addr(e.at)}.`),
  point: (e, c) => (e.to === null ? `${c.view.addr(e.at)} holds 0x0: it points nowhere.` : `${c.view.addr(e.at)} holds the address ${c.view.addr(e.to)}: a pointer.`),
  read: (e, c) => `Read ${c.view.addr(e.at)}.`,
  var: e => `${e.name} = ${e.value}.`,
  drop: (e, c) => `${c.view.addr(e.at)} is no longer part of the array.`,
  op: e => `${opText(e.op)}.`,
  test: e => `${e.text}: ${e.yes ? 'yes' : 'no'}.`,
  done: () => 'Done.',
};

export function* playMemory(S: MemoryStage, events: MemEvent[], beats: Beats<MemEvent, MemoryCtx> = {}): ThreadGenerator {
  const {view: v} = S;
  const ctx: MemoryCtx = {view: v, blocks: {}};
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  let lit: number[] = []; // words lit by the last event, back to idle at the next
  for (const e of events) {
    const title = {alloc: 'Allocate', free: 'Free', write: 'Write', point: 'Point', read: 'Read', var: 'Set', drop: 'Forget', op: 'Operation', test: 'Test', done: 'Done'}[e.t];
    B.step(e, title);
    const back = lit.length ? v.setWord(lit, 'idle') : undefined;
    lit = [];
    yield* all(B.focus(e), B.say(e), e.t === 'var' ? undefined : back);
    switch (e.t) {
      case 'alloc':
        ctx.blocks[e.id] = {at: e.at, n: e.n, label: e.label ?? ''};
        yield* v.alloc(e.id, e.at, e.n, e.label);
        break;
      case 'free':
        yield* v.free(e.id);
        delete ctx.blocks[e.id];
        break;
      case 'write':
        if (e.value === undefined) {
          if (e.from === undefined) throw new Error('memory: a write needs a value or a word to copy');
          yield* v.setWord(e.from, 'current');
          yield* v.copy(e.from, e.at);
          yield* all(v.setWord(e.from, 'idle'), v.setWord(e.at, 'update'));
        } else {
          yield* v.write(e.at, e.value, e.from);
          yield* v.setWord(e.at, 'update');
        }
        lit = [e.at];
        break;
      case 'point':
        yield* all(v.point(e.at, e.to), v.setWord(e.at, 'update'));
        lit = [e.at];
        break;
      case 'read':
        yield* v.setWord(e.at, 'current');
        lit = [e.at];
        break;
      case 'var':
        if (S.vars) yield* S.vars.set(e.name, e.value);
        break;
      case 'drop':
        yield* v.setWord(e.at, 'dim');
        break;
      case 'op':
        break;
      case 'test':
        break;
      case 'done':
        if (back) yield* back;
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
