import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats} from '../beats';
import {fly, ring} from '../fx';
import {DUR} from '../motion.ts';
import {opText} from '../ops.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import {FS} from '../theme';
import type {CompareBadge, VarsPanel} from '../widgets';
import {face} from '../widgets';
import type {ArrayView} from './array';
import type {TreeView} from './tree';
import type {TreeEvent, TreeShape} from './tree-events.ts';

/**
 * Default choreography of the tree family (meta/SPEC.md §18.2 item 3). With
 * `array` and `slotOf` (layout C), the tree is linked to an array view: a
 * heap's swaps and visits happen in both at once.
 */
export interface TreeCtx {
  tree: TreeShape | null;
  op: string; // the operation in progress, as insert(5)
}
export interface TreeStage {
  tree: TreeView;
  code?: Pseudocode;
  cap?: Caption;
  vars?: VarsPanel;
  badge?: CompareBadge;
  array?: ArrayView;
  slotOf?: (id: string) => number;
}

export function* playTree(S: TreeStage, events: TreeEvent[], beats: Beats<TreeEvent, TreeCtx>): ThreadGenerator {
  const {tree: v, array, slotOf, badge} = S;
  const ctx: TreeCtx = {tree: null, op: ''};
  const B = beatsOf(beats, S.code, S.cap, ctx);
  const linked = (id: string) => (array && slotOf ? slotOf(id) : null);
  let at: string | null = null; // the node the walk stands at

  for (const e of events) {
    const title = {
      op: () => (e.t === 'op' ? opText(e.op) : ''), build: () => 'Start', visit: () => 'Visit', compare: () => 'Compare',
      shape: () => (e.t === 'shape' ? e.how[0].toUpperCase() + e.how.slice(1) : ''), swap: () => 'Swap', recolor: () => 'Recolour',
      field: () => 'Update', found: () => 'Found', done: () => 'Done',
    }[e.t]();
    if (e.t === 'op') ctx.op = opText(e.op);
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'op':
        if (S.vars) yield* S.vars.set('op', ctx.op);
        if (at) yield* v.setNode(at, v.state(at) === 'current' ? 'idle' : v.state(at));
        at = null;
        break;
      case 'build':
        ctx.tree = e.tree;
        yield* v.build(e.tree);
        break;
      case 'visit': {
        const prev = at;
        at = e.id;
        if (prev && v.link(prev, e.id)) yield* v.travel(prev, e.id, v.T.current);
        const s = linked(e.id);
        yield* all(
          prev ? v.setNode(prev, 'idle') : undefined,
          v.setNode(e.id, 'current'),
          ring(v.fx, v.pos(e.id), v.r, v.T.current),
          s !== null ? array!.setCell(s, 'current') : undefined,
          prev && linked(prev) !== null ? array!.setCell(linked(prev)!, 'idle') : undefined,
        );
        break;
      }
      case 'compare': {
        const p = v.pos(e.id);
        yield* all(badge?.ask([p.x + v.r + 110, p.y - 20], e.key, e.result, e.with));
        yield* waitFor(DUR.move);
        yield* all(badge?.hide());
        break;
      }
      case 'shape': {
        ctx.tree = e.tree;
        if (e.up && v.has(e.up.from)) {
          const from = v.keyPos(e.up.from, Math.max(0, v.keys(e.up.from).map(String).indexOf(String(e.up.key))));
          const ghost = String(e.up.key);
          yield* all(v.show(e.tree), fly(v.fx, ghost, from, from.addY(-60), {font: face(ghost), size: FS.body, color: v.T.update}, DUR.move));
        } else yield* v.show(e.tree);
        if (e.at && v.has(e.at)) yield* ring(v.fx, v.pos(e.at), v.r, v.T.update);
        if (at && !v.has(at)) at = null;
        break;
      }
      case 'swap': {
        const sa = linked(e.a), sb = linked(e.b);
        yield* all(v.swapKeys(e.a, e.b), sa !== null && sb !== null ? array!.swap(sa, sb) : undefined);
        if (at === e.a) {
          yield* all(v.setNode(e.a, 'idle'), v.setNode(e.b, 'current'),
                     sa !== null ? array!.setCell(sa, 'idle') : undefined, sb !== null ? array!.setCell(sb, 'current') : undefined);
          at = e.b;
        }
        break;
      }
      case 'recolor':
        yield* all(v.setNode(e.id, e.color), ring(v.fx, v.pos(e.id), v.r, v.T.update));
        break;
      case 'field':
        yield* v.field(e.id, e.name, e.value);
        break;
      case 'found':
        if (e.id) yield* all(v.setNode(e.id, 'final'), ring(v.fx, v.pos(e.id), v.r, v.T.final));
        break;
      case 'done':
        if (at) yield* v.setNode(at, 'idle');
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
