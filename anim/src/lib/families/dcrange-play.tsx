import {all, waitFor, type ThreadGenerator} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {DcRange} from './dcrange';
import type {DcEvent} from './dcrange-events.ts';

/** Default narration of the dcrange family. */
export const SAY: PerEvent<DcEvent, {}, string> = {
  init: e => `Layer ${e.layer}: the indices ${e.first}..${e.n} are computed from layer ${e.layer - 1}.`,
  call: e => `solve(${e.l}, ${e.r}, ${e.lo}, ${e.hi}): the best split of these indices lies in ${e.lo}..${e.hi}.`,
  scan: e => `Middle ${e.m}: the splits ${e.from}..${e.to} are scanned; the least is at p = ${e.best}.`,
  fill: e => `f(${e.m}) = ${e.value}, split ${e.opt}.`,
  done: () => 'Done.',
};

export interface DcStage {
  view: DcRange;
  depthOf: Map<string, number>;
  code?: Pseudocode;
  cap?: Caption;
}

/** Default choreography of the dcrange family (meta/SPEC.md §18.2 item 3). */
export function* playDc(S: DcStage, events: DcEvent[], beats: Beats<DcEvent, {}>): ThreadGenerator {
  const B = beatsOf(beats, S.code, S.cap, {}, SAY);
  const v = S.view;
  const title = (e: DcEvent) => ({init: 'Start', call: 'Call', scan: 'Scan', fill: 'Value', done: 'Done'} as const)[e.t];
  for (const e of events) {
    B.step(e, title(e));
    yield* all(B.focus(e), B.say(e));
    if (e.t === 'call') yield* v.call(e.id, e.depth, e.l, e.r, e.lo, e.hi, `i ∈ [${e.l}, ${e.r}]`);
    else if (e.t === 'scan') yield* v.scan(e.id, S.depthOf.get(e.id)!, e.m, e.from, e.to, e.best, e.cands.map(c => `p=${c.p}: ${c.sum}`).join('   '));
    else if (e.t === 'fill') {
      yield* v.fill(e.m, e.value);
      yield* v.settle(e.id);
    } else if (e.t === 'done') yield* waitFor(DUR.end);
    yield* waitFor(B.key(e, title(e)) ? DUR.key : DUR.quick);
  }
}
