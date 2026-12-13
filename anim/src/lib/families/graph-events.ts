/**
 * Events of the graph family (meta/SPEC.md §18.4 item 5): shortest paths,
 * searches and spanning trees all speak this vocabulary, so their scenes share
 * the default choreography in graph.tsx. Values are numbers (∞ allowed).
 */
export interface WeightedGraph {
  nodes: string[];
  edges: [string, string, number][];
  source: string;
}

export type GraphEvent =
  | {t: 'init'; value: Record<string, number>} // every estimate set
  | {t: 'queue'; entries: [string, number][]} // the queue's content, by key
  | {t: 'pick'; u: string; value: number} // u leaves the queue
  | {t: 'consider'; u: string; v: string; w: number; via: number; old: number} // test via = value(u) + w against old
  | {t: 'improve'; u: string; v: string; value: number; old: number} // the test passed: v gets value, parent u
  | {t: 'keep'; u: string; v: string; value: number} // the test failed
  | {t: 'settle'; u: string} // u is final
  | {t: 'finish'; value: Record<string, number>; parent: Record<string, string | null>}
  // searches: DFS discovery (gray) with its time, or a BFS vertex reached, with its layer, from `from`
  | {t: 'discover'; u: string; from?: string; time?: number; layer?: number}
  | {t: 'close'; u: string; time?: number} // DFS: u finished (black)
  | {t: 'classify'; u: string; v: string; kind: 'tree' | 'back' | 'forward' | 'cross'} // DFS edge classes
  // spanning trees: the edge taken, or turned down because it closes a cycle
  | {t: 'accept'; u: string; v: string}
  | {t: 'reject'; u: string; v: string}
  | {t: 'order'; u: string; at: 'front' | 'back'}; // u joins the topological order

/** Out-neighbours in input order. */
export function outEdges(g: WeightedGraph, u: string): [string, number][] {
  return g.edges.filter(e => e[0] === u).map(e => [e[1], e[2]]);
}
