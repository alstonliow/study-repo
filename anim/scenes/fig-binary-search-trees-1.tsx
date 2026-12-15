// Find in a search tree on 2, 4, 6, 7, 8, 10, 11, 13, 15: the key is a chip that walks down the path; find 11 succeeds, find 12 ends at the
// missing right child of 11 (the key flies into a dashed ghost node).
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {bstScene, keyFrames, keyOf} from '../src/lib/scenes/bst';
import algorithm, {example} from './fig-binary-search-trees-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* bstScene(view, {
    algorithm, input: example, carry: true, radius: 48, levelH: 122,
    intro: 'At every node the key goes left if it is smaller and right if it is larger; equal means found.',
    beats: events => {
      const ops = events.filter(e => e.t === 'op');
      const founds = events.filter(e => e.t === 'found');
      const lastVisit = (op: TreeEvent) => {
        const i = events.indexOf(op);
        const end = events.findIndex((e, j) => j > i && e.t === 'found');
        return events[end - 1 - 0];
      };
      void lastVisit;
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'A search tree on nine keys, root 8. Every key in a left subtree is smaller, in a right subtree larger.');
      const cmp = (n: number) => events.filter(e => e.t === 'compare')[n];
      keys.set(cmp(1), 'find(11): 11 > 8 goes right, 11 < 13 goes left. One comparison per level; the key rides along the path.');
      keys.set(founds[0], '11 = 11: found, after four nodes. The search followed one root-to-leaf path.');
      keys.set(events.filter(e => e.t === 'compare')[7], 'find(12): 12 > 8, 12 < 13, 12 > 10, and now 12 > 11.');
      keys.set(founds[1], '11 has no right child: the search falls off the tree. 12 is not stored; it would hang here as a new leaf.');
      keys.set(events[events.length - 1], 'Both searches took one step per level of the path, at most the height of the tree.');
      void ops;
      return {
        lines: {
          build: '^Input',
          op: '^Input',
          visit: '#1',
          compare: e => (e.result === '=' ? '#2' : e.result === '<' ? '#4' : '#6'),
          found: e => (e.id ? '#3' : '#10'),
          done: '#10',
        },
        say: {
          op: e => `find(${e.op.args[0]}): the key starts at the root.`,
          visit: e => `X = ${keyOf(e.id)}.`,
          compare: e => (e.result === '=' ? `${e.key} = ${e.with}: this is the node.` : `${e.key} ${e.result} ${e.with}: go ${e.result === '<' ? 'left' : 'right'}.`),
          found: e => (e.id ? `Return the node ${keyOf(e.id)}.` : 'X is none: return none. The key is not in the tree.'),
          done: () => 'Both searches are done.',
        },
        ...keyFrames(keys),
      };
    },
  });
});
