// Rebalance(B) of a node of skew +2, twice: by one left rotation, and by the double rotation (right at B.right, then left at B).
// The skew of every node sits on it; the dispatch lines of the pseudocode are lit one test at a time.
import {makeScene2D} from '@motion-canvas/2d';
import {treeScene} from '../src/lib/scenes/tree';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import algorithm, {example} from './fig-avl-trees-4.algo.ts';

export default makeScene2D(function* (view) {
  yield* treeScene(view, {
    algorithm, input: example,
    intro: 'A node of skew +2 is repaired by a rotation or two; the skew of its right child says which.',
    beats: events => {
      // the run of each event (a replace starts the next one), the rotations of each run: with two, the first is the inner one (line 3)
      let r = 0;
      const runOf = new Map<TreeEvent, number>();
      for (const e of events) {
        if (e.t === 'shape' && e.how === 'replace') r++;
        runOf.set(e, r);
      }
      const rots = events.filter(e => e.t === 'shape' && e.how === 'rotate');
      const stepOf = new Map<TreeEvent, 'inner' | 'outer'>();
      for (let k = 0; k <= r; k++) {
        const mine = rots.filter(x => runOf.get(x) === k);
        mine.forEach((e, i) => stepOf.set(e, mine.length === 2 && i === 0 ? 'inner' : 'outer'));
      }
      // the field events after a rotation belong to it; the others (before the op) are the start
      const after = new Map<TreeEvent, TreeEvent>();
      const lastField = new Map<TreeEvent, TreeEvent>();
      let rotation: TreeEvent | null = null;
      for (const e of events) {
        if (e.t === 'shape' && e.how === 'rotate') rotation = e;
        else if (e.t === 'field' && rotation) (after.set(e, rotation), lastField.set(rotation, e));
        else rotation = null;
      }
      const start = (e: TreeEvent) => e.t === 'field' && !after.has(e);
      const names = events.filter(e => e.t === 'name');
      const visits = events.filter(e => e.t === 'visit');
      const keys = new Map<TreeEvent, string>();
      keys.set(names[0], 'B = 20 has skew +2: the height of its right subtree minus the height of its left is 2. Every other node has skew −1, 0 or +1.');
      keys.set(visits[1], 'skew(B) = 2. The right child 40 has skew +1, not −1: no inner rotation.');
      keys.set(lastField.get(rots[0])!, 'Left rotation at B: 40 swings up, 20 swings down, and 30 changes its parent. Both skews are 0.');
      keys.set(names[1], 'The second tree: B = 20 has skew +2 again, but its right child 60 leans left.');
      keys.set(visits[3], 'skew(B) = 2 and skew(B.right) = skew(60) = −1: first a right rotation at 60.');
      keys.set(lastField.get(rots[1])!, 'Right rotation at 60: 40 swings up. Its skew is now +1, so a left rotation at B finishes.');
      keys.set(lastField.get(rots[2])!, 'Left rotation at B: 40 on top, 20 and 60 below it. All skews are −1, 0 or +1.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      const num = (c: {tree: {nodes: Record<string, {keys: (number | string)[]}>} | null}, id: string) => c.tree!.nodes[id].keys[0];
      return {
        lines: {
          build: '^Input', shape: e => (e.how === 'replace' ? '^Input' : stepOf.get(e) === 'inner' ? '#3' : '#5'),
          op: '^Input', name: '^Input',
          field: e => (start(e) ? '^Input' : stepOf.get(after.get(e)!) === 'inner' ? '#3' : '#5'),
          visit: e => (e === visits[0] || e === visits[2] ? '#1' : '#2'),
          done: '#11',
        },
        say: {
          build: () => 'A search tree with the skew of each node written on it.',
          field: (e, c) => (start(e) ? '' : `The skew of ${num(c, e.id)} becomes ${e.value}.`),
          op: e => `Rebalance(B) with B = ${(e as {op: {args: unknown[]}}).op.args[0]}.`,
          name: () => 'B is the node to repair.',
          visit: (e, c) => {
            if (e === visits[0] || e === visits[2]) return 'skew(B) = 2: the right side is too tall.';
            const back = e === visits[1];
            return `skew(B.right) = skew(${num(c, e.id)}) = ${back ? '+1: it does not lean left, so no inner rotation' : '−1: it leans left, so an inner rotation comes first'}.`;
          },
          shape: e => {
            if (e.how === 'replace') return 'A second tree: the same B, a different right subtree.';
            const x = e.tree.nodes[e.at!].keys[0];
            return stepOf.get(e) === 'inner' ? `Right rotation at B.right: ${x} swings up, its parent swings down.` : `Left rotation at B: ${x} swings up and B swings down.`;
          },
          done: () => 'Both trees are height-balanced again.',
        },
        key: {name: key, visit: key, field: key},
        slow: {name: slow, visit: slow, field: slow},
      };
    },
  });
});
