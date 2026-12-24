// note-source: 675a6d65
// Maximum independent set in a tree (notes/cs/dp-intervals-trees-subsets/tree-dp): the tree of the note's figure fig-tree-dp-1,
// B(v) = best set with v, W(v) = best set without v, filled from the leaves up by the recursive solve(v, parent).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';

export interface Input {
  n: number; // vertices 1..n
  edges: [number, number][];
  root: number;
}

export const example: Input = {
  n: 10,
  edges: [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [4, 7], [4, 8], [6, 9], [7, 10]],
  root: 1,
};

const id = (v: number) => `v${v}`;

function adjacency({n, edges}: Input): number[][] {
  const adj: number[][] = Array.from({length: n + 1}, (): number[] => []);
  for (const [a, b] of edges) (adj[a].push(b), adj[b].push(a));
  for (const l of adj) l.sort((a, b) => a - b);
  return adj;
}

/** The rooted tree as a shape: a single child hangs to the left. */
export function rooted(input: Input): TreeShape {
  const adj = adjacency(input);
  const nodes: TreeShape['nodes'] = {};
  const go = (v: number, p: number) => {
    const kids = adj[v].filter(u => u !== p);
    nodes[id(v)] = {keys: [v], children: kids.length === 1 ? [id(kids[0]), null] : kids.map(id)};
    for (const u of kids) go(u, v);
  };
  go(input.root, 0);
  return {root: id(input.root), nodes};
}

export default defineAlgorithm<Input, TreeEvent, number>({
  example,
  *run(input) {
    const adj = adjacency(input);
    const B: number[] = [], W: number[] = [];
    yield {t: 'build', tree: rooted(input)};
    yield {t: 'op', op: {op: 'solve', args: [input.root]}};
    // solve(v, parent): the walk stands at v on the way in and again each time a child returns
    function* solve(v: number, p: number): Generator<TreeEvent, void, void> {
      yield {t: 'visit', id: id(v)};
      B[v] = 1;
      W[v] = 0;
      yield {t: 'field', id: id(v), name: 'B', value: 1};
      yield {t: 'field', id: id(v), name: 'W', value: 0};
      for (const u of adj[v]) {
        if (u === p) continue;
        yield* solve(u, v);
        yield {t: 'visit', id: id(v)};
        B[v] += W[u];
        W[v] += Math.max(B[u], W[u]);
        yield {t: 'field', id: id(v), name: 'B', value: B[v]};
        yield {t: 'field', id: id(v), name: 'W', value: W[v]};
      }
    }
    yield* solve(input.root, 0);
    const best = Math.max(B[input.root], W[input.root]);
    yield {t: 'found', id: id(input.root)};
    yield {t: 'done'};
    return best;
  },
  reference(input) {
    // all subsets of the vertices: the largest one with no edge inside
    let best = 0;
    for (let m = 0; m < 1 << input.n; m++) {
      if (input.edges.some(([a, b]) => m >> (a - 1) & 1 && m >> (b - 1) & 1)) continue;
      let c = 0;
      for (let i = 0; i < input.n; i++) c += m >> i & 1;
      best = Math.max(best, c);
    }
    return best;
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 11);
    const edges: [number, number][] = [];
    for (let v = 2; v <= n; v++) edges.push([1 + Math.floor(rand() * (v - 1)), v]);
    return {n, edges, root: 1};
  },
  agree: (a, b) => a === b,
});
