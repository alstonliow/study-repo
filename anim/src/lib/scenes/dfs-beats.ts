// What the DFS variants say: edge classes, times, the first sentences. Plain TS.
import type {Beats} from '../beats';
import type {GraphEvent} from '../families/graph-events.ts';
import type {GraphCtx} from '../families/graph-play';

const KIND = {tree: 'tree', back: 'back', forward: 'forward', cross: 'cross'} as const;
const WHY = {
  back: 'it leads to an ancestor that is still being visited',
  forward: 'it leads to a descendant that is already finished',
  cross: 'it leads to a vertex finished before this one began',
  tree: 'it discovers a new vertex',
} as const;

/** Sentences shared by every DFS scene; a variant overrides some. */
export const dfsBeats = (captions: Record<string, string>, finish?: string): Beats<GraphEvent, GraphCtx> => {
  const name = (e: GraphEvent) => `${e.t}:${(e as {u?: string}).u ?? ''}${(e as {v?: string}).v ?? ''}`;
  const keyed = (e: GraphEvent) => captions[name(e)] ?? null;
  return {
  say: {
    discover: e => (e.from ? `Visit ${e.u} from ${e.from}: first seen at time ${e.time}.` : `Start a run at ${e.u}: first seen at time ${e.time}.`),
    close: e => `${e.u} has no unvisited neighbour left: it finishes at time ${e.time}.`,
    classify: e => `${e.u} → ${e.v} is a ${KIND[e.kind]} edge: ${WHY[e.kind]}.`,
  },
  key: {
    discover: e => keyed(e),
    close: e => keyed(e),
    classify: e => keyed(e),
    order: e => keyed(e),
    cycle: e => keyed(e),
    finish: () => finish ?? 'Every vertex has its times d/f; the tree edges form the DFS forest.',
  },
  slow: {discover: e => !!keyed(e), close: e => !!keyed(e), classify: e => !!keyed(e), order: e => !!keyed(e), cycle: () => true},
  };
};
