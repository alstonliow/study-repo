// AVL insertion of 1, 2, ..., 7 into an empty tree: the key walks down and becomes a leaf; the loop X climbs, recomputing heights, and
// a node of skew +2 is repaired by a left rotation. Heights sit on the nodes; the skew shows where it reaches 2.
import {makeScene2D} from '@motion-canvas/2d';
import {avlScene} from '../src/lib/scenes/avl';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';
import algorithm, {example} from './fig-avl-trees-5.algo.ts';

export default makeScene2D(function* (view) {
  yield* avlScene(view, {
    algorithm, input: example,
    intro: 'Insert the keys in sorted order: every new leaf lengthens the right side, so rotations are needed again and again.',
    beats: events => {
      const num = (id: string) => id.slice(1);
      // one pass: the key of each operation, the tree before each event, and the phase of the repair loop
      const opKey = new Map<TreeEvent, number>(), before = new Map<TreeEvent, TreeShape | null>(), inRot = new Set<TreeEvent>();
      const firstName = new Set<TreeEvent>(), rootName = new Set<TreeEvent>();
      let key = 0, tree: TreeShape | null = null, rot = false, named = false;
      for (const e of events) {
        if (e.t === 'op') (key = Number(e.op.args[0]), (named = false));
        opKey.set(e, key);
        before.set(e, tree);
        if (e.t === 'build' || e.t === 'shape') tree = e.tree;
        if (e.t === 'shape' && e.how === 'rotate') rot = true;
        if (e.t === 'name') {
          if (!named) firstName.add(e);
          else if (rot) rootName.add(e);
          named = true;
          rot = false;
        }
        if (rot) inRot.add(e);
      }
      const rotates = events.filter(e => e.t === 'shape' && e.how === 'rotate');
      const violations = events.filter(e => e.t === 'field' && e.name === 'skew' && !inRot.has(e));
      const parentOf = (t: TreeShape, id: string) => Object.keys(t.nodes).find(p => t.nodes[p].children.includes(id));
      const rotText = (e: TreeEvent) => {
        if (e.t !== 'shape' || !e.at) return '';
        const old = before.get(e)!, p = parentOf(old, e.at)!;
        const left = old.nodes[p].children[1] === e.at;
        return `${left ? 'Left' : 'Right'} rotation at ${num(p)}: ${num(e.at)} swings up and ${num(p)} swings down`;
      };
      const keys = new Map<TreeEvent, string>();
      keys.set(violations[1], 'Inserting 5: the heights recomputed upwards give 3 height 2 and skew 1 − (−1) = 2, as 1 had after inserting 3. The loop must rebalance it.');
      keys.set(rotates[1], 'Inserting 5 makes the skew of 3 equal to 2: a left rotation at 3 lifts 4.');
      keys.set(rotates[2], 'Inserting 6: the loop climbs to the root, where the skew of 2 is 2. A left rotation at 2 lifts 4 to the root.');
      keys.set(rotates[3], 'Inserting 7 makes the skew of 5 equal to 2: a left rotation at 5 lifts 6.');
      keys.set(events[events.length - 1], 'All seven keys are in. Sorted insertion gave a perfect tree of height 2: every skew is 0.');
      const k = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {
          build: '^Input', op: '^Input', visit: '^Input',
          shape: e => (e.how === 'rotate' ? '#4' : '^Input'),
          name: e => (firstName.has(e) ? '#1' : rootName.has(e) ? '#5' : '#7'),
          field: e => (inRot.has(e) ? '#4' : e.name === 'h' ? '#2' : '#3'),
          done: '#8',
        },
        say: {
          op: e => `Insert ${(e as {op: {args: unknown[]}}).op.args[0]}: the key walks down from the root.`,
          visit: (e, c) => {
            const n = Number(num(e.id)), kk = opKey.get(e)!;
            return c.tree && kk < n ? `${kk} < ${n}: go left.` : `${kk} > ${n}: go right.`;
          },
          shape: e => {
            if (e.how === 'rotate') return `${rotText(e)}.`;
            const p = parentOf(e.tree, e.at!);
            return p ? `${num(e.at!)} is attached as a leaf under ${num(p)}.` : `The tree is empty: ${num(e.at!)} becomes the root.`;
          },
          name: e => {
            const id = (e as {names: Record<string, string | null>}).names.X!;
            return firstName.has(e) ? `X = ${num(id)}, the new leaf.` : rootName.has(e) ? `X = ${num(id)}, the root of the rebalanced subtree.` : `X moves up to its parent ${num(id)}.`;
          },
          field: (e, c) => {
            const id = num(e.id);
            if (e.name === 'skew') return `skew(${id}) = h(right) − h(left) = ${e.value}: it is out of balance.`;
            if (inRot.has(e)) return `The height of ${id} is recomputed: ${e.value}.`;
            const t = c.tree!.nodes[e.id];
            return `Height of ${id}: ${t.children.every(x => !x) ? 'a leaf has height 0' : `1 + the larger child height = ${e.value}`}.`;
          },
          done: () => 'The tree is balanced.',
        },
        key: {shape: k, field: k, done: k},
        slow: {shape: slow, field: slow, done: slow},
      };
    },
  });
});
