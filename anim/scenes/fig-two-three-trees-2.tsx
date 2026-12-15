// Search in a 2-3 tree: 15 is found in a leaf, 17 ends below the leaf 15. A key chip walks down; the keys of a node are compared in order.
import {makeScene2D} from '@motion-canvas/2d';
import {twoThreeScene} from '../src/lib/scenes/two-three';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import algorithm, {example} from './fig-two-three-trees-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* twoThreeScene(view, {
    algorithm, input: example,
    intro: 'A node with one key has two children, a node with two keys has three; all leaves are at the same depth.',
    beats: events => {
      const opOf = new Map<TreeEvent, number>(), first = new Set<TreeEvent>();
      let key = 0, seen = false;
      for (const e of events) {
        if (e.t === 'op') (key = Number(e.op.args[0]), (seen = false));
        opOf.set(e, key);
        if (e.t === 'visit' && !seen) (first.add(e), (seen = true));
      }
      const compares = events.filter(e => e.t === 'compare');
      const founds = events.filter(e => e.t === 'found');
      const visits = events.filter(e => e.t === 'visit');
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'A 2-3 tree. A node with keys a < b has three children: keys below a, between a and b, above b.');
      keys.set(compares[1], '15 > 10 and 15 < 20, so the search goes to the child between 10 and 20.');
      keys.set(founds[0], '15 is a key of this node: return yes.');
      keys.set(compares[4], '17 > 10 and 17 < 20: the same child as before. Its only key, 15, is smaller than 17.');
      keys.set(founds[1], '17 is larger than 15, and this leaf has no children: X becomes none, and the answer is no.');
      const k = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {
          build: '^Input', op: '^Input',
          visit: e => (first.has(e) ? '#1' : '#5'),
          compare: '#2',
          found: e => (e.id ? '#3' : ['#5', '#7']),
          done: '#7',
        },
        say: {
          op: e => `Search for ${(e as {op: {args: unknown[]}}).op.args[0]}: the key walks down from the root.`,
          visit: (e, c) => {
            const n = c.tree!.nodes[e.id].keys.join(' ');
            return first.has(e) ? `X is the root, ${n}.` : `X moves to the child that was chosen: ${n}.`;
          },
          compare: (e, c) => {
            const ks = c.tree!.nodes[e.id].keys, i = ks.indexOf(e.with), last = i === ks.length - 1;
            if (e.result === '=') return `${e.key} = ${e.with}: ${e.key} is a key of X.`;
            if (e.result === '>') return last ? `${e.key} > ${e.with}: larger than every key of X, so the last child is next.` : `${e.key} > ${e.with}: compare with the next key.`;
            return `${e.key} < ${e.with}: ${i === 0 ? 'the first' : 'the middle'} child is next.`;
          },
          found: e => (e.id ? 'Return yes.' : 'There is no child to go to: return no.'),
          done: () => 'Both searches are done.',
        },
        key: {build: k, compare: k, found: k},
        slow: {build: slow, compare: slow, found: slow},
      };
    },
  });
});
