// Right rotation at D: B swings up, D swings down, the subtree C changes its parent; the heights of D and B are recomputed.
import {makeScene2D} from '@motion-canvas/2d';
import {treeScene} from '../src/lib/scenes/tree';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import algorithm, {example} from './fig-avl-trees-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* treeScene(view, {
    algorithm, input: example,
    intro: 'A rotation changes a few pointers and keeps the order of the keys; heights are stored in the nodes.',
    beats: events => {
      const fields = events.filter(e => e.t === 'field');
      const last = fields[fields.length - 1], afterD = fields[fields.length - 2];
      const names = events.filter(e => e.t === 'name');
      const rot = events.find(e => e.t === 'shape')!;
      const keys = new Map<TreeEvent, string>();
      keys.set(fields[4], 'D = 40 has the left child B = 20. B has the subtrees A = 10 and C = 30; D has the right subtree E = 50.');
      keys.set(names[1], 'C = B.right = 30 is the subtree that will change its parent.');
      keys.set(rot, 'B swings up into the place of D, D swings down to be its right child, and C hangs from D as its left child.');
      keys.set(last, 'The heights of D, then B, are recomputed. The order 10, 20, 30, 40, 50 is unchanged.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      const isStart = (e: TreeEvent) => e.t === 'field' && fields.indexOf(e) < fields.length - 2;
      return {
        lines: {
          build: '^Input',
          field: e => (isStart(e) ? '^Input' : '#5'),
          name: e => (e === names[0] ? '^Input' : '#1'),
          shape: ['#2', '#4'],
          done: '#5',
        },
        say: {
          build: () => 'A small search tree. Each node shows its height h.',
          field: e => {
            if (isStart(e)) return '';
            return e === afterD ? 'D now has the subtrees C and E: h = 1.' : 'B has the subtrees A and D: h = 2.';
          },
          name: e => (e === names[0] ? 'D is the node to rotate; B is its left child.' : 'C = B.right, the right subtree of B.'),
          shape: () => 'B takes the place of D, B.right = D, D.left = C: a right rotation at D.',
          done: () => 'The rotation is done.',
        },
        key: {build: key, name: key, shape: key, field: key},
        slow: {build: slow, name: slow, shape: slow, field: slow},
      };
    },
  });
});
