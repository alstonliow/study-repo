import {Txt} from '@motion-canvas/2d';
import {all, waitFor, type ThreadGenerator} from '@motion-canvas/core';
import {fmt} from '../algo.ts';
import {fly, ring, roll, shake} from '../fx';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {mark} from '../marks';
import {DUR} from '../motion.ts';
import {ArrayTable, Caption, type DictStrip, QueueView} from '../panels';
import type {Pseudocode} from '../pseudo';
import {FONT, Theme} from '../theme';
import type {CallStackView} from './callstack';
import {EdgeLegend} from './edge-legend';
import {GraphView, OrderStrip} from './graph';
import type {GraphEvent} from './graph-events.ts';

/**
 * Default choreography of the graph family (meta/SPEC.md §18.2 item 3): each
 * event becomes the same motion in every scene, so a scene supplies only what
 * is its own: which pseudocode lines an event runs, the narration, and which
 * moments are key frames.
 */
/** What the run has done so far, for narration: values, parents, this round's improvements [v, old, new]. */
export interface GraphCtx {
  value: Record<string, number>;
  parent: Record<string, string | null>;
  improved: [string, number, number][];
}

/** Default narration of the graph family, from the events (scenes override it per event). */
export const SAY: PerEvent<GraphEvent, GraphCtx, string> = {
  init: e => {
    const known = Object.keys(e.value).filter(v => e.value[v] !== Infinity);
    return `Only ${known.join(', ')} ${known.length > 1 ? 'are' : 'is'} known: ${known.map(v => `d(${v}) = ${fmt(e.value[v])}`).join(', ')}; every other d = ∞.`;
  },
  pick: e => `${e.u} has the smallest key left: d(${e.u}) = ${fmt(e.value)}.`,
  consider: e => `Relax ${e.u} → ${e.v}: is ${fmt(e.via)} below d(${e.v}) = ${fmt(e.old)}?`,
  improve: e => `Yes: d(${e.v}) ← ${fmt(e.value)}, by way of ${e.u}.`,
  keep: e => `No: d(${e.v}) stays ${fmt(e.value)}.`,
  settle: (e, c) => (e.u in c.value ? `${e.u} is done: d(${e.u}) = ${fmt(c.value[e.u])} is final.` : `${e.u} is done.`),
  discover: e => `Discover ${e.u}${e.from ? ` from ${e.from}` : ''}${e.time !== undefined ? ` at time ${e.time}` : ''}${e.layer !== undefined ? `, in layer ${e.layer}` : ''}.`,
  close: e => `${e.u} finishes${e.time !== undefined ? ` at time ${e.time}` : ''}.`,
  classify: e => `${e.u} → ${e.v} is a ${e.kind} edge.`,
  accept: e => `Take ${e.u}–${e.v}: it joins two trees.`,
  reject: e => `Skip ${e.u}–${e.v}: it would close a cycle.`,
  order: e => `${e.u} goes to the ${e.at} of the order.`,
  transpose: () => 'Every edge is reversed.',
  component: e => `Component ${e.index}: ${e.nodes.join(', ')}.`,
  walk: e => `Use the edge ${e.u}–${e.v}: push ${e.v}.`,
  emit: e => `${e.u} has no unused edge: pop it and append it to C.`,
  cycle: e => `Back edge: the cycle ${[...e.path, e.path[0]].join(' → ')}.`,
  round: e => (e.changed ? `Pass ${e.i} is over: ${e.changed} estimate${e.changed > 1 ? 's' : ''} improved.` : `Pass ${e.i} is over: nothing improved.`),
  low: (e, c) => (e.via === 'start' ? `low(${e.u}) starts at its own time, ${e.value}.`
    : e.via === 'back' ? `The back edge to ${e.from} lowers low(${e.u}) to ${e.value}.`
    : `Back from ${e.from}: low(${e.u}) = min(low(${e.u}), low(${e.from})) = ${e.value}.`),
  bridge: e => `${e.u}–${e.v} is a bridge.`,
  cut: e => `${e.u} is an articulation point.`,
  clause: e => `The clause (${e.a} ∨ ${e.b}) adds ${e.edges.map(([u, v]) => `${u} → ${v}`).join(' and ')}.`,
  assign: e => `comp(${e.u}) and comp(¬${e.u}) differ: ${e.u} = ${e.value ? 'true' : 'false'}, the literal in the later component.`,
  piece: e => `Work on the piece ${e.nodes.join(', ')}: ${e.nodes.length} vertices, rooted at ${e.root}.`,
  size: e => `size(${e.u}) = ${e.value}.`,
  move: e => `size(${e.v}) = ${e.size} is more than ${e.half}: move from ${e.u} to ${e.v}.`,
  centroid: e => `No child has more than half: ${e.u} is the centroid.`,
  canon: e => (e.list.length ? `${e.u}: the sorted child ids (${e.list.join(', ')}) ${e.fresh ? `are new: they get the next id, ${e.id}` : `are in the dictionary: id ${e.id}`}.` : `${e.u} has no children: the empty list ${e.fresh ? `is new and gets the id ${e.id}` : `is in the dictionary: id ${e.id}`}.`),
  hash: e => (e.terms.length ? `H(${e.u}) = 1 + ${e.terms.join(' + ')} = ${e.value}.` : `${e.u} is a leaf: H(${e.u}) = 1.`),
  equal: e => `The roots ${e.a} and ${e.b} ${e.same ? 'have the same value' : 'differ'}: ${e.text}.`,
  process: e => `${e.u}: its predecessors with an idom are ${e.defined.join(', ')}${e.undefinedPreds.length ? `; ${e.undefinedPreds.join(', ')} has none yet` : ''}.`,
  meet: e => `Intersect(${e.a}, ${e.b}): climb the idom chains by reverse postorder number; the fingers meet at ${e.result}.`,
  setidom: e => (e.old === e.value ? `idom(${e.u}) stays ${e.value}.` : e.old ? `idom(${e.u}) changes from ${e.old} to ${e.value}.` : `idom(${e.u}) = ${e.value}.`),
  prune: () => 'A vertex in one block only is a leaf of the tree: it is dropped.',
  push: e => `${e.u} goes onto the stack S.`,
  block: e => `Block ${e.index}: ${[...e.nodes, e.top].join(', ')}.`,
  finish: () => 'Done.',
};

