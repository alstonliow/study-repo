// note-source: 4dece6e4
// Disjoint-set forest (notes/cs/data-structures/union-find, exm-union-find-components): ten vertices a..j, the edges
// (b,d) (e,g) (a,c) (h,i) (a,b) (e,f) (b,c) with the rule that the second argument's root becomes the child on equal ranks,
// then find(d), whose path compression swings d up to the root.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {rankedForest, stay, type PointerEvent, type PtrShape} from '../src/lib/families/pointer-events.ts';

export const example = {
  vertices: 'abcdefghij'.split(''),
  edges: [['b', 'd'], ['e', 'g'], ['a', 'c'], ['h', 'i'], ['a', 'b'], ['e', 'f'], ['b', 'c']] as [string, string][],
  find: 'd',
};

export default defineAlgorithm<typeof example, PointerEvent, Record<string, string>>({
  example,
  *run({vertices, edges, find}) {
    const parent: Record<string, string> = {}, rank: Record<string, number> = {};
    for (const v of vertices) (parent[v] = v), (rank[v] = 0);
    let shown = rankedForest(parent, rank);
    const emit = (how: 'swing' | 'union' | 'move', at: string, frozen: boolean): PointerEvent => {
      const fresh = rankedForest(parent, rank);
      shown = frozen ? stay(fresh, shown) : fresh;
      return {t: 'shape', shape: shown, how, at};
    };
    yield {t: 'build', shape: shown};
    // find(x) with path compression: walk up to the root, then point every node of the path at it
    function* findRoot(x0: string): Generator<PointerEvent, string, void> {
      yield {t: 'visit', id: x0};
      let r = x0;
      while (parent[r] !== r) {
        yield {t: 'follow', from: r, to: parent[r]};
        r = parent[r];
      }
      let moved = false;
      for (let x = x0; x !== r;) {
        const y = parent[x];
        if (y !== r) {
          parent[x] = r;
          moved = true;
          yield emit('swing', x, true);
        }
        x = y;
      }
      if (moved) yield emit('move', r, false);
      return r;
    }
    for (const [x, y] of edges) {
      yield {t: 'op', op: {op: 'union', args: [x, y]}};
      let a = yield* findRoot(x), b = yield* findRoot(y);
      if (a === b) {
        yield {t: 'test', id: a, yes: false, text: `Both are in the tree of ${a}: nothing to join.`};
        continue;
      }
      const swap = rank[a] < rank[b];
      yield {t: 'test', id: a, yes: swap, text: `rank ${a} = ${rank[a]}, rank ${b} = ${rank[b]}: ${swap ? `${a} is smaller, swap.` : rank[a] === rank[b] ? `equal, so ${b} becomes the child.` : `${b} is smaller.`}`};
      if (swap) [a, b] = [b, a];
      parent[b] = a;
      yield emit('union', b, true);
      if (rank[a] === rank[b]) rank[a]++;
      yield emit('move', a, false);
    }
    yield {t: 'op', op: {op: 'find', args: [find]}};
    const r = yield* findRoot(find);
    yield {t: 'found', id: r};
    yield {t: 'done'};
    return {...parent};
  },
  // the partition into trees, as a map from each vertex to its component's smallest vertex
  reference: ({vertices, edges}) => {
    const comp: Record<string, string> = Object.fromEntries(vertices.map(v => [v, v]));
    for (const [x, y] of edges) {
      const [p, q] = [comp[x], comp[y]];
      if (p !== q) for (const v of vertices) if (comp[v] === q) comp[v] = p;
    }
    return Object.fromEntries(vertices.map(v => [v, vertices.filter(u => comp[u] === comp[v]).sort()[0]]));
  },
  agree: (got, want) => {
    const root = (v: string): string => (got[v] === v ? v : root(got[v]));
    const groups = (f: (v: string) => string) => Object.keys(got).map(v => Object.keys(got).filter(u => f(u) === f(v)).join(''));
    return JSON.stringify(groups(root)) === JSON.stringify(groups(v => want[v]));
  },
  random: rand => {
    const vertices = 'abcdefghij'.slice(0, 6 + Math.floor(rand() * 5)).split('');
    const pick = () => vertices[Math.floor(rand() * vertices.length)];
    return {vertices, edges: Array.from({length: 3 + Math.floor(rand() * 6)}, (): [string, string] => [pick(), pick()]), find: pick()};
  },
});
