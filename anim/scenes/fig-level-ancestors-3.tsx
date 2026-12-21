// la(8, 3) on the tree of exm-level-ancestors-1: the jump pointer of length 2 leads from 8 to 3, whose long path has the ladder
// [1, ..., 6]; one read one place above 3 gives 2.
import {makeScene2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {DUR} from '../src/lib/motion.ts';
import {Tags, tourScene, treeEdges} from '../src/lib/scenes/tourtree';
import {decompose, vid, vnum} from './fig-level-ancestors-2.algo.ts';
import algorithm, {example, log2, topOf, up} from './fig-level-ancestors-3.algo.ts';

const D = decompose(example.parent);
const SLOTS = Math.max(...Object.values(D.ladders).map(l => l.length));

export default makeScene2D(function* (view) {
  const j = log2(example.k), jump = 2 ** j, rest = example.k - jump;
  const u = up(example.parent, example.v, jump);
  const chain = Array.from({length: jump + 1}, (_, i) => up(example.parent, example.v, i));
  yield* tourScene(view, {
    algorithm, input: example,
    intro: 'Jump by the largest power of two that fits in k; the rest is shorter than the height of the vertex reached, so a ladder holds the answer.',
    cells: Array(SLOTS).fill(null),
    vars: ['k', 'j', 'u'],
    radius: 31, split: 0.82, levelH: 84, room: {above: 0, below: 0}, skip: ['jump', 'ladder'],
    after: ({T, F, tree, arr}) => {
      const tags = new Tags(T, tree, treeEdges(example.parent, vid), 4, F.L.stage);
      tree.root.add(tags.root);
      return (e: TreeEvent) => {
        const V = F.vars!;
        if (e.t === 'build') return all(...D.h.map((h, i) => tags.set(vid(i + 1), `h=${h}`)));
        if (e.t === 'op') return V.set('k', example.k);
        if (e.t === 'field' && e.name === 'jump')
          return (function* () {
            yield* all(V.set('j', j), tree.path(chain.map(vid), 'current', 'path'));
          })();
        if (e.t === 'visit' && e.id !== vid(example.v)) return V.set('u', vnum(e.id));
        if (e.t === 'field' && e.name === 'ladder')
          return (function* () {
            const L = D.ladders[Number(e.value)];
            for (let i = 0; i < L.length; i++) {
              yield* arr.write(i, L[i], tree.pos(vid(L[i])));
              yield* waitFor(DUR.quick);
            }
            yield* arr.setCell(L.indexOf(u), 'current');
          })();
        if (e.t === 'found')
          return (function* () {
            const L = D.ladders[topOf(example.parent, u)];
            yield* all(arr.setCell(L.indexOf(u) - rest, 'final'), tree.mark([e.id!], 'final'));
          })();
        return undefined;
      };
    },
    beats: events => {
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'Every vertex also holds its jump pointers: the ancestors 1, 2, 4, … levels above it.');
      keys.set(events.find(e => e.t === 'field' && e.name === 'jump')!, `k = ${example.k}: the largest power of two not above it is 2^${j} = ${jump}. The jump pointer takes 8 up two levels, over 7, to ${u}.`);
      keys.set(events.find(e => e.t === 'field' && e.name === 'ladder')!, `h(${u}) = ${D.h[u - 1]} > ${jump}, so what is left, ${rest} level, lies inside the ladder of the path through ${u}: [${D.ladders[1].join(', ')}].`);
      keys.set(events.find(e => e.t === 'found')!, `One read, one cell to the left of ${u}: la(${example.v}, ${example.k}) = ${events.find(e => e.t === 'found')!.id!.slice(1)}. No further climbing.`);
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {build: '^Input', op: '#1', visit: '#5', field: e => (e.name === 'jump' ? '#5' : '#6'), found: '#6', done: '#7'},
        say: {
          build: () => 'The tree with the heights of the last scene.',
          op: () => `la(${example.v}, ${example.k}): the ancestor ${example.k} levels above ${example.v}.`,
          visit: e => (e.id === vid(example.v) ? `Start at ${example.v}.` : `u = ${vnum(e.id)}.`),
          field: e => (e.name === 'jump' ? `j = ${j}: jump ${jump} levels.` : 'The ladder of the long path through u, laid out in the array.'),
          found: () => `Read the ladder ${rest} place${rest > 1 ? 's' : ''} before u.`,
        },
        key: {build: key, field: key, found: key},
        slow: {build: slow, field: slow, found: slow},
      };
    },
  });
});