export interface GraphStage {
  T: Theme;
  g: GraphView;
  code?: Pseudocode;
  table?: ArrayTable; // rows 'd' and 'π' (or `rows`), one column per vertex
  /** Names of the table's value row and parent row (default 'd', 'π'; null: no parent row). */
  rows?: [string, string | null];
  /** Which vertices light up as frontier at the start (default: every finite value). */
  lit?: (v: string, value: number) => boolean;
  /** The look of a vertex whose value just improved (default frontier). */
  after?: (v: string, value: number) => 'frontier' | 'idle';
  /** The tag every vertex shows before its value is known (default ∞). */
  tag0?: string;
  queue?: QueueView;
  strip?: OrderStrip; // the topological order, a circuit
  stack?: OrderStrip; // Euler tour: the stack of the walk
  cap?: Caption;
  /** Spanning trees: an edge is `chosen` when its head leaves the queue (Prim); default `tree` edges stay tentative. */
  mst?: boolean;
  /** Extra motion for an accepted or rejected edge (Kruskal's edge table). */
  verdict?: (e: Extract<GraphEvent, {t: 'accept' | 'reject'}>) => ThreadGenerator | undefined;
  /** DFS: the call stack of `visit` (a frame per discover, popped at the close), the edge-type legend, which times show. */
  calls?: CallStackView;
  legend?: EdgeLegend;
  times?: 'df' | 'f' | 'none';
  /** DFS: the tree edges keep their style to the end (no recolouring, no dimming of the others). */
  keepTree?: boolean;
  /** A scene's own motion once an event's default is done (a block-cut tree that grows). */
  dict?: DictStrip; // tree hashing: the dictionary of canonical ids
  extra?: (e: GraphEvent) => ThreadGenerator | undefined;
  /** The text on the edge while it is tested (default: `d(u) + w = via`, for weighted searches). */
  sum?: (e: Extract<GraphEvent, {t: 'consider'}>, value: Record<string, number>) => string;
}

