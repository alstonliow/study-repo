import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats} from '../beats';
import {ring} from '../fx';
import {DUR} from '../motion.ts';
import {opText} from '../ops.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {CompareBadge, VarsPanel} from '../widgets';
import type {PointerView} from './pointer';
import type {PointerEvent, PtrShape} from './pointer-events.ts';

/** Default choreography of the pointer family (meta/SPEC.md §18.2 item 3). */
export interface PointerCtx {
  shape: PtrShape | null;
  op: string;
}
export interface PointerStage {
  view: PointerView;
  code?: Pseudocode;
  cap?: Caption;
  vars?: VarsPanel;
  badge?: CompareBadge;
}

export function* playPointer(S: PointerStage, events: PointerEvent[], beats: Beats<PointerEvent, PointerCtx>): ThreadGenerator {
  const {view: v, badge} = S;
  const ctx: PointerCtx = {shape: null, op: ''};
  const B = beatsOf(beats, S.code, S.cap, ctx);
  let at: string | null = null;
  const leave = () => (at && v.has(at) ? v.setNode(at, 'idle') : undefined);

  for (const e of events) {
    if (e.t === 'op') ctx.op = opText(e.op);
    const title = e.t === 'op' ? ctx.op : e.t === 'shape' ? e.how[0].toUpperCase() + e.how.slice(1)
      : {build: 'Start', visit: 'Visit', follow: 'Follow', compare: 'Compare', found: 'Found', done: 'Done'}[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'op':
        if (S.vars) yield* S.vars.set('op', ctx.op);
        yield* all(leave());
        at = null;
        break;
      case 'build':
        ctx.shape = e.shape;
        yield* v.build(e.shape);
        break;
      case 'visit':
        yield* all(leave(), v.setNode(e.id, 'current'), ring(v.fx, v.pos(e.id), v.r, v.T.current));
        at = e.id;
        break;
      case 'follow':
        yield* v.setLink(e.from, e.to, 'active', DUR.quick);
        yield* v.travel(e.from, e.to, v.T.current);
        yield* all(v.setLink(e.from, e.to, 'idle'), leave(), v.setNode(e.to, 'current'));
        at = e.to;
        break;
      case 'compare': {
        const p = v.pos(e.id);
        yield* all(badge?.ask([p.x, p.y - 90], e.key, e.result, e.with));
        yield* waitFor(DUR.move);
        yield* all(badge?.hide());
        break;
      }
      case 'shape':
        ctx.shape = e.shape;
        yield* v.show(e.shape);
        if (e.at && v.has(e.at)) yield* ring(v.fx, v.pos(e.at), v.r, v.T.update);
        if (at && !v.has(at)) at = null;
        break;
      case 'found':
        if (e.id) yield* all(v.setNode(e.id, 'final'), ring(v.fx, v.pos(e.id), v.r, v.T.final));
        break;
      case 'done':
        yield* all(leave());
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
