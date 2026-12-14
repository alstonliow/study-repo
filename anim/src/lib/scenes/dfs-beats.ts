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
const COUNT = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/** What a finished DFS found, from its parent table: the trees and their roots. */
export function forestText(parent: Record<string, string | null>): string {
  const roots = Object.keys(parent).filter(v => parent[v] === null);
  return roots.length === 1
    ? `The result: a DFS tree rooted at ${roots[0]}, on ${list(Object.keys(parent))}.`
    : `The result: a DFS forest of ${COUNT[roots.length] ?? roots.length} trees, rooted at ${list(roots)}.`;
}

/**
 * Sentences shared by every DFS scene; a variant overrides some. `times` says which of d and f the scene shows:
 * the first discovery and the first finish name them. `finish` is the closing sentence (default: the forest found).
 */
export const dfsBeats = (captions: Record<string, string>, finish?: string | ((parent: Record<string, string | null>) => string),
                         times: 'df' | 'f' = 'df'): Beats<GraphEvent, GraphCtx> => {
  const name = (e: GraphEvent) => `${e.t}:${(e as {u?: string}).u ?? ''}${(e as {v?: string}).v ?? ''}`;
  const keyed = (e: GraphEvent) => captions[name(e)] ?? null;
  let first: GraphEvent | null = null; // the first finish, which names f
  const sentence = (e: Extract<GraphEvent, {t: 'finish'}>) => (typeof finish === 'function' ? finish(e.parent) : finish ?? forestText(e.parent));
  return {
  say: {
    discover: e => {
      const d = times === 'df' ? (e.time === 1 ? ` Its discovery time d is ${e.time}.` : ` d = ${e.time}.`) : '';
      return (e.from ? `Visit ${e.u} from ${e.from}.` : `Start a run at ${e.u}.`) + d;
    },
    close: e => {
      first ??= e;
      const f = e === first ? ` Its finishing time f is ${e.time}.` : ` f = ${e.time}.`;
      return `${e.u} has no unvisited neighbour left: it finishes.${f}`;
    },
    classify: e => `${e.u} → ${e.v} is a ${KIND[e.kind]} edge: ${WHY[e.kind]}.`,
    finish: e => sentence(e),
  },
  key: {
    discover: e => keyed(e),
    close: e => keyed(e),
    classify: e => keyed(e),
    order: e => keyed(e),
    cycle: e => keyed(e),
    finish: e => sentence(e),
  },
  slow: {discover: e => !!keyed(e), close: e => !!keyed(e), classify: e => !!keyed(e), order: e => !!keyed(e), cycle: () => true},
  };
};
