// Insert 35 into a 2-3 tree: the key walks down to a leaf and joins it; a node with three keys splits, its middle key moves up,
// and the repair climbs until a node has room, here past the root, which makes the tree one level taller.
import {makeScene2D} from '@motion-canvas/2d';
import {twoThreeScene} from '../src/lib/scenes/two-three';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import algorithm, {example} from './fig-two-three-trees-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* twoThreeScene(view, {
    algorithm, input: example,
    intro: 'A new key goes into a leaf. A node that ends up with three keys splits, and its middle key moves up.',
    beats: events => {
      const inserts = events.filter(e => e.t === 'shape' && e.how === 'insert');
      const splits = events.filter(e => e.t === 'shape' && e.how === 'split');
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'A 2-3 tree. Insert 35.');
      keys.set(inserts[0], '35 > 30, so it joins the last leaf, which now holds 25, 30, 35: three keys, one too many.');
      keys.set(splits[0], 'The leaf splits into 25 and 35. The middle key 30 moves up into the parent, between them.');
      if (splits[1]) keys.set(splits[1], 'The root holds 10, 20, 30 and splits too. As the root, it sends 20 up into a new root: the tree grows by one level.');
      keys.set(events[events.length - 1], 'All leaves are still at the same depth, and every node has one or two keys.');
      const k = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      const rootSplit = (e: TreeEvent) => e === splits[splits.length - 1] && e.t === 'shape' && !!e.up && e.tree.nodes[e.up.to].keys.length === 1;
      const firstName = events.find(e => e.t === 'name');
      return {
        lines: {
          build: '^Input', op: '#1', visit: '#1', compare: '#1',
          shape: e => (e.how === 'insert' ? '#1' : rootSplit(e) ? ['#3', '#6'] : ['#2', '#3']),
          name: e => (e === firstName ? '#1' : '#8'),
          done: '#9',
        },
        say: {
          op: e => `Insert ${(e as {op: {args: unknown[]}}).op.args[0]}: the key walks down from the root.`,
          visit: (e, c) => `At ${c.tree!.nodes[e.id].keys.join(' ')}.`,
          compare: (e, c) => {
            const ks = c.tree!.nodes[e.id].keys, last = ks.indexOf(e.with) === ks.length - 1;
            return e.result === '>' ? (last ? `${e.key} > ${e.with}: go to the last child.` : `${e.key} > ${e.with}: look at the next key.`) : `${e.key} < ${e.with}: go to the child to its left.`;
          },
          shape: e => {
            if (e.how === 'insert') return 'The leaf is reached: the key is added to it.';
            const u = e.up!;
            return rootSplit(e) ? `Split: ${u.key} has no parent, so it becomes a new root over the two halves.` : `Split into two nodes: ${u.key} moves up into the parent.`;
          },
          name: e => (e === firstName ? 'X is the leaf.' : 'X moves up to the parent, which may now be too full.'),
          done: () => 'The tree is a 2-3 tree again.',
        },
        key: {build: k, shape: k, done: k},
        slow: {build: slow, shape: slow, done: slow},
      };
    },
  });
});
