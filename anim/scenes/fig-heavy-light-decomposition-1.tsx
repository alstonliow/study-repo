// Heavy-light decomposition of the tree of exm-hld-2: the sizes level by level with the heavy child of each parent drawn thick, then the
// heavy-first numbering path by path into the array of vertices.
import {makeScene2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {DUR} from '../src/lib/motion.ts';
import {Tags, tourScene, treeEdges} from '../src/lib/scenes/tourtree';
import algorithm, {example, kidsOf, layout, vid, vnum} from './fig-heavy-light-decomposition-1.algo.ts';

const L = layout(example.parent);
const n = example.parent.length;
const vs = Array.from({length: n}, (_, k) => k + 1);
const chainOf = (h: number) => {
  const c = [h];
  while (L.heavy[c[c.length - 1] - 1]) c.push(L.heavy[c[c.length - 1] - 1]);
  return c;
};

export default makeScene2D(function* (view) {
  yield* tourScene(view, {
    algorithm, input: example,
    intro: 'Heavy child: the child with the larger subtree. Numbering heavy-first makes each heavy path a block of the array.',
    procedures: [[1, 7], [8, 16]],
    cells: Array(n).fill(null),
    vars: ['v', 'c'],
    radius: 31,
    split: 0.82,
    levelH: 84,
    skip: ['size'],
    room: {above: 0, below: 0},
    after: ({T, F, tree, arr}) => {
      const tags = new Tags(T, tree, treeEdges(example.parent, vid), 4, F.L.stage);
      tree.root.add(tags.root);
      return (e: TreeEvent) => {
      const V = F.vars!;
      if (e.t === 'field')
        return (function* () {
          const d = L.depth[vnum(e.id) - 1];
          const here = vs.filter(v => L.depth[v - 1] === d);
          yield* all(...here.map(v => tags.set(vid(v), `s=${L.size[v - 1]}`)), V.set('v', vnum(e.id)));
          const parents = vs.filter(v => L.depth[v - 1] === d - 1 && kidsOf(example.parent, v).length);
          yield* all(...parents.flatMap(p => kidsOf(example.parent, p).map(u => tree.setLink(vid(p), vid(u), u === L.heavy[p - 1] ? 'chosen' : 'dropped'))));
        })();
      if (e.t === 'visit')
        return (function* () {
          const h = vnum(e.id), chain = chainOf(h);
          yield* V.set('v', h);
          for (const v of chain) {
            yield* all(arr.write(L.pos[v - 1], v, tree.pos(vid(v))), tags.set(vid(v), `h=${h}`), V.set('c', L.pos[v - 1] + 1));
            yield* waitFor(DUR.quick);
          }
          yield* tree.mark(chain.map(vid), chain.length > 1 ? 'final' : 'frontier');
        })();
      return undefined;
      };
    },
    beats: events => {
      const fields = events.filter(e => e.t === 'field') as Extract<TreeEvent, {t: 'field'}>[];
      const visits = events.filter(e => e.t === 'visit') as Extract<TreeEvent, {t: 'visit'}>[];
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'A rooted tree on 11 vertices. First the size of every subtree, then the heavy child of every vertex.');
      keys.set(fields[2], 'The deepest levels first: s(9) = 3 beats s(10) = 1, so 9 is the heavy child of 6 (thick); the edge to 10 is light.');
      keys.set(fields[fields.length - 1], 'The root: s(1) = 11. The heavy edges now form the heavy paths 1-3-6-9-11-8, 2-4-7, and the single vertices 10 and 5.');
      keys.set(visits[0], 'Heavy-first numbering: the DFS follows the heavy child first, so the first path 1, 3, 6, 9, 11, 8 gets the cells 0 to 5; its head is 1.');
      keys.set(visits[2], 'The path 2, 4, 7 comes after the light edge from 1: cells 7, 8, 9, head 2. The vertex 10 had cell 6.');
      keys.set(events[events.length - 1], 'Every heavy path is a block of consecutive cells, and every vertex knows its head.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {build: '^Input', field: ['#2', '#6'], visit: ['#9', '#11'], done: '#8'},
        say: {
          build: () => 'The tree and an empty array for the numbering.',
          field: e => `Level ${L.depth[vnum(e.id) - 1]}: the subtree sizes, and the heavy child of each parent above.`,
          visit: e => `Path with head ${vnum(e.id)}: ${chainOf(vnum(e.id)).join(', ')} get the cells ${L.pos[vnum(e.id) - 1]} to ${L.pos[chainOf(vnum(e.id)).pop()! - 1]}.`,
        },
        key: {build: key, field: key, visit: key, done: key},
        slow: {build: slow, field: slow, visit: slow, done: slow},
      };
    },
  });
});
