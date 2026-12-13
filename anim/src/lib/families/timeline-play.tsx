import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {VarsPanel} from '../widgets';
import type {TimelineView} from './timeline';
import type {TimelineEvent} from './timeline-events.ts';

/** Default choreography of the timeline family (meta/SPEC.md §18.2 item 3). */
export interface TimelineCtx {
  taken: string[];
}
export interface TimelineStage {
  line: TimelineView;
  code?: Pseudocode;
  cap?: Caption;
  vars?: VarsPanel;
}

export function* playTimeline(S: TimelineStage, events: TimelineEvent[], beats: Beats<TimelineEvent, TimelineCtx>): ThreadGenerator {
  const {line: tl, vars} = S;
  const ctx: TimelineCtx = {taken: []};
  const B = beatsOf(beats, S.code, S.cap, ctx);
  for (const e of events) {
    if (e.t === 'var') {
      if (vars) yield* vars.set(e.name, e.value);
      continue;
    }
    const title = ({show: 'Intervals', sort: 'Sort', consider: 'Consider', accept: 'Take', reject: 'Skip', sweep: 'Sweep', done: 'Done'} as const)[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'show':
        yield* tl.show(e.bars);
        break;
      case 'sort':
        yield* tl.sort(e.order);
        break;
      case 'consider':
        yield* tl.set(e.id, 'current');
        break;
      case 'accept':
        ctx.taken.push(e.id);
        yield* tl.set(e.id, 'final');
        break;
      case 'reject':
        yield* tl.reject(e.id, e.by);
        break;
      case 'sweep':
        yield* tl.sweep(e.at);
        break;
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
