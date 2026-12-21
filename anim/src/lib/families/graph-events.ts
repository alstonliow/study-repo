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
  | {t: 'walk'; u: string; v: string} // Euler tour: the edge u–v is used and v is pushed onto the stack
  | {t: 'emit'; u: string; copies: number} // the top u is popped and appended to the circuit; `copies` of u stay on the stack
  | {t: 'transpose'} // every edge is reversed (SCC: pass two runs on the transpose)
  | {t: 'component'; nodes: string[]; index: number} // a strongly connected component is complete
  | {t: 'cycle'; path: string[]} // a directed cycle v0 → v1 → … → v0
  | {t: 'round'; i: number; changed: number} // Bellman–Ford: pass i over all edges is done, `changed` estimates improved
  | {t: 'finish'; value: Record<string, number>; parent: Record<string, string | null>; tree?: [string, string][]} // `tree`: the edges kept (a spanning tree)
  // searches: DFS discovery (gray) with its time, or a BFS vertex reached, with its layer, from `from`
  | {t: 'discover'; u: string; from?: string; time?: number; layer?: number}
  | {t: 'close'; u: string; time?: number} // DFS: u finished (black)
  | {t: 'classify'; u: string; v: string; kind: 'tree' | 'back' | 'forward' | 'cross'} // DFS edge classes
  // spanning trees: the edge taken, or turned down because it closes a cycle
  | {t: 'accept'; u: string; v: string; comps?: string[][]} // `comps`: the sets of a union-find after the event
  | {t: 'reject'; u: string; v: string; comps?: string[][]}
  | {t: 'order'; u: string; at: 'front' | 'back'} // u joins the topological order
  // low-links (bridges, articulation points): low(u) becomes `value`, at its discovery (`start`), by a back edge to `from`, or on return from the child `from`
  | {t: 'low'; u: string; value: number; via: 'start' | 'back' | 'child'; from?: string}
  | {t: 'bridge'; u: string; v: string} // the tree edge u–v is a bridge
  | {t: 'cut'; u: string} // u is an articulation point
  | {t: 'push'; u: string} // u is pushed onto the vertex stack of a block search
  | {t: 'clause'; a: string; b: string; edges: [string, string][]} // 2-SAT: the clause (a ∨ b) adds these implication edges
  | {t: 'assign'; u: string; value: boolean; low: number; high: number} // 2-SAT: the variable u gets `value`, from comp(u) = `low`, comp(¬u) = `high` (or the reverse)
  // centroid decomposition: a piece (a component of the tree, rooted at `root`) is worked on; a subtree size is found; the walk to the
  // centroid moves from u to its child v (size(v) > n/2); the centroid u is removed, at `level` of the centroid tree, under `parent`
  | {t: 'piece'; nodes: string[]; root: string}
  | {t: 'size'; u: string; value: number}
  | {t: 'move'; u: string; v: string; size: number; half: number}
  | {t: 'centroid'; u: string; level: number; parent: string | null}
  // tree hashing: u gets the id `id` of its sorted child ids `list` (new in the dictionary if `fresh`); u gets the hash `value` from its children's `terms`;
  // the two roots a, b compare equal (or not)
  | {t: 'canon'; u: string; list: number[]; id: number; fresh: boolean}
  | {t: 'hash'; u: string; value: number; terms: number[]}
  | {t: 'equal'; a: string; b: string; same: boolean; text: string}
  // dominators by iteration: v is worked on in pass `pass` with the predecessors whose idom is `defined` (and those that are not yet);
  // Intersect(a, b) = `result`, its two fingers having visited `trail`; idom(u) becomes `value` (it was `old`; the root points to itself)
  | {t: 'process'; u: string; pass: number; defined: string[]; undefinedPreds: string[]}
  | {t: 'meet'; u: string; a: string; b: string; trail: string[]; result: string}
  | {t: 'setidom'; u: string; old: string | null; value: string}
  | {t: 'prune'; nodes: string[]} // the vertex nodes `nodes` of the block-cut tree, each in one block only, are deleted
  | {t: 'block'; top: string; nodes: string[]; index: number}; // the vertices `nodes` (popped, last pushed first) and `top` form block number `index`

/** Out-neighbours in input order. */
export function outEdges(g: WeightedGraph, u: string): [string, number][] {
  return g.edges.filter(e => e[0] === u).map(e => [e[1], e[2]]);
}
