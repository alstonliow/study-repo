// note-source: c01f4112
// First node and successor (notes/cs/data-structures/binary-trees) on the tree of the example exm-bst-eleven-keys:
// the first node of the whole tree, the successor of 15 (its right subtree's first node) and the successor of 13
// (the walk up from a right child).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type BN, type BT, down, keysOf, load, nodes, randomTree, shapeOf} from '../src/lib/scenes/bst-algo.ts';
import {example as base} from './fig-binary-trees-3.algo.ts';

export interface Query {
  op: 'first' | 'successor';
  key: number; // the node X: the root of the subtree for `first`
}
export interface Input {
  tree: BT | null;
  queries: Query[];
}

export const example: Input = {
  tree: base.tree,
  queries: [{op: 'first', key: 15}, {op: 'successor', key: 15}, {op: 'successor', key: 13}],
};

const subtree = (t: BT | undefined): BT | undefined => t;
const find = (t: BT | null | undefined, k: number): BT | undefined => (!t ? undefined : t.k === k ? t : find(k < t.k ? t.l : t.r, k));

export default defineAlgorithm<Input, TreeEvent, (number | null)[]>({
  example,
  *run({tree, queries}) {
    const root = load(tree);
    const at = new Map(nodes(root).map(n => [n.k, n] as [number, BN]));
    const answers: (number | null)[] = [];
    yield {t: 'build', tree: shapeOf(root)};
    for (const q of queries) {
      yield {t: 'op', op: {op: q.op, args: [q.key]}};
      let x = at.get(q.key)!;
      yield {t: 'visit', id: x.id};
      if (q.op === 'successor' && !x.r) {
        while (x.p && x === x.p.r) {
          x = x.p;
          yield {t: 'visit', id: x.id};
        }
        yield {t: 'found', id: x.p ? x.p.id : null};
        answers.push(x.p ? x.p.k : null);
        continue;
      }
      if (q.op === 'successor') {
        x = x.r!;
        yield {t: 'visit', id: x.id};
      }
      x = yield* down(x);
      yield {t: 'found', id: x.id};
      answers.push(x.k);
    }
    yield {t: 'done'};
    return answers;
  },
  reference({tree, queries}) {
    const all = keysOf(tree);
    return queries.map(q =>
      q.op === 'first' ? Math.min(...keysOf(subtree(find(tree, q.key)))) : (all.find(k => k > q.key) ?? null));
  },
  random(rand) {
    const tree = randomTree(rand, 1 + Math.floor(rand() * 12));
    const keys = keysOf(tree);
    const pick = () => keys[Math.floor(rand() * keys.length)];
    const queries: Query[] = [];
    for (let i = 0; i < 1 + Math.floor(rand() * 3); i++) queries.push({op: rand() < 0.5 ? 'first' : 'successor', key: pick()});
    return {tree, queries};
  },
});
