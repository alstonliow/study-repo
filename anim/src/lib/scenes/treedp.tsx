// Tree DP (maximum independent set): B(v) and W(v) roll in beside each node, and when a child returns its values fly to its parent.
import type {View2D} from '@motion-canvas/2d';
import {Vector2, all} from '@motion-canvas/core';
import {fly} from '../fx';
import {TreeView} from '../families/tree';
import type {TreeEvent} from '../families/tree-events.ts';
import {SPACE} from '../layouts.ts';
import {DUR} from '../motion.ts';
import {FONT, FS} from '../theme';
import {augScene} from './augtree';
import algorithm, {example} from '../../../scenes/fig-tree-dp-2.algo.ts';

const num = (id: string) => id.slice(1);

export function* treeDpScene(view: View2D) {
  yield* augScene(view, {
    algorithm, input: example,
    intro: 'B(v) is the best set that contains v, W(v) the best set that does not; both come from the children.',
    setup: ({T, F, events}) => {
      const tree = new TreeView(T, {...F.L.stage, w: F.L.stage.w - 140}, {radius: 44}); // room at the right for the last node's fields
      F.put('stage', tree.root);
      // one scan: which visit is a return from a child, and the numbers each field event is made of
      const ret = new Map<TreeEvent, {parent: string; child: string; w: number; best: number; bestPill: number}>();
      const info = scan(events);
      for (const [e, i] of info.visit) if (i.child) ret.set(e, {parent: i.id, child: i.child, ...i.vals!});
      const pill = (id: string, k: number) => tree.pos(id).add(new Vector2(tree.half(id).x + SPACE.xs + 44, k * 44));
      const style = {font: FONT.serif, size: FS.min, color: T.update};
      return {
        tree,
        after: e => {
          const r = ret.get(e);
          if (!r) return undefined;
          return all(
            fly(tree.fx, `+${r.w}`, pill(r.child, 1), pill(r.parent, 0), style, DUR.travel),
            fly(tree.fx, `+${r.best}`, pill(r.child, r.bestPill), pill(r.parent, 1), style, DUR.travel),
          );
        },
      };
    },
    beats: events => {
      const info = scan(events);
      const keys = new Map<TreeEvent, string>();
      const lastW = (v: string) => [...events].reverse().find(e => e.t === 'field' && e.id === v && e.name === 'W')!;
      const done = (v: string) => info.field.get(lastW(v))!;
      const firstLeafW = events.find(e => e.t === 'field' && e.name === 'W' && info.field.get(e)!.phase === 'enter' && info.leaf.has(e.id))!;
      keys.set(events[0], 'The tree of the example, rooted at 1. Every vertex will get B (best set containing it) and W (best set without it).');
      keys.set(firstLeafW, 'A leaf has no children: B = 1 (the leaf alone), W = 0. The first leaf reached is 10.');
      for (const v of ['v7', 'v4', 'v2'])
        keys.set(lastW(v), `All children of ${num(v)} are in: B(${num(v)}) = ${done(v).b}, W(${num(v)}) = ${done(v).w}.`);
      keys.set(lastW('v1'), `The root is done: B(1) = ${done('v1').b}, W(1) = ${done('v1').w}.`);
      keys.set(events[events.length - 2], `The answer is the larger of the root's two values: ${Math.max(done('v1').b, done('v1').w)}.`);
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {
          build: '^Input', op: '#7',
          visit: e => (info.visit.get(e)!.child ? '#3' : '#1'),
          field: e => (info.field.get(e)!.phase === 'enter' ? '#2' : '#5'),
          found: '#8', done: '#8',
        },
        say: {
          op: () => 'solve(1, none): the recursion starts at the root and goes down before it fills anything.',
          visit: e => {
            const i = info.visit.get(e)!;
            return i.child ? `Back at ${num(i.id)}: its child ${num(i.child)} is finished, so B(${num(i.child)}) and W(${num(i.child)}) are final and fly up.`
              : `solve(${num(i.id)}) is called${i.from ? ` for the child of ${num(i.from)}` : ''}.`;
          },
          field: e => {
            const i = info.field.get(e)!, v = num((e as {id: string}).id), name = (e as {name: string}).name;
            if (i.phase === 'enter') return name === 'B' ? `B(${v}) = 1: the set {${v}} alone.` : `W(${v}) = 0: nothing chosen yet.`;
            const u = num(i.child!);
            return name === 'B'
              ? `B(${v}) = ${i.old} + W(${u}) = ${i.old} + ${i.w} = ${i.b}: with ${v} chosen, ${u} cannot be.`
              : `W(${v}) = ${i.old} + max{B(${u}), W(${u})} = ${i.old} + ${i.best} = ${i.w}: without ${v}, ${u} takes its better case.`;
          },
          found: () => `max{B(1), W(1)} = max{${done('v1').b}, ${done('v1').w}} = ${Math.max(done('v1').b, done('v1').w)}.`,
          done: () => 'Every vertex has its two values; the root decides.',
        },
        key: {build: key, field: key, found: key},
        slow: {build: slow, field: slow, found: slow},
      };
    },
  });
}

interface Vals {w: number; best: number; bestPill: number}
interface FieldInfo {phase: 'enter' | 'return'; child?: string; old: number; b: number; w: number; best: number}

/** Walk the events once: the DFS stack, the B and W of every vertex, and what each visit and field event is made of. */
function scan(events: TreeEvent[]) {
  const visit = new Map<TreeEvent, {id: string; child?: string; from?: string; vals?: Vals}>();
  const field = new Map<TreeEvent, FieldInfo>();
  const leaf = new Set<string>();
  const B = new Map<string, number>(), W = new Map<string, number>();
  const stack: string[] = [];
  let tree = events.find(e => e.t === 'build') as Extract<TreeEvent, {t: 'build'}>;
  for (const e of events) {
    if (e.t === 'visit') {
      const top = stack[stack.length - 1];
      if (top !== undefined && tree.tree.nodes[top].children.includes(e.id)) {
        stack.push(e.id);
        visit.set(e, {id: e.id, from: top});
      } else if (top === undefined) {
        stack.push(e.id);
        visit.set(e, {id: e.id});
      } else {
        let child: string | undefined;
        while (stack[stack.length - 1] !== e.id) child = stack.pop();
        const b = B.get(child!)!, w = W.get(child!)!;
        visit.set(e, {id: e.id, child, vals: {w, best: Math.max(b, w), bestPill: b >= w ? 0 : 1}});
      }
    } else if (e.t === 'field') {
      const old = (e.name === 'B' ? B : W).get(e.id) ?? 0;
      const entering = !visit.get(lastVisit(visit))!.child;
      const b = e.name === 'B' ? (e.value as number) : B.get(e.id)!, w = e.name === 'W' ? (e.value as number) : W.get(e.id)!;
      (e.name === 'B' ? B : W).set(e.id, e.value as number);
      const i = visit.get(lastVisit(visit))!;
      const u = i.child;
      const best = u ? Math.max(B.get(u)!, W.get(u)!) : 0;
      field.set(e, {phase: entering ? 'enter' : 'return', child: u, old, b: B.get(e.id) ?? b, w: W.get(e.id) ?? w, best});
      if (entering && tree.tree.nodes[e.id].children.every(c => !c)) leaf.add(e.id);
    }
  }
  return {visit, field, leaf};
}
const lastVisit = (m: Map<TreeEvent, unknown>) => [...m.keys()][m.size - 1];
