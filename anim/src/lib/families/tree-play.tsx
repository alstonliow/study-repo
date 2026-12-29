import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {fly, ring} from '../fx';
import {SPACE} from '../layouts.ts';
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
  badgeSide?: 'left' | 'right'; // which side of the node a comparison badge sits on (default left)
  carry?: boolean; // the key of an insert or find is a chip that travels the visited nodes
  rest?: (id: string) => 'idle' | 'final' | 'dim'; // the state a node returns to when the walk leaves it (default idle): output keys stay marked
  slotOf?: (id: string) => number;
  after?: (e: TreeEvent) => ThreadGenerator | undefined; // a scene's own motion once an event's own is done (a trie's stored-word strip)
}

const keyOf = (c: TreeCtx, id: string) => c.tree?.nodes[id]?.keys.join(', ') ?? id;

/** Default narration of the tree family, from the events (scenes override it per event). */
export const SAY: PerEvent<TreeEvent, TreeCtx, string> = {
  op: (_, c) => `${c.op}.`,
  visit: (e, c) => `At ${keyOf(c, e.id)}.`,
  compare: e => `${e.key} ${e.result} ${e.with}: ${e.result === '=' ? 'found' : `go ${e.result === '<' ? 'left' : 'right'}`}.`,
  gather: () => 'The array, read as a tree: slot i has its children in slots 2i + 1 and 2i + 2.',
  retire: (e, c) => `${keyOf(c, e.id)} leaves the heap and flies to its place in the sorted tail.`,
  scatter: () => 'Back into the array: each key flies to its slot.',
  shape: (e, c) => ({insert: 'The new node is linked in.', delete: 'The node is taken out.', rotate: `Rotate at ${e.at ? keyOf(c, e.at) : 'the node'}.`,
                     split: `The node splits${e.up ? `: ${e.up.key} moves up` : ''}.`, merge: 'Two nodes merge.', replace: 'The tree changes.'})[e.how],
  swap: (e, c) => `${keyOf(c, e.a)} and ${keyOf(c, e.b)} trade places.`,
  recolor: (e, c) => `${keyOf(c, e.id)} turns ${e.color}.`,
  field: (e, c) => `${e.name} of ${keyOf(c, e.id)} becomes ${e.value}.`,
  found: (e, c) => (e.id ? `Found ${keyOf(c, e.id)}.` : 'Not found.'),
  name: () => 'Name the nodes.',
  done: () => 'Done.',
};

