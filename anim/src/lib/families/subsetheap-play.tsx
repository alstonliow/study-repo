import {all, waitFor, type ThreadGenerator} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {SubsetHeap} from './subsetheap';
import type {SubsetEvent} from './subsetheap-events.ts';

const set = (s: number[]) => `{${s.join(',')}}`;

/** Default narration of the subsetheap family. */
export const SAY: PerEvent<SubsetEvent, {}, string> = {
  init: e => `The sums of a = ${e.a.join(', ')}: the ${e.k} smallest come from a heap of subsets.`,
  push: e => `Push ${set(e.entry.subset)}, sum ${e.entry.sum}${e.kind === 'start' ? ' (the empty set)' : e.kind === 'extend' ? ': the parent plus the next element' : ': the last element replaced by the next'}.`,
  pop: e => `Pop ${set(e.entry.subset)}: the sum ${e.entry.sum} is number ${e.rank}.`,
  done: e => `The ${e.sums.length} smallest sums: ${e.sums.join(', ')}.`,
};

export interface SubsetStage {
  view: SubsetHeap;
  code?: Pseudocode;
  cap?: Caption;
}

/** Default choreography of the subsetheap family (meta/SPEC.md §18.2 item 3). */
export function* playSubsets(S: SubsetStage, events: SubsetEvent[], beats: Beats<SubsetEvent, {}>): ThreadGenerator {
  const B = beatsOf(beats, S.code, S.cap, {}, SAY);
  const title = (e: SubsetEvent) => ({init: 'Start', push: 'Push', pop: 'Pop', done: 'Done'} as const)[e.t];
  for (const e of events) {
    B.step(e, title(e));
    yield* all(B.focus(e), B.say(e));
    if (e.t === 'push') yield* S.view.push(e.entry, e.kind, e.heap);
    else if (e.t === 'pop') yield* S.view.pop(e.entry, e.rank, e.heap);
    else if (e.t === 'done') yield* waitFor(DUR.end);
    yield* waitFor(B.key(e, title(e)) ? DUR.key : DUR.quick);
  }
}
