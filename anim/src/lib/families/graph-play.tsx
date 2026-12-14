import {Txt} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {fmt} from '../algo.ts';
import {fly, ring, roll, shake} from '../fx';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {mark} from '../marks';
import {DUR} from '../motion.ts';
import {ArrayTable, Caption, QueueView} from '../panels';
import type {Pseudocode} from '../pseudo';
import {FONT, Theme} from '../theme';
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
  finish: () => 'Done: the tree edges hold the answer.',
};

export interface GraphStage {
  T: Theme;
  g: GraphView;
  code?: Pseudocode;
  table?: ArrayTable; // rows 'd' and 'π', one column per vertex
  queue?: QueueView;
  strip?: OrderStrip; // the topological order
  cap?: Caption;
  /** The text on the edge while it is tested (default: `d(u) + w = via`, for weighted searches). */
  sum?: (e: Extract<GraphEvent, {t: 'consider'}>, value: Record<string, number>) => string;
}

export function* playGraph(S: GraphStage, events: GraphEvent[], beats: Beats<GraphEvent, GraphCtx> = {}) {
  const {T, g, table, queue, strip} = S;
  const fx = g.fx;
  const ctx: GraphCtx = {value: {}, parent: {}, improved: []};
  const {value, parent} = ctx;
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  let sum: Txt | null = null;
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
        table?.fillRow('π', '–');
        yield* all(g.showTags('∞'), ...g.ids().map(v => table?.set('d', v, fmt(e.value[v]), undefined, false)));
        const known = g.ids().filter(v => e.value[v] !== Infinity);
        const next = events[i + 1];
        if (next?.t === 'queue') queued.add(i + 1);
        yield* all(
          ...known.map(v => all(g.setNode(v, 'frontier'), roll(g.tag(v), fmt(e.value[v]), T.frontier), ring(fx, g.pos(v), g.r, T.frontier))),
          ...known.map(v => table?.set('d', v, fmt(e.value[v]), T.frontier)),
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
          <Txt text={S.sum ? S.sum(e, value) : `${fmt(value[e.u])} + ${e.w} = ${fmt(e.via)}`} position={g.edgeMid(e.u, e.v, 66 * k)}
               fontFamily={FONT.serif} fontSize={36 * k} fill={T.frontier} opacity={0} shadowColor={T.bg} shadowBlur={12} />
        ) as Txt;
        fx.add(sum);
        yield* sum.opacity(1, DUR.quick);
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
          old ? g.setEdge(old, e.v, 'idle') : undefined,
        );
        g.tag(e.v).text(fmt(e.value));
        yield* all(
          g.setNode(e.v, 'frontier'),
          ring(fx, g.pos(e.v), g.r, T.update),
          g.setEdge(e.u, e.v, 'tree'),
          table?.set('d', e.v, fmt(e.value), T.ink),
          table?.set('π', e.v, e.u, T.ink),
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
        yield* all(sum?.opacity(0, DUR.move), g.setEdge(e.u, e.v, back));
        sum?.remove();
        sum = null;
        break;
      }
      case 'settle': {
        step(e, `${e.u} settled`);
        yield* all(g.setNode(e.u, 'final'), table?.color('d', e.u, T.final), g.unfocus(), S.code?.clear(), say(e));
        yield* all(...ctx.improved.map(([v]) => g.setEdge(e.u, v, 'active', DUR.quick)));
        if (key(e, `${e.u} settled`)) yield* waitFor(DUR.key);
        else yield* waitFor(DUR.move);
        yield* all(...ctx.improved.map(([v]) => g.setEdge(e.u, v, parent[v] === e.u ? 'tree' : 'idle', DUR.quick)));
        break;
      }
      case 'discover': {
        step(e, `Discover ${e.u}`);
        yield* all(focus('discover'), say(e));
        if (e.from) yield* all(g.setEdge(e.from, e.u, 'active', DUR.quick), g.travel(e.from, e.u));
        const tag = e.time !== undefined ? `${e.time}/` : e.layer !== undefined ? String(e.layer) : null;
        yield* all(
          g.setNode(e.u, 'frontier'),
          ring(fx, g.pos(e.u), g.r, T.frontier),
          e.from ? g.setEdge(e.from, e.u, 'tree') : undefined,
          tag !== null ? g.label(e.u, tag, T.frontier) : undefined,
        );
        if (key(e, `${e.u} discovered`)) yield* waitFor(DUR.key);
        break;
      }
      case 'close': {
        step(e, `Finish ${e.u}`);
        yield* all(focus('close'), say(e));
        const d = g.tag(e.u).text();
        yield* all(g.setNode(e.u, 'final'), e.time !== undefined ? g.label(e.u, `${d}${e.time}`, T.final) : undefined);
        if (key(e, `${e.u} finished`)) yield* waitFor(DUR.key);
        break;
      }
      case 'classify': {
        step(e, `Edge ${e.u}${e.v}`);
        yield* all(focus('classify'), say(e));
        yield* g.travel(e.u, e.v, T.sub, DUR.move);
        yield* g.setEdge(e.u, e.v, e.kind);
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
        if (key(e, ok ? 'Edge taken' : 'Edge skipped')) yield* waitFor(DUR.key);
        break;
      }
      case 'order': {
        step(e, `Order ${e.u}`);
        yield* all(focus('order'), say(e));
        if (strip) yield* strip.put(e.u, g.pos(e.u), e.at);
        if (key(e, `${e.u} placed`)) yield* waitFor(DUR.key);
        break;
      }
      case 'finish': {
        yield* all(focus('finish'), say(e));
        const keep = new Set<string>(g.ids());
        for (const [v, p] of Object.entries(e.parent)) if (p) keep.add(p + v);
        yield* g.only(keep);
        yield* all(...Object.entries(e.parent).flatMap(([v, p]) => (p ? [g.setEdge(p, v, 'path')] : [])));
        key(e, 'Done');
        yield* waitFor(DUR.end);
        break;
      }
    }
  }
}
