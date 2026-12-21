// Mex of the sliding window of exm-mex-and-mode-queries-1: the tree over the values 0..3 stores how many values below each node are present;
// the mex is found by one descent, the slide is two point updates, then a second descent.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {segScene} from '../src/lib/scenes/segtree';
import algorithm, {example, windowOf} from './fig-mex-and-mode-queries-1.algo.ts';
import {span} from './fig-segment-trees-2.algo.ts';

type Shape = Extract<TreeEvent, {t: 'shape'}>;
const range = (id: string) => `[${span(id).join(', ')}]`;

export default makeScene2D(function* (view) {
  yield* segScene(view, {
    algorithm, input: example,
    intro: 'A node stores how many of its values are present. A node that is full has no gap: the mex is in the first node that is not.',
    procedures: [[1, 11], [12, 15]],
    vars: ['win', 'mex'],
    leaf: id => (span(id)[0] === span(id)[1] ? String(span(id)[0]) : null),
    radius: 44,
    after: ({F, tree}) => {
      let w = 0;
      return e => {
        const V = F.vars!;
        if (e.t === 'build') return V.set('win', windowOf(example.seq, example.k, 0).join(' '));
        if (e.t === 'op' && e.op.op === 'slide')
          return (function* () {
            w++;
            yield* tree.unmark();
            yield* V.hide('mex');
            yield* V.set('win', windowOf(example.seq, example.k, w).join(' '));
          })();
        if (e.t === 'op') return tree.unmark();
        if (e.t === 'found' && e.id)
          return (function* () {
            yield* tree.mark([e.id], 'final');
            yield* V.set('mex', span(e.id)[0]);
          })();
        return undefined;
      };
    },
    beats: events => {
      const ops = events.filter(e => e.t === 'op') as Extract<TreeEvent, {t: 'op'}>[];
      const founds = events.filter(e => e.t === 'found');
      const shapes = events.filter((e): e is Shape => e.t === 'shape');
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'The window 1 0 3 holds the values 0, 1, 3: the leaves store 1 1 0 1, the root 3 of the 4 values.');
      keys.set(ops[0], 'mex: start at the root and always go to the child that is not full.');
      keys.set(founds[0], '[0, 1] is full (2 of 2), so go right; in [2, 3] the left leaf stores 0 of 1: the mex is 2.');
      keys.set(ops[1], 'Slide: remove 1 and add 2. Each is a point update of a leaf and its ancestors.');
      keys.set(shapes[shapes.length - 1], 'The root again stores 3: the window 0 3 2 holds three different values.');
      keys.set(founds[1], '[0, 1] now stores 1 of 2: not full, so go left; the leaf 0 is full, so go right: the leaf 1 stores 0. The mex is 1.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      const stepOf = (e: Extract<TreeEvent, {t: 'visit'}>) => {
        const k = events.indexOf(e), prev = events[k - 1];
        return prev?.t === 'visit' ? (span(e.id)[0] === span(prev.id)[0] ? 'left' : 'right') : 'root';
      };
      return {
        lines: {
          build: '^Input', op: e => (e.op.op === 'mex' ? '#1' : '#12'),
          visit: e => {
            const s = stepOf(e);
            return s === 'root' ? '#2' : s === 'left' ? ['#4', '#5'] : ['#6', '#7'];
          },
          shape: '#14', found: '#10', done: '#11',
        },
        say: {
          build: () => 'The tree over the values 0 to 3.',
          op: e => (e.op.op === 'mex' ? 'mex(): descend from the root.' : `Slide the window: remove ${e.op.args[0]}, add ${e.op.args[1]}.`),
          visit: e => {
            const s = stepOf(e);
            return s === 'root' ? 'Start at the root.' : s === 'left' ? `The left child was not full: go left to ${range(e.id)}.` : `The left child was full: go right to ${range(e.id)}.`;
          },
          shape: e => `${range(e.at!)} now stores ${(e as Shape).tree.nodes[e.at!].keys[0]}.`,
          found: e => `The leaf ${span(e.id!)[0]} is missing from the window: the mex is ${span(e.id!)[0]}.`,
        },
        key: {build: key, op: key, shape: key, found: key},
        slow: {build: slow, op: slow, shape: slow, found: slow},
      };
    },
  });
});
