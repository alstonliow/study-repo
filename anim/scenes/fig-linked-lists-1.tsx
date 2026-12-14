// Linked list insert_first and delete_first on the list 9, 4, 7.
import {makeScene2D} from '@motion-canvas/2d';
import {FS} from '../src/lib/theme';
import {pointerScene} from '../src/lib/scenes/pointer';
import algorithm, {example} from './fig-linked-lists-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* pointerScene(view, {
    algorithm, input: example, vars: ['x'], view: {keyW: 112, keyH: 72, fontSize: FS.big},
    intro: 'The list 9, 4, 7 is a head pointer and nodes that each point to the next. Add 2 at the front, then take it off.',
    beats: () => ({
      lines: {
        build: '^insert_first',
        op: e => (e.op.op === 'insert_first' ? '^insert_first' : '^delete_first'),
        shape: e => (e.how === 'delete' || (e.how === 'move' && e.ring) || e.how === 'swing' && e.at === 'head' && e.shape.nodes.N?.state ? 'head}.\\mathrm{item}' : 'new node'),
        visit: 'head}.\\mathrm{item}',
        var: 'head}.\\mathrm{item}',
        done: 'return',
      },
      say: {
        op: e => (e.op.op === 'insert_first' ? 'insert_first(2).' : 'delete_first().'),
        shape: e => {
          if (e.how === 'make') return 'A new node N takes the item 2. It is not in the list yet.';
          if (e.how === 'link') return 'N.next is set to the old head: N points at 9.';
          if (e.how === 'swing') return e.shape.nodes.N?.state ? 'head moves on to head.next: it points at 9 again. Nothing points at N now.' : 'head is set to N: the pointer swings.';
          if (e.how === 'move') return e.ring ? 'N is unreachable: it drops out of the list.' : 'Only two pointers changed; no item moved.';
          return 'The list is 9, 4, 7 again.';
        },
        visit: () => 'The item of the first node is read before it is unlinked.',
        var: () => 'x = 2 is kept to return.',
        done: () => 'x = 2 is returned.',
      },
      key: {
        build: () => 'The list 9, 4, 7: head points at the first node, the last points at nothing.',
        shape: e => {
          if (e.how === 'link') return 'insert_first(2): the new node N points at the old head, 9.';
          if (e.how === 'swing' && !e.shape.nodes.N?.state) return 'head now points at N.';
          if (e.how === 'move' && !e.ring) return 'The list is 2, 9, 4, 7: two pointers changed, in O(1) time.';
          if (e.how === 'swing') return 'delete_first: head moves to 9; N is no longer reachable.';
          return null;
        },
        done: () => 'The list is 9, 4, 7 again; x = 2 was returned. Both operations took O(1) time.',
      },
    }),
  });
});
