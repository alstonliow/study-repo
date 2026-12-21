// Path maximum from 7 to 10 in exm-hld-2: the walk climbs one heavy path at a time; each heavy path is one range of the array of values.
import {makeScene2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {Tags, tourScene, treeEdges} from '../src/lib/scenes/tourtree';
import algorithm, {example} from './fig-heavy-light-decomposition-2.algo.ts';
import {layout, vid, vnum} from './fig-heavy-light-decomposition-1.algo.ts';

const L = layout(example.parent);
const n = example.parent.length;
const vs = Array.from({length: n}, (_, k) => k + 1);
const atPos = (p: number) => L.pos.indexOf(p) + 1;
const parse = (v: string | number) => String(v).split(',').map(Number) as [number, number, number, number];

export default makeScene2D(function* (view) {
  yield* tourScene(view, {
    algorithm, input: example,
    intro: 'Climb from both ends: the endpoint whose heavy path starts deeper takes its whole path as one range, then jumps over a light edge.',
    cells: vs.map(v => v).sort((x, y) => L.pos[x - 1] - L.pos[y - 1]).map(v => example.a[v - 1]),
    vars: ['u', 'w', 'res'],
    radius: 31, split: 0.82, levelH: 84, room: {above: 0, below: 0}, skip: ['rng'],
    after: ({T, F, tree, arr}) => {
      const tags = new Tags(T, tree, treeEdges(example.parent, vid), 4, F.L.stage);
      tree.root.add(tags.root);
      let res = -Infinity;
      return (e: TreeEvent) => {
        const V = F.vars!;
        if (e.t === 'build') return all(...vs.map(v => tags.set(vid(v), `a=${example.a[v - 1]}`)));
        if (e.t === 'op')
          return all(V.set('u', example.u), V.set('w', example.w), V.set('res', '−∞'));
        if (e.t === 'field')
          return (function* () {
            const [lo, hi, u, w] = parse(e.value);
            const slots = Array.from({length: hi - lo + 1}, (_, k) => lo + k);
            const ids = slots.map(p => vid(atPos(p)));
            res = Math.max(res, ...slots.map(p => example.a[atPos(p) - 1]));
            yield* all(V.set('u', u), V.set('w', w));
            yield* all(arr.setCell(slots, 'final'), tree.mark(ids, 'final'));
            yield* V.set('res', res);
          })();
        if (e.t === 'visit') return V.set('u', vnum(e.id));
        return undefined;
      };
    },
    beats: events => {
      const fields = events.filter(e => e.t === 'field') as Extract<TreeEvent, {t: 'field'}>[];
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'Values a_v are in the nodes, and in the array at the numbering of the last scene: each heavy path is one block of cells.');
      keys.set(fields[0], '7 and 10 have heads 2 and 10; 10 has the deeper head, so its path, the single cell 6, is one range with maximum 3.');
      keys.set(fields[1], 'The light edge up from 10 leads to 6, head 1. Now 7 has the deeper head 2: its path 2, 4, 7 is the range [7, 9], maximum 7.');
      keys.set(fields[2], 'Both ends are on the heavy path with head 1: the last range [0, 2] runs from 1 to 6, maximum 6.');
      keys.set(events.find(e => e.t === 'found')!, 'max(3, 7, 6) = 7: three range queries for a path of nine vertices.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      const rng = (e: Extract<TreeEvent, {t: 'field'}>) => parse(e.value);
      return {
        lines: {build: '^Input', op: '#1', field: e => (e === fields[fields.length - 1] ? ['#9', '#12'] : ['#3', '#6']), visit: '#7', found: '#13', done: '#13'},
        say: {
          build: () => 'The same tree and layout; every node now carries its value.',
          op: () => `Path maximum from ${example.u} to ${example.w}.`,
          field: e => {
            const [lo, hi, u, w] = rng(e);
            return e === fields[fields.length - 1] ? `u = ${u} and w = ${w} share a heavy path: the range [${lo}, ${hi}].` : `The heavy path of ${u} is the range [${lo}, ${hi}].`;
          },
          visit: e => `Jump over the light edge: u = ${vnum(e.id)}.`,
          found: () => 'The answer is the largest value taken from the ranges.',
        },
        key: {build: key, field: key, found: key},
        slow: {build: slow, field: slow, found: slow},
      };
    },
  });
});
