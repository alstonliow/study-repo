// First node and successor on the tree of exm-bst-eleven-keys: first(15) walks left to 2; successor(15) is the first node of the
// right subtree (18, then left to 17); successor(13) climbs while the walk arrives from a right child (13, 7, 6) and answers 15.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {bstScene, keyFrames, keyOf} from '../src/lib/scenes/bst';
import algorithm, {example} from './fig-binary-trees-4.algo.ts';

export default makeScene2D(function* (view) {
  yield* bstScene(view, {
    algorithm, input: example, radius: 46,
    intro: 'The first node of a subtree is reached by going left as long as possible; the successor is the next node in traversal order.',
    beats: events => {
      type Kind = 'start' | 'left' | 'right' | 'up';
      const kind = new Map<TreeEvent, Kind>();
      const foundKind = new Map<TreeEvent, 'down' | 'up'>();
      const opOf = new Map<TreeEvent, string>();
      const tree = (events[0] as Extract<TreeEvent, {t: 'build'}>).tree;
      let cur = '', op = '', mode: 'down' | 'up' = 'down', fresh = false;
      for (const e of events) {
        if (e.t === 'op') {
          op = e.op.op;
          fresh = true;
          mode = 'down';
        }
        if (e.t === 'visit') {
          if (fresh) kind.set(e, 'start');
          else if (tree.nodes[cur].children[0] === e.id) kind.set(e, 'left');
          else if (tree.nodes[cur].children[1] === e.id) kind.set(e, 'right');
          else (kind.set(e, 'up'), (mode = 'up'));
          fresh = false;
          cur = e.id;
        }
        if (e.t === 'found') foundKind.set(e, mode);
        opOf.set(e, op);
      }
      const founds = events.filter(e => e.t === 'found');
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'The tree of the example, root 15. We run first(15), then successor(15) and successor(13).');
      keys.set(founds[0], 'first(15): follow left pointers 15, 6, 3, 2. The node 2 has no left child, so it is the first node.');
      keys.set(founds[1], 'successor(15): 15 has a right child, so the answer is the first node of that subtree: from 18 left to 17.');
      const up6 = events.find(e => e.t === 'visit' && e.id === 'n6' && kind.get(e) === 'up');
      if (up6) keys.set(up6, 'successor(13): 13 has no right child. The walk went up from a right child twice (13 to 7, 7 to 6); 6 is a left child, so the loop stops.');
      keys.set(founds[2], 'The successor of 13 is the parent of 6: the key 15, the next key after 13 in the traversal order.');
      return {
        lines: {
          op: e => (e.op.op === 'first' ? '#1' : '#6'),
          build: '#1',
          visit: e => {
            const k = kind.get(e)!, o = opOf.get(e);
            if (k === 'start') return o === 'first' ? '#2' : '#7';
            if (k === 'up') return '#11';
            if (k === 'right') return '#8';
            return '#3';
          },
          found: e => (foundKind.get(e) === 'up' ? '#13' : '#5'),
          done: '#13',
        },
        say: {
          op: e => (e.op.op === 'first' ? `first(${e.op.args[0]}): go left as long as possible.` : `successor(${e.op.args[0]}).`),
          visit: e => {
            const k = keyOf(e.id);
            switch (kind.get(e)!) {
              case 'start': return opOf.get(e) === 'first' ? `X = ${k}.` : `X = ${k}. Does it have a right child?`;
              case 'left': return `X.left exists: X moves to ${k}.`;
              case 'right': return `X has a right child: take the first node of that subtree, starting at ${k}.`;
              default: return `X = ${k} was the right child of its parent: move up to ${k}.`;
            }
          },
          found: e => (e.id ? (foundKind.get(e) === 'up' ? `The walk stopped at a left child: the answer is its parent ${keyOf(e.id)}.` : `No left child: ${keyOf(e.id)} is the answer.`) : 'Nothing is larger: there is no successor.'),
          done: () => 'All three queries are answered; each walk took at most the height of the tree.',
        },
        ...keyFrames(keys),
      };
    },
  });
});
