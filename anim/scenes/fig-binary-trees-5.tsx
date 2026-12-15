// Insert after and delete on the tree of exm-bst-eleven-keys: insert 8 after 7 (as the left child of the successor 9), then delete 6:
// its item swaps with the predecessor 4 along arcs and the leaf is detached.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {bstScene, keyFrames, keyOf} from '../src/lib/scenes/bst';
import algorithm, {example} from './fig-binary-trees-5.algo.ts';

export default makeScene2D(function* (view) {
  yield* bstScene(view, {
    algorithm, input: example, radius: 44,
    intro: 'Insert next to a neighbour in traversal order; delete by swapping with a neighbour that is a leaf.',
    beats: events => {
      const keys = new Map<TreeEvent, string>();
      const ins = events.find(e => e.t === 'shape' && e.how === 'insert')!;
      const swap = events.find(e => e.t === 'swap')!;
      const del = events.find(e => e.t === 'shape' && e.how === 'delete')!;
      const ops = events.filter(e => e.t === 'op');
      let phase: 'ins' | 'del' = 'ins';
      const phaseOf = new Map<TreeEvent, 'ins' | 'del'>();
      const isLeaf = new Map<TreeEvent, boolean>();
      for (const e of events) {
        if (e.t === 'op') phase = e.op.op === 'delete' ? 'del' : 'ins';
        phaseOf.set(e, phase);
      }
      keys.set(events[0], 'The tree of the example. First insert_after(7, 8), then delete(6).');
      keys.set(ins, '7 has a right child, so 8 becomes the left child of the successor of 7, which is 9. In traversal order 8 lies between 7 and 9.');
      keys.set(swap, '6 has a left child: its item swaps with the predecessor 4, the last node of its left subtree. The keys fly along arcs.');
      keys.set(del, 'The predecessor is a leaf, now holding 6: it is detached. The remaining keys are in order, without 6.');
      void ops;
      void isLeaf;
      return {
        lines: {
          build: '#1',
          op: e => (e.op.op === 'delete' ? '#7' : '#1'),
          name: e => {
            const nm = e.names;
            return phaseOf.get(e) === 'ins' ? '#1' : nm.Y ? '#12' : '#7';
          },
          visit: e => (phaseOf.get(e) === 'ins' ? (e.id === 'n7' ? '#2' : '#5') : e.id === 'n6' ? '#8' : '#12'),
          shape: e => (e.how === 'insert' ? '#5' : '#9'),
          swap: '#16',
          done: '#17',
        },
        say: {
          op: e => (e.op.op === 'delete' ? `delete(${e.op.args[0]}).` : `insert_after(${e.op.args[0]}, ${e.op.args[1]}): the new item is ${e.op.args[1]}.`),
          name: e => {
            const nm = e.names;
            if (nm.Y) return `Y = predecessor of X: ${keyOf(nm.Y)}.`;
            if (nm.X) return `X = ${keyOf(nm.X)}.`;
            return '';
          },
          visit: e => {
            const k = keyOf(e.id);
            if (phaseOf.get(e) === 'ins') return e.id === 'n7' ? 'X = 7 has a right child, so the new node goes next to the successor.' : `successor(7): the first node of the right subtree, so left from 13 to ${k}.`;
            return e.id === 'n6' ? 'X = 6 is not a leaf and has a left child: Y is the predecessor of X.' : `predecessor: left to the left subtree, then right as far as possible: ${k}.`;
          },
          shape: e => (e.how === 'insert' ? '8 becomes the left child of 9: it has no left child there.' : 'Y is a leaf: detach it from its parent.'),
          swap: e => `Swap the items of X and Y: ${keyOf(e.a)} and ${keyOf(e.b)} trade places, 6 moves into the leaf.`,
          done: () => 'Both operations changed the tree along one path, within its height.',
        },
        ...keyFrames(keys),
      };
    },
  });
});
