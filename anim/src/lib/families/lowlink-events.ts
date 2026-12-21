/**
 * Bridges and articulation points as graph events (meta/SPEC.md §18.4 item 5): a depth-first search of a simple undirected
 * graph that keeps the discovery time tin and the low-link low of every vertex. Plain TS, run under node by the tests.
 * The parent is skipped by edge index, as the note says, so the code would also work with parallel edges.
 */
import type {GraphEvent, WeightedGraph} from './graph-events.ts';

export interface LowlinkResult {
  tin: Record<string, number>;
  low: Record<string, number>;
  /** Bridges as `uv` with u before v in the node order, in the order found. */
  bridges: string[];
  /** Articulation points, in the order found. */
  cuts: string[];
  /** Blocks (biconnected components) as sorted vertex lists, in the order found (only with `blocks`). */
  blocks: string[][];
}

/** `blocks`: the block-cut tree search of the note: a vertex stack, `block` events, and no bridge or cut events. */
export function* lowlinkRun(g: WeightedGraph, o: {blocks?: boolean} = {}): Generator<GraphEvent, LowlinkResult, void> {
  const stack: string[] = [];
  const blocks: string[][] = [];
  const tin: Record<string, number> = {}, low: Record<string, number> = {};
  const bridges: string[] = [], cuts: string[] = [];
  let t = 0;
  const order = (v: string) => g.nodes.indexOf(v);
  const incident = (u: string) =>
    g.edges.flatMap(([a, b], i) => (a === u ? [{i, w: b}] : b === u ? [{i, w: a}] : [])).sort((x, y) => order(x.w) - order(y.w));
  const cutAt = (v: string) => (cuts.includes(v) ? [] : (cuts.push(v), [{t: 'cut', u: v} as GraphEvent]));

  function* dfs(v: string, parentEdge: number, from?: string): Generator<GraphEvent, number, void> {
    tin[v] = low[v] = ++t;
    yield {t: 'discover', u: v, from, time: tin[v]};
    if (o.blocks) {
      stack.push(v);
      yield {t: 'push', u: v};
    }
    yield {t: 'low', u: v, value: low[v], via: 'start'};
    let children = 0;
    for (const {i, w} of incident(v)) {
      if (i === parentEdge) continue;
      if (!(w in tin)) {
        children++;
        yield* dfs(w, i, v);
        low[v] = Math.min(low[v], low[w]);
        yield {t: 'low', u: v, value: low[v], via: 'child', from: w};
        if (low[w] > tin[v]) {
          bridges.push(order(v) < order(w) ? v + w : w + v);
          if (!o.blocks) yield {t: 'bridge', u: v, v: w};
        }
        if (low[w] >= tin[v] && parentEdge !== -1) {
          if (o.blocks) cuts.includes(v) || cuts.push(v);
          else yield* cutAt(v);
        }
        if (o.blocks && low[w] >= tin[v]) {
          const popped: string[] = [];
          for (let x = stack.pop()!; ; x = stack.pop()!) {
            popped.push(x);
            if (x === w) break;
          }
          blocks.push([v, ...popped].sort((a, b) => order(a) - order(b)));
          yield {t: 'block', top: v, nodes: popped, index: blocks.length};
        }
      } else if (tin[w] < tin[v]) {
        // w is an ancestor of v: a back edge, seen from its lower end
        yield {t: 'classify', u: v, v: w, kind: 'back'};
        low[v] = Math.min(low[v], tin[w]);
        yield {t: 'low', u: v, value: low[v], via: 'back', from: w};
      }
    }
    yield {t: 'close', u: v};
    return children;
  }

  const root = g.source;
  const children = yield* dfs(root, -1);
  if (children >= 2) {
    if (o.blocks) cuts.includes(root) || cuts.push(root);
    else yield* cutAt(root);
  }
  if (o.blocks) yield {t: 'prune', nodes: g.nodes.filter(v => !cuts.includes(v))};
  yield {t: 'finish', value: {}, parent: {}};
  return {tin, low, bridges, cuts, blocks};
}

/** Whether the vertices not in `gone` are connected by the edges not in `skip`. */
function connected(g: WeightedGraph, gone: string | null, skip: number): boolean {
  const vs = g.nodes.filter(v => v !== gone);
  if (!vs.length) return true;
  const seen = new Set([vs[0]]);
  const todo = [vs[0]];
  while (todo.length) {
    const u = todo.pop()!;
    g.edges.forEach(([a, b], i) => {
      if (i === skip || a === gone || b === gone) return;
      const w = a === u ? b : b === u ? a : null;
      if (w && !seen.has(w)) (seen.add(w), todo.push(w));
    });
  }
  return seen.size === vs.length;
}

/** Straight from the definition: delete each edge, then each vertex, and test connectivity. */
export function lowlinkReference(g: WeightedGraph): {bridges: string[]; cuts: string[]} {
  const order = (v: string) => g.nodes.indexOf(v);
  const bridges = g.edges.flatMap(([a, b], i) => (connected(g, null, i) ? [] : [order(a) < order(b) ? a + b : b + a]));
  const cuts = g.nodes.filter(v => !connected(g, v, -1));
  return {bridges: bridges.sort(), cuts: cuts.sort()};
}

/** A random connected simple graph on 3–8 vertices: a random tree and a few more edges. */
export function randomConnected(rand: () => number): WeightedGraph {
  const n = 3 + Math.floor(rand() * 6);
  const nodes = Array.from({length: n}, (_, i) => 'v' + i);
  const edges: [string, string, number][] = [];
  const has = (a: string, b: string) => edges.some(e => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a));
  for (let i = 1; i < n; i++) edges.push([nodes[Math.floor(rand() * i)], nodes[i], 1]);
  for (let k = Math.floor(rand() * n); k > 0; k--) {
    const a = nodes[Math.floor(rand() * n)], b = nodes[Math.floor(rand() * n)];
    if (a !== b && !has(a, b)) edges.push([a, b, 1]);
  }
  return {nodes, edges, source: nodes[0]};
}

/** The blocks by an independent method: the edge-stack search of Hopcroft and Tarjan; vertex sets, sorted. */
export function blocksReference(g: WeightedGraph): string[][] {
  const order = (v: string) => g.nodes.indexOf(v);
  const num: Record<string, number> = {}, low: Record<string, number> = {};
  let t = 0;
  const edgeStack: number[] = [];
  const out: string[][] = [];
  const nbrs = (u: string) => g.edges.flatMap(([a, b], i) => (a === u ? [{i, w: b}] : b === u ? [{i, w: a}] : []));
  const go = (u: string, pe: number) => {
    num[u] = low[u] = ++t;
    for (const {i, w} of nbrs(u)) {
      if (i === pe) continue;
      if (!(w in num)) {
        edgeStack.push(i);
        go(w, i);
        low[u] = Math.min(low[u], low[w]);
        if (low[w] >= num[u]) {
          const vs = new Set<string>();
          for (let j = edgeStack.pop()!; ; j = edgeStack.pop()!) {
            vs.add(g.edges[j][0]);
            vs.add(g.edges[j][1]);
            if (j === i) break;
          }
          out.push([...vs].sort((a, b) => order(a) - order(b)));
        }
      } else if (num[w] < num[u]) {
        edgeStack.push(i);
        low[u] = Math.min(low[u], num[w]);
      }
    }
  };
  go(g.source, -1);
  return out;
}