export function* playTree(S: TreeStage, events: TreeEvent[], beats: Beats<TreeEvent, TreeCtx>): ThreadGenerator {
  const {tree: v, array, slotOf, badge} = S;
  const ctx: TreeCtx = {tree: null, op: ''};
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  const linked = (id: string) => (array && slotOf ? slotOf(id) : null);
  let at: string | null = null; // the node the walk stands at
  let carried = ''; // the key of the operation, carried along the walk

  let shown = false; // a comparison badge is up
  for (const e of events) {
    const title = {
      op: () => (e.t === 'op' ? opText(e.op) : ''), build: () => 'Start', visit: () => 'Visit', compare: () => 'Compare',
      shape: () => (e.t === 'shape' ? e.how[0].toUpperCase() + e.how.slice(1) : ''), swap: () => 'Swap', recolor: () => 'Recolour',
      field: () => 'Update', name: () => 'Name', found: () => 'Found', done: () => 'Done', gather: () => 'Read as a tree', retire: () => 'Retire', scatter: () => 'Back to the array',
    }[e.t]();
    if (e.t === 'op') ctx.op = opText(e.op);
    B.step(e, title);
    const up = shown;
    shown = false;
    yield* all(B.focus(e), B.say(e), up && badge ? badge.hide() : undefined);
    switch (e.t) {
      case 'op':
        if (S.vars) yield* S.vars.set('op', ctx.op);
        if (at) yield* v.setNode(at, v.state(at) === 'current' ? (S.rest?.(at) ?? 'idle') : v.state(at));
        at = null;
        carried = String(e.op.args[0] ?? '');
        if (S.carry && ctx.tree?.root && carried) yield* v.carry(carried, ctx.tree.root);
        break;
      case 'build':
        ctx.tree = e.tree;
        yield* v.build(e.tree);
        break;
      case 'visit': {
        const prev = at;
        at = e.id;
        if (prev && v.link(prev, e.id) && !S.carry) yield* v.travel(prev, e.id, v.T.current);
        const s = linked(e.id);
        yield* all(
          S.carry ? v.carry(carried, e.id) : undefined,
          prev ? v.setNode(prev, S.rest?.(prev) ?? 'idle') : undefined,
          v.setNode(e.id, 'current'),
          ring(v.fx, v.pos(e.id), v.r, v.T.current),
          s !== null ? array!.setCell(s, 'current') : undefined,
          prev && linked(prev) !== null ? array!.setCell(linked(prev)!, 'idle') : undefined,
        );
        break;
      }
      case 'compare': {
        // the search key against the node's key, left of the node, a lead to its rim; it stays up until the next event
        const right = S.badgeSide === 'right';
        const west = v.west(e.id), rim = right ? v.pos(e.id).addX(v.half(e.id).x + 4) : west;
        if (badge) yield* badge.ask(rim, null, e.key, e.result, e.with, {
          at: rim.addX(right ? SPACE.l : -SPACE.l), align: right ? 1 : -1, flip: right ? {a: west, at: west.addX(-SPACE.l)} : undefined,
        });
        shown = true;
        break;
      }
      case 'gather': {
        // the array's cells fly up into the tree (structure morph); the array dims while the tree is the view
        if (!array || !slotOf) throw new Error('gather needs the linked array (layout C)');
        ctx.tree = e.tree;
        const ids = Object.keys(e.tree.nodes);
        yield* all(array.setCell(ids.map(slotOf), 'dim'), v.gather(v.spec(e.tree), id => array.at(slotOf(id))));
        yield* array.setCell(ids.map(slotOf), 'idle');
        break;
      }
      case 'retire': {
        if (!array || !slotOf) throw new Error('retire needs the linked array (layout C)');
        const s = slotOf(e.id), text = String(v.keys(e.id)[0]);
        const from = v.pos(e.id);
        ctx.tree = e.tree;
        if (at === e.id) at = null;
        yield* all(fly(v.fx, text, from, array.at(s), {font: face(text), size: FS.body, color: v.T.final}, DUR.travel),
                   v.show(e.tree), array.setCell(s, 'final'));
        break;
      }
      case 'scatter': {
        if (!array || !slotOf) throw new Error('scatter needs the linked array (layout C)');
        if (at) yield* v.setNode(at, 'idle');
        at = null;
        yield* v.scatter(id => array.at(slotOf(id)));
        ctx.tree = null;
        break;
      }
      case 'shape': {
        ctx.tree = e.tree;
        // a linked array follows: a new node's key lands in its slot, a removed node's slot empties
        if (array && slotOf && e.at && (e.how === 'insert' || e.how === 'delete')) {
          const k = e.tree.nodes[e.at]?.keys[0];
          if (e.how === 'insert' && k !== undefined) yield* all(v.show(e.tree), array.write(slotOf(e.at), k));
          else if (e.how === 'delete' && v.has(e.at)) yield* all(v.show(e.tree), array.vacate(slotOf(e.at)));
          if (at && !v.has(at)) at = null;
          break;
        }
        if (S.carry && e.how === 'insert' && v.chipAt()) {
          const from = v.chipAt()!;
          yield* all(v.show(e.tree, undefined, {from}), v.carry(null));
        } else if (e.up && v.has(e.up.from)) {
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
      case 'name':
        yield* all(...Object.entries(e.names).map(([k, id]) => v.name(k, id)));
        break;
      case 'field':
        yield* v.field(e.id, e.name, e.value);
        break;
      case 'found':
        if (e.id) yield* all(v.setNode(e.id, 'final'), ring(v.fx, v.pos(e.id), v.r, v.T.final));
        break;
      case 'done':
        yield* v.unname();
        if (at) yield* v.setNode(at, S.rest?.(at) ?? 'idle');
        yield* waitFor(DUR.end);
        break;
    }
    if (S.after) yield* S.after(e) ?? [];
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
