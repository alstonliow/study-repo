// Red-black insert of 4 into the tree of the note's worked example: a key chip walks down to a red leaf, then the fix-up
// (case 1 recolours, case 2 a left rotation, case 3 a right rotation) with the names z, p, g, u on the nodes.
import {makeScene2D} from '@motion-canvas/2d';
import {treeScene} from '../src/lib/scenes/tree';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';
import algorithm, {example} from './fig-red-black-trees-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* treeScene(view, {
    algorithm, input: example, carry: true,
    intro: 'A new key goes in as a red leaf; the repair climbs with recolourings and at most two rotations.',
    beats: events => {
      // one pass over the events: which iteration of the loop and which case each belongs to
      type Iter = {case: number; z: string; p: string; g: string; u: string | null};
      const iter = new Map<TreeEvent, Iter>(); // the iteration an event belongs to
      const caseOf = new Map<TreeEvent, number>(); // 1, 2 or 3 for the events of the loop body
      const kind = new Map<TreeEvent, 'start' | 'iter' | 'up' | 'swap'>(); // the name events
      const num = (id: string | null) => (id ? id.slice(1) : 'nil');
      let color = new Map<string, string>();
      let tree: TreeShape | null = null;
      let cur: Iter | null = null, rotated = false;
      for (const e of events) {
        if (e.t === 'build' || e.t === 'shape') {
          tree = e.tree;
          color = new Map(Object.entries(e.tree.nodes).map(([id, n]) => [id, n.color ?? 'black']));
        }
        if (e.t === 'name' && e.names.g) {
          const {z, p, g, u} = e.names as Record<string, string>;
          const opposite = (tree!.nodes[p].children[1] === z) !== (tree!.nodes[g].children[1] === p);
          cur = {case: u && color.get(u) === 'red' ? 1 : opposite ? 2 : 3, z, p, g, u: u ?? null};
          rotated = false;
          kind.set(e, 'iter');
        } else if (e.t === 'name') kind.set(e, !cur ? 'start' : cur.case === 1 ? 'up' : 'swap');
        if (cur) iter.set(e, cur);
        if (e.t === 'recolor') color.set(e.id, e.color);
        if (cur && (e.t === 'recolor' || e.t === 'shape' || e.t === 'name')) {
          if (e.t === 'shape' && e.how === 'rotate' && cur.case === 2 && !rotated) caseOf.set(e, 2), (rotated = true);
          else if (e.t === 'name' && kind.get(e) === 'swap') caseOf.set(e, 2);
          else caseOf.set(e, cur.case === 1 ? 1 : cur.case === 2 || cur.case === 3 ? (cur.case === 2 && !rotated ? 2 : 3) : 3);
        }
        if (e.t === 'name' && kind.get(e) === 'up') cur = null;
      }
      const role = (e: TreeEvent) => {
        const i = iter.get(e);
        return e.t === 'recolor' && i ? (e.id === i.p ? 'p' : e.id === i.u ? 'u' : e.id === i.g ? 'g' : '') : '';
      };
      const rotates = events.filter(e => e.t === 'shape' && e.how === 'rotate');
      const recolors = events.filter(e => e.t === 'recolor');
      const keys = new Map<TreeEvent, string>();
      const ins = events.find(e => e.t === 'shape' && e.how === 'insert')!;
      keys.set(events[0], 'The tree of the worked example: black root 11; the red nodes are 2, 5, 8 and 15. Insert the key 4.');
      keys.set(ins, 'The key reached the nil child of 5 and became a red leaf. Now a red node (5) has a red child (4): rule 2 is broken.');
      const c1 = recolors.filter(e => caseOf.get(e) === 1).pop();
      if (c1) keys.set(c1, 'Case 1, the uncle 8 is red: 5 and 8 turn black, 7 turns red. Every path keeps its black count; the red–red pair moves up to 7 and 2.');
      const rot2 = rotates.find(e => caseOf.get(e) === 2);
      if (rot2) keys.set(rot2, 'Case 2, the uncle 14 is black and z = 7 is a right child of a left child: rotate left at 2. The two reds now lean one way.');
      const rot3 = rotates.find(e => caseOf.get(e) === 3) ?? rotates[rotates.length - 1];
      keys.set(rot3, 'Case 3: 7 turns black, 11 red, then rotate right at 11. 7 is the root and no red node has a red child.');
      keys.set(events[events.length - 1], 'Done: every path from the root meets two black nodes, no red node has a red child, the root is black.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {
          build: '^Input',
          op: '#1', visit: '#1', compare: '#1',
          shape: e => (e.how === 'insert' ? '#1' : caseOf.get(e) === 2 ? '#8' : '#10'),
          name: e => ({start: '#2', iter: '#3', up: '#5', swap: '#8'})[kind.get(e)!],
          recolor: e => (caseOf.get(e) === 1 ? '#5' : '#10'),
          done: '#13',
        },
        say: {
          op: () => 'Insert 4: walk down from the root as in any search tree. The key is carried along as a chip.',
          shape: e => {
            if (e.how === 'insert') return '4 < 5 and 5 has no left child: 4 is attached there as a new red node.';
            const i = iter.get(e)!, x = e.at!;
            const was = caseOf.get(e) === 2 ? i.p : i.g;
            return `Rotate ${e.tree.nodes[x].children[0] === was ? 'left' : 'right'} at ${num(was)}: ${num(x)} swings up into its place and ${num(was)} swings down.`;
          },
          name: e => {
            const i = iter.get(e), k = kind.get(e)!;
            if (k === 'start') return `z = ${num((e as {names: Record<string, string>}).names.z)}: the new node. Its parent is red, so the repair loop starts.`;
            if (k === 'up') return `z moves up to ${num((e as {names: Record<string, string>}).names.z)}. Its parent is red, so the loop goes on.`;
            if (k === 'swap') return `z and p change names: z = ${num(i!.p)}, p = ${num(i!.z)}.`;
            const nil = i!.u === null ? 'u is a nil leaf, black' : `u = ${num(i!.u)} is black`;
            if (i!.case === 1) return `p = ${num(i!.p)}, g = ${num(i!.g)}, u = ${num(i!.u)}. The uncle is red: case 1.`;
            return i!.case === 2 ? `p = ${num(i!.p)}, g = ${num(i!.g)}; ${nil}. z and p lean opposite ways: case 2, then case 3.`
              : `p = ${num(i!.p)}, g = ${num(i!.g)}; ${nil}. z and p lean the same way: case 3.`;
          },
          recolor: e => `${role(e) ? `${role(e)} = ` : ''}${num(e.id)} turns ${e.color}.`,
          done: () => 'The root is black. Every rule holds again.',
        },
        key: {build: key, shape: key, recolor: key, done: key},
        slow: {build: slow, shape: slow, recolor: slow, done: slow},
      };
    },
  });
});