export function* playGraph(S: GraphStage, events: GraphEvent[], beats: Beats<GraphEvent, GraphCtx> = {}) {
  const {T, g, table, queue, strip} = S;
  const [VAL, PAR] = S.rows ?? ['d', 'π'];
  const fx = g.fx;
  const ctx: GraphCtx = {value: {}, parent: {}, improved: []};
  const {value, parent} = ctx;
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  let sum: Txt | null = null;
  let under: Txt | null = null; // the weight a sum stands in for (GraphView.besideEdge)
  const say = (e: GraphEvent) => B.say(e);
  const focus = (t: GraphEvent['t']) => B.focus({t} as GraphEvent);
  // a step before the event's motion (slow when the scene says so); a key frame after it, or the step if it had none
  const stepped = new Set<object>();
  const step = (e: GraphEvent, title: string) => {
    stepped.add(e);
    B.step(e, title);
  };
  const key = (e: GraphEvent, title: string) => {
    const k = B.key(e, title);
    if (!k && !stepped.has(e)) mark(title, {of: e});
    return k;
  };
  const k = g.k; // the size tier of the drawing
  const cuts = new Set<string>(); // articulation points keep their mark when they finish
  let lastPreds: string[] = []; // dominators: the predecessors lit for the vertex being worked on
  // a queue update right after init belongs to it (the key frame of init shows Q full)
  const queued = new Set<number>();
  for (const [i, e] of events.entries()) {
    if (queued.has(i)) continue;
    switch (e.t) {
      case 'init': {
        Object.assign(value, e.value);
        for (const v of g.ids()) parent[v] = null;
        step(e, 'Set up');
        yield* all(focus('init'), say(e));
        if (PAR) table?.fillRow(PAR, '–');
        yield* all(g.showTags(S.tag0 ?? '∞'), ...g.ids().map(v => table?.set(VAL, v, fmt(e.value[v]), undefined, false)));
        const known = g.ids().filter(v => e.value[v] !== Infinity);
        const next = events[i + 1];
        if (next?.t === 'queue') queued.add(i + 1);
        yield* all(
          ...known.map(v => (S.lit?.(v, e.value[v]) ?? true)
            ? all(g.setNode(v, 'frontier'), roll(g.tag(v), fmt(e.value[v]), T.frontier), ring(fx, g.pos(v), g.r, T.frontier))
            : roll(g.tag(v), fmt(e.value[v]), T.sub)),
          ...known.map(v => table?.set(VAL, v, fmt(e.value[v]), (S.lit?.(v, e.value[v]) ?? true) ? T.frontier : undefined)),
          next?.t === 'queue' && queue ? queue.update(next.entries) : undefined,
        );
        if (key(e, 'Initialize')) yield* waitFor(DUR.key);
        break;
      }
      case 'queue':
        if (queue) yield* queue.update(e.entries);
        break;
      case 'pick': {
        ctx.improved = [];
        step(e, `Pick ${e.u}`);
        yield* all(focus('pick'), say(e));
        const chip = queue?.chipAt(e.u);
        if (chip) yield* fly(fx, e.u, chip, g.pos(e.u), {font: FONT.math, size: 34 * k, color: T.current, toSize: 44 * k}, DUR.travel);
        yield* all(g.setNode(e.u, 'current'), g.pulse(e.u, T.current), g.focus(e.u));
        yield* waitFor(DUR.move);
        break;
      }
      case 'consider': {
        step(e, `Relax ${e.u}→${e.v}`);
        yield* all(focus('consider'), g.setEdge(e.u, e.v, 'active'), say(e));
        yield* g.travel(e.u, e.v);
        sum = (
          <Txt text={S.sum ? S.sum(e, value) : `${fmt(value[e.u])} + ${e.w} = ${fmt(e.via)}`}
               fontFamily={FONT.serif} fontSize={36 * k} fill={T.frontier} opacity={0} shadowColor={T.bg} shadowBlur={12} />
        ) as Txt;
        fx.add(sum);
        const {at, over} = g.besideEdge(e.u, e.v, sum.width(), sum.height());
        sum.position(at);
        under = over ? g.edge(e.u, e.v).w : null;
        yield* all(sum.opacity(1, DUR.quick), under?.scale(0, DUR.quick));
        yield* waitFor(DUR.move);
        break;
      }
      case 'improve': {
        const old = parent[e.v];
        parent[e.v] = e.u;
        value[e.v] = e.value;
        ctx.improved.push([e.v, e.old, e.value]);
        step(e, `Update ${e.v}`);
        yield* all(focus('improve'), sum?.fill(T.update, DUR.quick));
        yield* all(
          fly(fx, fmt(e.value), sum!.position(), g.tag(e.v).position(), {font: FONT.serif, size: 36 * k, color: T.update, toSize: 38 * k}, DUR.travel),
          sum!.opacity(0, DUR.move),
          under?.scale(1, DUR.move),
          old ? g.setEdge(old, e.v, 'idle') : undefined,
        );
        g.tag(e.v).text(fmt(e.value));
        yield* all(
          g.setNode(e.v, S.after?.(e.v, e.value) ?? 'frontier'),
          ring(fx, g.pos(e.v), g.r, T.update),
          g.setEdge(e.u, e.v, 'tree'),
          table?.set(VAL, e.v, fmt(e.value), T.ink),
          PAR ? table?.set(PAR, e.v, e.u, T.ink) : undefined,
          say(e),
        );
        sum!.remove();
        sum = null;
        break;
      }
      case 'keep': {
        step(e, `Keep ${e.v}`);
        const back = parent[e.v] === e.u ? 'tree' : 'idle';
        yield* all(sum?.fill(T.reject, DUR.quick), g.setEdge(e.u, e.v, 'reject', DUR.quick), say(e));
        if (sum) yield* shake(sum);
        yield* all(sum?.opacity(0, DUR.move), under?.scale(1, DUR.move), g.setEdge(e.u, e.v, back));
        sum?.remove();
        sum = null;
        break;
      }
      case 'settle': {
        step(e, `${e.u} settled`);
        yield* all(g.setNode(e.u, 'final'), table?.color(VAL, e.u, T.final), g.unfocus(), S.code?.clear(), say(e));
        yield* all(...ctx.improved.map(([v]) => g.setEdge(e.u, v, 'active', DUR.quick)));
        if (key(e, `${e.u} settled`)) yield* waitFor(DUR.key);
        else yield* waitFor(DUR.move);
        yield* all(...ctx.improved.map(([v]) => g.setEdge(e.u, v, parent[v] === e.u ? 'tree' : 'idle', DUR.quick)));
        if (S.mst && parent[e.u]) yield* g.setEdge(parent[e.u]!, e.u, 'chosen', DUR.quick);
        break;
      }
      case 'discover': {
        step(e, `Discover ${e.u}`);
        // a scene may name other lines for a vertex found along an edge ('discover:from') than for a run's root
        yield* all(focus(e.from ? ('discover:from' as GraphEvent['t']) : 'discover'), say(e));
        if (e.from) yield* all(g.setEdge(e.from, e.u, 'active', DUR.quick), g.travel(e.from, e.u));
        const showD = e.time !== undefined && S.times !== 'none' && S.times !== 'f';
        yield* all(
          g.setNode(e.u, 'frontier'),
          ring(fx, g.pos(e.u), g.r, T.frontier),
          e.from ? g.setEdge(e.from, e.u, 'tree') : undefined,
          e.from ? S.legend?.light('tree') : undefined,
          showD ? g.badge(e.u, 'd', String(e.time), T.frontier) : undefined,
          e.layer !== undefined ? g.label(e.u, String(e.layer), T.frontier) : undefined,
          S.calls?.push('visit', [e.u]),
        );
        if (key(e, `${e.u} discovered`)) yield* waitFor(DUR.key);
        break;
      }
      case 'close': {
        step(e, `Finish ${e.u}`);
        yield* all(focus('close'), say(e));
        const showF = e.time !== undefined && S.times !== 'none';
        yield* all(g.setNode(e.u, cuts.has(e.u) ? 'path' : 'final'), showF ? g.badge(e.u, 'f', String(e.time), T.final) : undefined, S.calls?.pop());
        if (key(e, `${e.u} finished`)) yield* waitFor(DUR.key);
        break;
      }
      case 'classify': {
        step(e, `Edge ${e.u}${e.v}`);
        yield* all(focus('classify'), say(e));
        yield* g.travel(e.u, e.v, T.sub, DUR.move);
        yield* all(g.setEdge(e.u, e.v, e.kind), S.legend && e.kind !== 'tree' ? S.legend.light(e.kind) : undefined);
        if (key(e, `${e.u}${e.v}: ${e.kind}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'accept':
      case 'reject': {
        const ok = e.t === 'accept';
        step(e, `${ok ? 'Take' : 'Skip'} ${e.u}${e.v}`);
        yield* all(focus(e.t), say(e), g.setEdge(e.u, e.v, 'active', DUR.quick));
        yield* waitFor(DUR.quick);
        if (ok) yield* all(g.setEdge(e.u, e.v, 'chosen'), g.setNode(e.u, 'final'), g.setNode(e.v, 'final'));
        else {
          yield* g.setEdge(e.u, e.v, 'reject', DUR.quick);
          yield* shake(g.edge(e.u, e.v).w);
          yield* g.setEdge(e.u, e.v, 'dropped');
        }
        const extra = S.verdict?.(e);
        if (extra) yield* extra;
        if (key(e, ok ? 'Edge taken' : 'Edge skipped')) yield* waitFor(DUR.key);
        break;
      }
      case 'order': {
        step(e, `Order ${e.u}`);
        yield* all(focus('order'), say(e));
        if (strip) yield* strip.put(e.u, g.pos(e.u), e.at);
        const more = S.extra?.(e);
        if (more) yield* more;
        if (key(e, `${e.u} placed`)) yield* waitFor(DUR.key);
        break;
      }
      case 'walk': {
        step(e, `Walk ${e.u}${e.v}`);
        yield* all(focus('walk'), say(e), g.setEdge(e.u, e.v, 'active', DUR.quick));
        yield* g.travel(e.u, e.v);
        yield* all(g.setEdge(e.u, e.v, 'chosen'), g.setNode(e.v, 'frontier'), ring(fx, g.pos(e.v), g.r, T.frontier),
                   S.stack ? S.stack.put(e.v, g.pos(e.v), 'back') : undefined);
        if (key(e, `${e.u}${e.v} used`)) yield* waitFor(DUR.key);
        break;
      }
      case 'emit': {
        step(e, `Emit ${e.u}`);
        yield* all(focus('emit'), say(e), g.pulse(e.u, T.current));
        if (S.stack) yield* S.stack.take('back');
        yield* all(g.setNode(e.u, e.copies ? 'frontier' : 'final'), strip ? strip.put(e.u, g.pos(e.u), 'back') : undefined);
        if (key(e, `${e.u} output`)) yield* waitFor(DUR.key);
        break;
      }
      case 'component': {
        step(e, `Component ${e.index}`);
        yield* all(focus('component'), say(e));
        yield* all(...e.nodes.map(v => all(g.setNode(v, 'final'), g.label(v, `C${e.index}`, T.final), g.pulse(v, T.final))));
        if (key(e, `Component ${e.index}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'cycle': {
        step(e, 'Cycle');
        yield* all(focus('cycle'), say(e));
        if (sum) {
          yield* all(sum.opacity(0, DUR.quick), under?.scale(1, DUR.quick));
          sum.remove();
          sum = null;
        }
        const ring0 = [...e.path, e.path[0]];
        for (let i = 0; i + 1 < ring0.length; i++) yield* all(g.setEdge(ring0[i], ring0[i + 1], 'back', DUR.quick), g.setNode(ring0[i], 'reject', DUR.quick));
        yield* all(...e.path.map(v => g.pulse(v, T.reject)));
        key(e, 'Cycle found');
        yield* waitFor(DUR.end);
        break;
      }
      case 'low': {
        step(e, e.via === 'start' ? `low(${e.u}) starts` : `low(${e.u}) = ${e.value}`);
        yield* all(focus('low'), say(e));
        if (e.via === 'start') yield* g.badge(e.u, 'f', String(e.value), T.frontier);
        else {
          if (e.from && e.via === 'child') yield* g.travel(e.from, e.u, T.final, DUR.move);
          const lowered = g.badgeText(e.u, 'f') !== String(e.value);
          yield* all(g.rollBadge(e.u, 'f', String(e.value), lowered ? T.update : T.frontier), lowered ? ring(fx, g.pos(e.u), g.r, T.update) : undefined);
        }
        if (key(e, `low(${e.u}) = ${e.value}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'bridge': {
        step(e, `Bridge ${e.u}${e.v}`);
        yield* all(focus('bridge'), say(e));
        yield* all(g.setEdge(e.u, e.v, 'path'), S.legend?.light('path'), g.pulse(e.u, T.current), g.pulse(e.v, T.current));
        if (key(e, `${e.u}${e.v} is a bridge`)) yield* waitFor(DUR.key);
        break;
      }
      case 'cut': {
        step(e, `Cut vertex ${e.u}`);
        yield* all(focus('cut'), say(e));
        cuts.add(e.u);
        yield* all(g.setNode(e.u, 'path'), g.pulse(e.u, T.current));
        if (key(e, `${e.u} is a cut vertex`)) yield* waitFor(DUR.key);
        break;
      }
      case 'push': {
        step(e, `Push ${e.u}`);
        yield* all(focus('push'), say(e));
        if (strip) yield* strip.put(e.u, g.pos(e.u), 'back');
        break;
      }
      case 'block': {
        step(e, `Block ${e.index}`);
        yield* all(focus('block'), say(e));
        for (const v of [...e.nodes, e.top]) yield* g.setNode(v, 'update', DUR.quick);
        yield* all(...[e.top, ...e.nodes].map(v => g.pulse(v, T.update)));
        for (let j = 0; j < e.nodes.length; j++) if (strip) yield* strip.take('back');
        const more = S.extra?.(e);
        if (more) yield* more;
        for (const v of [...e.nodes, e.top]) yield* g.setNode(v, v === e.top ? 'frontier' : 'final', DUR.quick);
        if (key(e, `Block ${e.index}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'clause': {
        step(e, `Clause ${e.a} ∨ ${e.b}`);
        yield* all(focus('clause'), say(e));
        yield* all(g.setNode(e.a, 'current', DUR.quick), g.setNode(e.b, 'current', DUR.quick));
        for (const [u, v] of e.edges) {
          yield* g.showEdge(u, v);
          yield* g.setEdge(u, v, 'tree', DUR.quick);
        }
        yield* all(g.setNode(e.a, 'idle', DUR.quick), g.setNode(e.b, 'idle', DUR.quick));
        if (key(e, `Clause ${e.a} ∨ ${e.b}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'assign': {
        step(e, `Set ${e.u}`);
        yield* all(focus('assign'), say(e));
        const [yes, no] = e.value ? [e.u, '¬' + e.u] : ['¬' + e.u, e.u];
        yield* all(g.setNode(yes, 'final'), g.setNode(no, 'dim'), g.pulse(yes, T.final));
        const more = S.extra?.(e);
        if (more) yield* more;
        if (key(e, `${e.u} = ${e.value ? 1 : 0}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'piece': {
        step(e, `Piece of ${e.nodes.length}`);
        yield* all(focus('piece'), say(e));
        const inside = new Set(e.nodes);
        const keep = new Set<string>(e.nodes);
        for (const [a, b] of e.nodes.flatMap(u => g.adj(u).map(([, w]): [string, string] => [u, w]))) if (inside.has(b)) keep.add(g.edge(a, b).u + g.edge(a, b).v);
        for (const v of g.ids()) g.tag(v).text('');
        yield* g.only(keep);
        yield* g.setNode(e.root, 'frontier');
        if (key(e, `Piece of ${e.nodes.length}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'size': {
        step(e, `size(${e.u})`);
        yield* all(focus('size'), say(e));
        yield* all(g.setNode(e.u, 'frontier', DUR.quick), g.label(e.u, String(e.value), T.frontier));
        break;
      }
      case 'move': {
        step(e, `To ${e.v}`);
        yield* all(focus('move'), say(e));
        yield* g.travel(e.u, e.v, T.update);
        yield* all(g.setNode(e.u, 'frontier', DUR.quick), g.setNode(e.v, 'current'));
        break;
      }
      case 'centroid': {
        step(e, `Centroid ${e.u}`);
        yield* all(focus('centroid'), say(e));
        yield* all(g.setNode(e.u, 'final'), g.pulse(e.u, T.final), g.label(e.u, 'c', T.final));
        const more = S.extra?.(e);
        if (more) yield* more;
        if (key(e, `Centroid ${e.u}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'canon': {
        step(e, `id(${e.u}) = ${e.id}`);
        yield* all(focus('canon'), say(e), g.setNode(e.u, 'current', DUR.quick));
        if (S.dict) yield* e.fresh ? S.dict.add(e.list, e.id) : S.dict.hit(e.id);
        yield* all(g.setNode(e.u, 'final'), g.label(e.u, String(e.id), T.final), g.pulse(e.u, T.final));
        if (key(e, `id(${e.u}) = ${e.id}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'hash': {
        step(e, `H(${e.u}) = ${e.value}`);
        yield* all(focus('hash'), say(e), g.setNode(e.u, 'current', DUR.quick));
        yield* all(g.setNode(e.u, 'final'), g.label(e.u, String(e.value), T.final), g.pulse(e.u, T.final));
        if (key(e, `H(${e.u}) = ${e.value}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'equal': {
        step(e, 'Compare the roots');
        yield* all(focus('equal'), say(e));
        const col = e.same ? T.final : T.reject;
        yield* all(g.pulse(e.a, col), g.pulse(e.b, col), g.setNode(e.a, e.same ? 'path' : 'reject'), g.setNode(e.b, e.same ? 'path' : 'reject'));
        if (key(e, e.same ? 'Equal roots' : 'Different roots')) yield* waitFor(DUR.key);
        break;
      }
      case 'process': {
        step(e, `Pass ${e.pass}: ${e.u}`);
        lastPreds = e.defined;
        yield* all(focus('process'), say(e), g.setNode(e.u, 'current'), ...e.defined.map(p => g.setEdge(p, e.u, 'active', DUR.quick)));
        yield* all(...e.defined.map(p => g.pulse(p, T.frontier)));
        if (key(e, `Pass ${e.pass}: ${e.u}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'meet': {
        step(e, `Intersect ${e.a}, ${e.b}`);
        yield* all(focus('meet'), say(e), g.setNode(e.a, 'frontier', DUR.quick), g.setNode(e.b, 'frontier', DUR.quick));
        for (const w of e.trail) yield* g.pulse(w, T.update);
        yield* g.pulse(e.result, T.current);
        yield* all(g.setNode(e.a, 'final', DUR.quick), g.setNode(e.b, 'final', DUR.quick));
        if (key(e, `Intersect ${e.a}, ${e.b}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'setidom': {
        step(e, `idom(${e.u})`);
        yield* all(focus('setidom'), say(e));
        const more = S.extra?.(e);
        if (more) yield* more;
        yield* all(g.setNode(e.u, e.old && e.old !== e.value ? 'update' : 'final'), ...lastPreds.map(p => g.setEdge(p, e.u, 'idle', DUR.quick)));
        if (key(e, `idom(${e.u}) = ${e.value}`)) yield* waitFor(DUR.key);
        break;
      }
      case 'prune': {
        step(e, 'Drop the leaves');
        yield* all(focus('prune'), say(e));
        const more = S.extra?.(e);
        if (more) yield* more;
        if (key(e, 'Leaves dropped')) yield* waitFor(DUR.key);
        break;
      }
      case 'round': {
        step(e, `Pass ${e.i}`);
        yield* all(focus('round'), say(e), S.code?.clear());
        if (key(e, `Pass ${e.i}`)) yield* waitFor(DUR.key);
        else yield* waitFor(DUR.move);
        break;
      }
      case 'finish': {
        yield* all(focus('finish'), say(e));
        const last = S.extra?.(e);
        if (last) yield* last;
        if (S.keepTree) {
          key(e, 'Done');
          yield* waitFor(DUR.end);
          break;
        }
        const keep = new Set<string>(g.ids());
        const tree = e.tree ?? Object.entries(e.parent).flatMap(([v, p]) => (p ? [[p, v] as [string, string]] : []));
        for (const [p, v] of tree) {
          const r = g.edge(p, v);
          keep.add(r.u + r.v);
        }
        yield* g.only(keep);
        yield* all(...tree.map(([p, v]) => g.setEdge(p, v, 'path')));
        key(e, 'Done');
        yield* waitFor(DUR.end);
        break;
      }
    }
  }
}
