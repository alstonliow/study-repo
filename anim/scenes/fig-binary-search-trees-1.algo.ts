// note-source: d4b8af78
// Find in a binary search tree (notes/cs/data-structures/binary-search-trees): the search tree on 2, 4, 6, 7, 8, 10, 11, 13, 15 of
// the note's figure; find 11 (present) and then find 12 (the walk ends at the missing right child of 11).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {type BT, keysOf, load, randomTree, shapeOf} from '../src/lib/scenes/bst-algo.ts';

export interface Input {
  tree: BT | null;
  keys: number[];
}

export const tree: BT = {k: 8,
  l: {k: 4, l: {k: 2}, r: {k: 6, r: {k: 7}}},
  r: {k: 13, l: {k: 10, r: {k: 11}}, r: {k: 15}}};
export const example: Input = {tree, keys: [11, 12]};

export default defineAlgorithm<Input, TreeEvent, boolean[]>({
  example,
  *run(input) {
    const root = load(input.tree);
    const out: boolean[] = [];
    yield {t: 'build', tree: shapeOf(root)};
    for (const k of input.keys) {
      yield {t: 'op', op: {op: 'find', args: [k]}};
      let x = root;
      let hit = false;
      while (x) {
        yield {t: 'visit', id: x.id};
        const result = k < x.k ? '<' : k > x.k ? '>' : '=';
        yield {t: 'compare', id: x.id, key: k, with: x.k, result};
        if (result === '=') {
          hit = true;
          break;
        }
        x = result === '<' ? x.l : x.r;
      }
      yield {t: 'found', id: hit ? x!.id : null};
      out.push(hit);
    }
    yield {t: 'done'};
    return out;
  },
  reference: ({tree, keys}) => keys.map(k => keysOf(tree).includes(k)),
  random(rand) {
    const t = randomTree(rand, 1 + Math.floor(rand() * 12));
    const present = keysOf(t);
    const keys = [0, 1].map(() => (rand() < 0.5 ? present[Math.floor(rand() * present.length)] : 2 + 4 * Math.floor(rand() * 40)));
    return {tree: t, keys};
  },
});
