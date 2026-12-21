// Long-path decomposition and ladders of exm-level-ancestors-1: heights level by level with the long child of each parent drawn thick, then
// each long path with its ladder (the path, and as many ancestors of its top above it) written into the array.
import {makeScene2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {DUR} from '../src/lib/motion.ts';
import {Tags, tourScene, treeEdges} from '../src/lib/scenes/tourtree';
import algorithm, {decompose, example, kidsOf, vid, vnum} from './fig-level-ancestors-2.algo.ts';

const D = decompose(example.parent);
const n = example.parent.length;
const vs = Array.from({length: n}, (_, k) => k + 1);
const path = (t: number) => {
  const P = [t];
  while (D.long[P[P.length - 1] - 1]) P.push(D.long[P[P.length - 1] - 1]);
  return P;
};
const SLOTS = Math.max(...Object.values(D.ladders).map(l => l.length));

export default makeScene2D(function* (view) {
  yield* tourScene(view, {
    algorithm, input: example,
    intro: 'The long child has the greater height. A ladder is a long path with as many of its top\'s ancestors above it as the path is long.',
    procedures: [[1, 6], [7, 11]],
    cells: Array(SLOTS).fill(null),
    vars: ['t', 'len'],
    radius: 31, split: 0.82, levelH: 84, room: {above: 0, below: 0}, skip: ['h'],
    after: ({T, F, tree, arr}) => {
      const tags = new Tags(T, tree, treeEdges(example.parent, vid), 4, F.L.stage);
      tree.root.add(tags.root);
      let filled = 0;
      return (e: TreeEvent) => {
        const V = F.vars!;
        if (e.t === 'field')
          return (function* () {
            const d = D.depth[vnum(e.id) - 1];
            const here = vs.filter(v => D.depth[v - 1] === d);
            yield* all(...here.map(v => tags.set(vid(v), `h=${D.h[v - 1]}`)));
            const parents = vs.filter(v => D.depth[v - 1] === d - 1 && kidsOf(example.parent, v).length);
            yield* all(...parents.flatMap(p => kidsOf(example.parent, p).map(u => tree.setLink(vid(p), vid(u), u === D.long[p - 1] ? 'chosen' : 'dropped'))));
          })();
        if (e.t === 'visit')
          return (function* () {
            const t = vnum(e.id), P = path(t), L = D.ladders[t], ext = L.length - P.length;
            yield* tree.unmark();
            yield* all(...Array.from({length: filled}, (_, i) => arr.vacate(i)));
            yield* arr.setCell(Array.from({length: SLOTS}, (_, i) => i), 'idle');
            yield* all(V.set('t', t), V.set('len', P.length));
            for (let i = 0; i < L.length; i++) {
              yield* arr.write(i, L[i], tree.pos(vid(L[i])));
              yield* waitFor(DUR.quick);
            }
            filled = L.length;
            yield* all(tree.mark(P.map(vid), P.length > 1 ? 'final' : 'frontier'), tree.mark(L.slice(0, ext).map(vid), 'dim'),
                       arr.setCell(Array.from({length: ext}, (_, i) => i), 'dim'), arr.setCell(Array.from({length: P.length}, (_, i) => ext + i), 'final'));
          })();
        return undefined;
      };
    },
    beats: events => {
      const fields = events.filter(e => e.t === 'field') as Extract<TreeEvent, {t: 'field'}>[];
      const visits = events.filter(e => e.t === 'visit') as Extract<TreeEvent, {t: 'visit'}>[];
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'A tree on nine vertices. h(v) is the number of vertices on a longest path down from v.');
      keys.set(fields[1], 'h(5) = 2 beats the leaf 9 under 4: the long child of 4 is 5 (thick); the edge to 9 starts a new path.');
      keys.set(fields[fields.length - 1], 'The root: h(1) = 6. The long paths are 1-2-3-4-5-6, 7-8 and the single vertex 9.');
      keys.set(visits[1], 'The path 7, 8 has two vertices, so its ladder takes two ancestors of 7: 3 and 2, giving [2, 3, 7, 8].');
      keys.set(events[events.length - 1], 'Together the ladders hold at most 2n vertices, and every vertex knows its place in its ladder.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {build: '^Input', field: ['#3', '#5'], visit: ['#8', '#10'], done: '#11'},
        say: {
          build: () => 'The tree and an empty array for one ladder at a time.',
          field: e => `Level ${D.depth[vnum(e.id) - 1]}: the heights, and the long child of each parent above.`,
          visit: e => `The path with top ${vnum(e.id)} has ${path(vnum(e.id)).length} vertices; its ladder is ${JSON.stringify(D.ladders[vnum(e.id)]).replace(/,/g, ', ')}.`,
        },
        key: {build: key, field: key, visit: key, done: key},
        slow: {build: slow, field: slow, visit: slow, done: slow},
      };
    },
  });
});
