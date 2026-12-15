// Select and rank in the 20-key tree of exm-os-tree-twenty-keys: select rank 16 walks down comparing i with the size of the left subtree
// (sizes appear on the nodes as they are read); rank of 38 starts from its left subtree and climbs, adding at every right-child step.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {bstScene, keyFrames, keyOf} from '../src/lib/scenes/bst';
import algorithm, {example} from './fig-order-statistic-trees-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* bstScene(view, {
    algorithm, input: example, radius: 36, levelH: 150, badgeSide: "right",
    intro: 'Every node knows the size of its subtree. Select walks down, rank walks up.',
    beats: events => {
      const keys = new Map<TreeEvent, string>();
      const cmps = events.filter(e => e.t === 'compare');
      const founds = events.filter(e => e.t === 'found');
      const rankAt = events.findIndex(e => e.t === 'op' && e.op.op === 'rank');
      keys.set(events[0], 'An order-statistic tree of twenty keys, root 26. select(16) finds the key of rank 16; rank(38) is its inverse.');
      keys.set(cmps[0], 'select(16): the left subtree of 26 has 12 keys and 16 > 12, so the key is on the right; i becomes 16 - 12 - 1 = 3.');
      keys.set(cmps[2], 'At 30 the left subtree has 1 key and 3 > 1: go right with i = 3 - 1 - 1 = 1.');
      keys.set(founds[0], 'At 38 the left subtree has 1 key, equal to i: the key of rank 16 is 38. One node per level.');
      const up = events.filter((e, j) => j > rankAt && e.t === 'field' && e.name === 'r');
      keys.set(up[1], 'rank(38): 38 is a right child of 30, so r gains the size of 30 left subtree plus one: 1 + 1 + 1 = 3.');
      keys.set(founds[1], 'Up to the root: 41 is a right child of 26, so r gains 12 + 1. The rank of 38 is 16: select and rank agree.');
      return {
        lines: {
          build: '#1',
          op: e => (e.op.op === 'select' ? '#1' : '#13'),
          field: (e, ) => (events.indexOf(e) < rankAt ? (e.name === 'size' ? '#4' : e.name === 'i' && e.value === example.select ? '#2' : '#10') : e.name === 'size' ? '#14' : '#14'),
          visit: e => (events.indexOf(e) < rankAt ? '#3' : '#16'),
          compare: e => (e.result === '=' ? '#5' : e.result === '<' ? '#7' : '#9'),
          found: e => (events.indexOf(e) < rankAt ? '#6' : '#22'),
          done: '#22',
        },
        say: {
          op: e => (e.op.op === 'select' ? `select(${e.op.args[0]}): X starts at the root.` : `rank(${e.op.args[0]}): start at the node and climb.`),
          field: e => (e.name === 'size' ? `The size of ${keyOf(e.id)}'s subtree is ${e.value}.` : `${e.name} = ${e.value}.`),
          visit: e => (events.indexOf(e) < rankAt ? `X = ${keyOf(e.id)}.` : `c = ${keyOf(e.id)}.`),
          compare: e => `i = ${e.key} against n_L = ${e.with}: ${e.result === '=' ? 'equal, this is the node' : e.result === '<' ? 'go left' : 'go right'}.`,
          found: e => (events.indexOf(e) < rankAt ? `Return ${keyOf(e.id)}.` : `Return r: the rank of ${keyOf(e.id)}.`),
          done: () => 'Each walk follows one path, within the height of the tree.',
        },
        ...keyFrames(keys),
      };
    },
  });
});
