// The i-th node of the subtree of X, i = 5 on the search tree of fig-binary-search-trees-1 with the subtree size stored in each node:
// compare i with the size of the left subtree, go left, or subtract and go right (the variable i rolls to its new value).
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {bstScene, keyFrames, keyOf} from '../src/lib/scenes/bst';
import algorithm, {example} from './fig-binary-search-trees-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* bstScene(view, {
    algorithm, input: example, radius: 48, levelH: 190,
    intro: 'Every node stores the size of its subtree. The sizes tell which side holds the i-th node.',
    beats: events => {
      const keys = new Map<TreeEvent, string>();
      const cmps = events.filter(e => e.t === 'compare');
      const sizes = events.filter(e => e.t === 'field' && e.name === 'size');
      const iEv = events.filter(e => e.t === 'field' && e.name === 'i');
      keys.set(sizes[sizes.length - 1], 'The sizes are stored: the root 8 counts all nine nodes, its left subtree 4 and its right subtree 4.');
      keys.set(cmps[0], 'Index i = 5 against the left subtree of 8, which has size 4: 5 > 4, so the node is on the right.');
      keys.set(iEv[1], 'The left subtree and the root 8 take five places (0 to 4): the node is index 0 of the right subtree, so i becomes 5 - 4 - 1 = 0.');
      keys.set(cmps[2], 'At 10 the left subtree is empty, n_L = 0 = i: the node is 10.');
      keys.set(events[events.length - 1], 'The node of index 5 is 10, found in one path from the root: 2, 4, 6, 7, 8 come before it.');
      return {
        lines: {
          build: '^Input',
          field: e => (e.name === 'size' ? '^Input' : events.indexOf(e) < events.findIndex(x => x.t === 'op') ? '^Input' : '#8'),
          op: '^Input',
          visit: e => (events.findIndex(x => x.t === 'visit') === events.indexOf(e) ? '#1' : '#4'),
          compare: e => (e.result === '<' ? ['#2', '#3'] : e.result === '=' ? '#5' : '#7'),
          found: '#6',
          done: '#6',
        },
        say: {
          field: e => (e.name === 'size' ? `${keyOf(e.id)} stores the size ${e.value}.` : events.indexOf(e) === events.findIndex(x => x.t === 'field' && x.name === 'i') ? `The index i = ${e.value}.` : `i = i - n_L - 1 = ${e.value}.`),
          op: e => `get_at(${e.op.args[0]}): which key is at index ${e.op.args[0]}?`,
          visit: e => `X = ${keyOf(e.id)}.`,
          compare: e => `n_L = ${e.with} is the size of the left subtree of ${keyOf(e.id)}. i = ${e.key} ${e.result === '<' ? '<' : e.result === '=' ? '=' : '>'} ${e.with}: ${e.result === '<' ? 'go left' : e.result === '=' ? 'this is the node' : 'go right'}.`,
          found: e => `Return ${keyOf(e.id)}.`,
          done: () => 'One path from the root answered the query.',
        },
        ...keyFrames(keys),
      };
    },
  });
});
