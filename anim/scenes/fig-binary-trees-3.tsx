// Traversal order of the tree of exm-bst-eleven-keys: the walk goes down, climbs back up and outputs a node after its left
// subtree; each output key drops straight down onto a line, into the column of its node.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {bstScene, keyFrames, keyOf} from '../src/lib/scenes/bst';
import algorithm, {example} from './fig-binary-trees-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* bstScene(view, {
    algorithm, input: example, rail: true, radius: 46,
    intro: 'The traversal order lists a subtree as: its left subtree, the node, its right subtree. The line below receives the keys.',
    beats: events => {
      // what each visit is: the root, a step down to a child, a return that is followed by the output, or a pass through a finished node
      type Kind = 'root' | 'left' | 'right' | 'up' | 'out';
      const kind = new Map<TreeEvent, Kind>();
      const from = new Map<TreeEvent, string>(); // the node the walk came from
      const lone = new Set<TreeEvent>(); // a step down to a node that is output at once (no left child)
      const nth = new Map<TreeEvent, number>();
      const seen = new Set<string>();
      let cur = '', n = 0;
      const tree = (events[0] as Extract<TreeEvent, {t: 'build'}>).tree;
      events.forEach((e, i) => {
        if (e.t === 'visit') {
          const next = events[i + 1];
          const out = next?.t === 'found' && next.id === e.id;
          if (!seen.has(e.id)) {
            kind.set(e, cur ? (tree.nodes[cur].children[0] === e.id ? 'left' : 'right') : 'root');
            if (out) lone.add(e);
          } else kind.set(e, out ? 'out' : 'up');
          from.set(e, cur);
          seen.add(e.id);
          cur = e.id;
        }
        if (e.t === 'found') nth.set(e, ++n);
      });
      const found = events.filter(e => e.t === 'found');
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'A binary search tree on eleven keys, root 15. The line under it will receive the keys in traversal order.');
      keys.set(found[0], '2 has no left subtree, so it is output first: its key drops straight down onto the line.');
      keys.set(found.find(e => e.t === 'found' && e.id === 'n6')!, 'The left subtree of 6 (2, 3, 4) is on the line, so 6 follows. Next comes the subtree of 7.');
      keys.set(found.find(e => e.t === 'found' && e.id === 'n15')!, 'The root is output after its whole left subtree: 2, 3, 4, 6, 7, 9, 13 are on the line. The right subtree comes next.');
      keys.set(events[events.length - 1], 'The line reads 2, 3, 4, 6, 7, 9, 13, 15, 17, 18, 20, each key under its own node: the traversal order of the tree.');
      return {
        lines: {
          build: '^Input',
          visit: e => ({root: '#1', left: '#2', right: '#4', up: '#5', out: '#3'})[kind.get(e)!],
          found: '#3',
          done: '#5',
        },
        say: {
          visit: e => {
            const k = keyOf(e.id), p = keyOf(from.get(e)!);
            switch (kind.get(e)!) {
              case 'root': return `list(${k}): the root. A subtree is listed starting with its left subtree.`;
              case 'left': return `Down to the left child ${k}.${lone.has(e) ? ' It has no left subtree, so it is output at once.' : ''}`;
              case 'right': return `Down to the right child ${k}.${lone.has(e) ? ' It has no left subtree, so it is output at once.' : ''}`;
              case 'out': return `Back at ${k}: its left subtree is done, so ${k} is output now.`;
              default: return `The right subtree of ${k} is done, and so is ${k}: climb on (from ${p}).`;
            }
          },
          found: e => `Output ${keyOf(e.id)}, number ${nth.get(e)}: its key drops onto the line.`,
          done: () => 'The call on the root returns: all eleven keys are on the line.',
        },
        ...keyFrames(keys),
      };
    },
  });
});
