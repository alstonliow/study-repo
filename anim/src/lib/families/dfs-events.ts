/**
 * Depth-first search as graph events (meta/SPEC.md §18.4 item 5): discovery and
 * finishing times, edge classes, an optional topological order and the first
 * cycle. One implementation for Full-DFS, a single visit, topological sort and
 * cycle detection; plain TS, run under node by the tests.
 */
import {defineAlgorithm, type Algorithm} from '../algo.ts';
import {ringLayout} from '../input.ts';
import type {GraphEvent, WeightedGraph} from './graph-events.ts';

export interface DfsOptions {
  /** Start vertices in order (default: every vertex, in the order of `nodes`: Full-DFS). */
  roots?: string[];
  /** Emit `order` events: a finished vertex goes to the front of the topological order. */
  order?: boolean;
  /** Stop at the first back edge and emit its cycle. */
  cycle?: boolean;
}

export interface DfsResult {
  d: Record<string, number>;
  f: Record<string, number>;
  parent: Record<string, string | null>;
  cycle: string[] | null;
}

export function* dfsRun(g: WeightedGraph, o: DfsOptions = {}): Generator<GraphEvent, DfsResult, void> {
  const d: Record<string, number> = {}, f: Record<string, number> = {}, parent: Record<string, string | null> = {};
  let time = 0, cycle: string[] | null = null;
  const adj = (u: string) => g.edges.filter(e => e[0] === u).map(e => e[1]).sort((a, b) => g.nodes.indexOf(a) - g.nodes.indexOf(b));
  function* visit(u: string): Generator<GraphEvent, void, void> {
    for (const v of adj(u)) {
      if (cycle) return;
      if (!(v in d)) {
        parent[v] = u;
        d[v] = ++time;
        yield {t: 'discover', u: v, from: u, time: d[v]};
        yield* visit(v);
      } else if (!(v in f)) {
        // v is being visited: a back edge
        if (o.cycle) {
          const path = [u];
          while (path[path.length - 1] !== v) path.push(parent[path[path.length - 1]]!);
          cycle = path.reverse();
          yield {t: 'classify', u, v, kind: 'back'};
          yield {t: 'cycle', path: cycle};
          return;
        }
        yield {t: 'classify', u, v, kind: 'back'};
      } else yield {t: 'classify', u, v, kind: d[u] < d[v] ? 'forward' : 'cross'};
    }
    if (cycle) return;
    f[u] = ++time;
    yield {t: 'close', u, time: f[u]};
    if (o.order) yield {t: 'order', u, at: 'front'};
  }
  for (const s of o.roots ?? g.nodes) {
    if (s in d) continue;
    parent[s] = null;
    d[s] = ++time;
    yield {t: 'discover', u: s, time: d[s]};
    yield* visit(s);
    if (cycle) break;
  }
  if (!cycle) yield {t: 'finish', value: {}, parent: {...parent}};
  return {d, f, parent, cycle};
}

/** A random digraph on 3–8 vertices. */
export function randomDigraph(rand: () => number, density = 0.3): WeightedGraph {
  const n = 3 + Math.floor(rand() * 6);
  const nodes = Array.from({length: n}, (_, i) => 'v' + i);
  const edges: [string, string, number][] = [];
  for (const u of nodes) for (const v of nodes) if (u !== v && rand() < density) edges.push([u, v, 1]);
  return {nodes, edges, source: nodes[0]};
}

/** Whether the discovery/finishing intervals nest or are disjoint (the parenthesis theorem) and every finished vertex has both. */
export function parenthesised(r: DfsResult): boolean {
  const vs = Object.keys(r.f);
  return vs.every(u => r.d[u] < r.f[u]) && vs.every(u => vs.every(v => {
    if (u === v) return true;
    const [a, b, c, e] = [r.d[u], r.f[u], r.d[v], r.f[v]];
    return b < c || e < a || (a < c && e < b) || (c < a && b < e);
  }));
}

/** An algorithm for the example: a DFS variant, checked by the parenthesis theorem and by reachability. */
export function dfsAlgorithm(example: WeightedGraph, o: DfsOptions = {}): Algorithm<WeightedGraph, GraphEvent, DfsResult> {
  const reach = (g: WeightedGraph, roots: string[]) => {
    const seen = new Set<string>();
    const go = (u: string) => {
      if (seen.has(u)) return;
      seen.add(u);
      for (const [a, b] of g.edges) if (a === u) go(b);
    };
    roots.forEach(go);
    return seen;
  };
  return defineAlgorithm<WeightedGraph, GraphEvent, DfsResult>({
    example,
    run: g => dfsRun(g, o),
    // the reference is a property: what a correct run must satisfy, computed independently
    reference: g => ({d: {}, f: {}, parent: {}, cycle: o.cycle && hasCycle(g) ? [] : null, ...{reach: [...reach(g, o.roots ?? g.nodes)]}} as DfsResult),
    agree: (got, want) => {
      const reached = (want as unknown as {reach: string[]}).reach;
      const done = Object.keys(got.f);
      if (o.cycle) return (got.cycle !== null) === (want.cycle !== null) && (got.cycle === null ? parenthesised(got) && done.length === reached.length : true);
      return parenthesised(got) && done.length === reached.length && reached.every(v => v in got.f);
    },
    random: rand => randomDigraph(rand),
    input: {
      schema: {kind: 'graph', directed: true, weights: {min: 1, max: 1, int: true}, maxNodes: 9, source: false, loops: true},
      check: g => {
        const seen = new Set<string>();
        return g.edges.flatMap(([u, v]) => (seen.has(u + '>' + v) ? [`the edge ${u} → ${v} is given twice`] : (seen.add(u + '>' + v), [])));
      },
      layout: ringLayout,
    },
  });
}

/** Whether the digraph has a directed cycle (a loop counts), by repeatedly removing sources. */
export function hasCycle(g: WeightedGraph): boolean {
  const indeg: Record<string, number> = {};
  for (const v of g.nodes) indeg[v] = 0;
  for (const e of g.edges) indeg[e[1]]++;
  const ready = g.nodes.filter(v => indeg[v] === 0);
  let n = 0;
  while (ready.length) {
    const u = ready.pop()!;
    n++;
    for (const e of g.edges) if (e[0] === u && --indeg[e[1]] === 0) ready.push(e[1]);
  }
  return n < g.nodes.length;
}
