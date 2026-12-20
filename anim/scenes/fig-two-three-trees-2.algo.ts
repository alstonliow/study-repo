// note-source: 186e9815
// Search in a 2-3 tree (notes/cs/data-structures/two-three-trees, Algorithm "Search in a 2-3 tree"): the tree of the note's figure
// before the insertion (root 10 20; leaves 5, 15, 25 30), a search for 15 (found) and for 17 (not found, it ends below the leaf 15).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type TT, TwoThree, insertPlain, keysOf} from '../src/lib/scenes/two-three-model.ts';

export interface Input {
  tree: TT;
  search: number[];
}

export const example: Input = {
  tree: {keys: [10, 20], kids: [{keys: [5]}, {keys: [15]}, {keys: [25, 30]}]},
  search: [15, 17],
};

export default defineAlgorithm<Input, TreeEvent, boolean[]>({
  example,
  *run({tree, search}) {
    const T = new TwoThree(tree);
    const out: boolean[] = [];
    yield {t: 'build', tree: T.shape()};
    for (const k of search) {
      yield {t: 'op', op: {op: 'find', args: [k]}};
      let x: typeof T.root | null = T.root, found = false;
      while (x) {
        yield {t: 'visit', id: x.id};
        let i = 0;
        for (; i < x.keys.length; i++) {
          const w = x.keys[i];
          yield {t: 'compare', id: x.id, key: k, with: w, result: k < w ? '<' : k > w ? '>' : '='};
          if (k <= w) break;
        }
        if (i < x.keys.length && x.keys[i] === k) {
          found = true;
          yield {t: 'found', id: x.id};
          break;
        }
        x = x.kids[i] ?? null;
      }
      if (!found) yield {t: 'found', id: null};
      out.push(found);
    }
    yield {t: 'done'};
    return out;
  },
  reference({tree, search}) {
    const all = new Set(keysOf(tree));
    return search.map(k => all.has(k));
  },
  random(rand) {
    const T = new TwoThree({keys: [1 + Math.floor(rand() * 40)]});
    const n = Math.floor(rand() * 14);
    for (let i = 0; i < n; i++) {
      const k = 1 + Math.floor(rand() * 40);
      if (!keysOf(T.dump()).includes(k)) insertPlain(T, k);
    }
    const search = Array.from({length: 1 + Math.floor(rand() * 3)}, () => 1 + Math.floor(rand() * 40));
    return {tree: T.dump(), search};
  },
});
