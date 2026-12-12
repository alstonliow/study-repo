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
  | {t: 'finish'; value: Record<string, number>; parent: Record<string, string | null>};

/** Out-neighbours in input order. */
export function outEdges(g: WeightedGraph, u: string): [string, number][] {
  return g.edges.filter(e => e[0] === u).map(e => [e[1], e[2]]);
}
