/**
 * Dominators by iteration as graph events (meta/SPEC.md §18.4 item 5): the reverse postorder numbers, then passes over the vertices in
 * that order, each taking the intersection of the idom chains of its predecessors, until nothing changes. Plain TS, run under node by
 * the tests. Edges are tried in the order they are listed.
 */
import type {GraphEvent, WeightedGraph} from './graph-events.ts';

export interface DomResult {
  idom: Record<string, string>;
  passes: number;
}

export const succ = (g: WeightedGraph, u: string) => g.edges.filter(e => e[0] === u).map(e => e[1]);
export const pred = (g: WeightedGraph, v: string) => g.edges.filter(e => e[1] === v).map(e => e[0]);

/** The vertices reachable from the root, in reverse postorder of a depth-first search that tries edges in the listed order. */
export function reversePostorder(g: WeightedGraph): string[] {
  const seen = new Set<string>(), post: string[] = [];
  const go = (u: string) => {
    seen.add(u);
    for (const w of succ(g, u)) if (!seen.has(w)) go(w);
    post.push(u);
  };
  go(g.source);
  return post.reverse();
}

export function* domRun(g: WeightedGraph): Generator<GraphEvent, DomResult, void> {
  const order = reversePostorder(g);
  const num = Object.fromEntries(order.map((v, i) => [v, i]));
  for (const v of order) yield {t: 'order', u: v, at: 'back'};
  const idom: Record<string, string> = {[g.source]: g.source};
  yield {t: 'setidom', u: g.source, old: null, value: g.source};
  let pass = 0, changed = true;
  while (changed) {
    changed = false;
    pass++;
    let count = 0;
    for (const v of order.slice(1)) {
      const ps = pred(g, v).filter(p => p in num);
      const defined = ps.filter(p => p in idom), undefinedPreds = ps.filter(p => !(p in idom));
      yield {t: 'process', u: v, pass, defined, undefinedPreds};
      let q = defined[0];
      for (const p of defined.slice(1)) {
        let a = p, b = q;
        const trail: string[] = [];
        while (a !== b) {
          while (num[a] > num[b]) (a = idom[a]), trail.push(a);
          while (num[b] > num[a]) (b = idom[b]), trail.push(b);
        }
        yield {t: 'meet', u: v, a: p, b: q, trail, result: a};
        q = a;
      }
      if (idom[v] !== q) {
        const old = idom[v] ?? null;
        idom[v] = q;
        changed = true;
        count++;
        yield {t: 'setidom', u: v, old, value: q};
      } else yield {t: 'setidom', u: v, old: q, value: q};
    }
    yield {t: 'round', i: pass, changed: count};
  }
  yield {t: 'finish', value: {}, parent: {}};
  return {idom, passes: pass};
}

/** By the definition: u dominates v if v is unreachable without u; idom(v) is the dominator of v (other than v) that every other one dominates. */
export function domReference(g: WeightedGraph): Record<string, string> {
  const reach = (without: string | null) => {
    const seen = new Set<string>();
    const go = (u: string) => {
      if (u === without || seen.has(u)) return;
      seen.add(u);
      succ(g, u).forEach(go);
    };
    go(g.source);
    return seen;
  };
  const all = reach(null);
  const doms: Record<string, string[]> = {};
  for (const v of all) doms[v] = [...all].filter(u => u === v || !reach(u).has(v));
  const out: Record<string, string> = {[g.source]: g.source};
  for (const v of all) {
    if (v === g.source) continue;
    const strict = doms[v].filter(u => u !== v);
    out[v] = strict.find(u => strict.every(w => doms[u].includes(w)))!;
  }
  return out;
}

export function randomDigraphRooted(rand: () => number): WeightedGraph {
  const n = 3 + Math.floor(rand() * 5);
  const nodes = Array.from({length: n}, (_, i) => 'v' + i);
  const edges: [string, string, number][] = [];
  for (let i = 1; i < n; i++) edges.push([nodes[Math.floor(rand() * i)], nodes[i], 1]);
  for (let k = Math.floor(rand() * (n + 2)); k > 0; k--) {
    const a = nodes[Math.floor(rand() * n)], b = nodes[1 + Math.floor(rand() * (n - 1))];
    if (a !== b && !edges.some(e => e[0] === a && e[1] === b)) edges.push([a, b, 1]);
  }
  // shuffle the edge order so the search tries them in varied orders
  for (let i = edges.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [edges[i], edges[j]] = [edges[j], edges[i]];
  }
  return {nodes, edges, source: nodes[0]};
}
