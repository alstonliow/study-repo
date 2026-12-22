import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {MaskGrid} from './masks';
import {type MaskEvent, bits} from './masks-events.ts';

/** Default narration of the masks family. */
export const SAY: PerEvent<MaskEvent, {}, string> = {
  init: e => `${1 << e.n} masks, one per subset of ${e.n} elements.`,
  phase: e => (e.sign > 0 ? 'The zeta transform: sum over the subsets of every mask.' : 'The Möbius transform: the same rounds with subtraction.'),
  round: e => `Round for bit ${e.bit}: every mask with that bit takes the mask without it.`,
  pair: e => `g(${e.mask}) ${e.sign > 0 ? '+' : '−'}= g(${e.from}): ${e.old} ${e.sign > 0 ? '+' : '−'} ${e.add} = ${e.value}.`,
  done: () => 'Done.',
};

export interface MasksStage {
  grid: MaskGrid;
  code?: Pseudocode;
  cap?: Caption;
}

/** Default choreography of the masks family (meta/SPEC.md §18.2 item 3). */
export function* playMasks(S: MasksStage, events: MaskEvent[], beats: Beats<MaskEvent, {}>): ThreadGenerator {
  const B = beatsOf(beats, S.code, S.cap, {}, SAY);
  const g = S.grid;
  const title = (e: MaskEvent) => ({init: 'Start', phase: 'Phase', round: 'Round', pair: 'Pair', done: 'Done'} as const)[e.t];
  for (const e of events) {
    B.step(e, title(e));
    yield* all(B.focus(e), B.say(e));
    if (e.t === 'round') yield* g.round(e.bit, `bit ${e.bit}: ${e.sign > 0 ? 'add' : 'subtract'} the mask without it`);
    else if (e.t === 'pair') yield* g.pair(e.mask, e.from, e.add, e.value, e.sign, e.fast);
    else if (e.t === 'phase') yield* g.calm(e.sign > 0 ? 'zeta transform' : 'Möbius transform');
    else if (e.t === 'done') {
      yield* g.calm();
      yield* waitFor(DUR.end);
    }
    yield* waitFor(B.key(e, title(e)) ? DUR.key : DUR.quick);
  }
  void bits;
}
