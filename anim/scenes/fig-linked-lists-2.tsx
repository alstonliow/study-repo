// Doubly linked list with a sentinel: search 16, insert 25 at the front, delete the node 4.
import {makeScene2D} from '@motion-canvas/2d';
import {FS} from '../src/lib/theme';
import {pointerScene} from '../src/lib/scenes/pointer';
import algorithm, {example} from './fig-linked-lists-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* pointerScene(view, {
    algorithm, input: example, trail: false, view: {keyW: 72, keyH: 64, fontSize: FS.body},
    intro: 'The list 9, 16, 4, 1 is a circle through the sentinel nil: every node has a node on each side.',
    beats: () => {
      let phase = 'search'; // set by the operation event, read by the shape events after it
      return {
        lines: {
          build: '^Input',
          op: e => ((phase = e.op.op), e.op.op === 'search' ? '^search' : e.op.op === 'insert' ? '^insert' : '^delete'),
          visit: e => (e.id === 'nil' ? '^$p\\gets\\mathit{nil}' : '^$p.\\mathrm{prev}.\\mathrm{next}'),
          follow: e => (e.from === 'nil' ? '^$p\\gets\\mathit{nil}' : '^$p\\gets p.\\mathrm{next}$'),
          test: '^while',
          found: 'return $p$',
          shape: e => (phase === 'delete' ? '^$p.\\mathrm{prev}.\\mathrm{next}'
            : e.how === 'make' || e.how === 'link' ? '^$p.\\mathrm{next}\\gets\\mathit{nil}' : '^$\\mathit{nil}.\\mathrm{next}.'),
        },
        say: {
          op: e => `${e.op.op}(${e.op.args[0]}).`,
          visit: e => (e.id === 'nil' ? 'p starts at nil.next, the first node.' : 'p is the node to delete: 4.'),
          follow: () => 'p moves to the next node.',
          found: e => (e.id ? 'p.key = 16: the search returns this node.' : 'Not found: p came back to nil.'),
          shape: e => {
            if (e.how === 'make') return 'A new node p holds 25. It is not linked in yet.';
            if (e.how === 'link') return 'p.next is set to nil.next and p.prev to nil: two pointers leave p.';
            if (phase === 'delete') {
              if (e.how === 'swing') return e.at === 'k16' ? 'The previous node skips p: its next is p.next.' : 'The next node points back past p: its prev is p.prev.';
              return e.ring ? 'Nothing reaches p now: it leaves the list.' : 'The list is 25, 9, 16, 1.';
            }
            if (e.how === 'swing') return e.at === 'nil' ? 'nil.next is set to p.' : 'The old first node points back at p: its prev is p.';
            return 'p slides into place: four pointers changed.';
          },
        },
        key: {
          build: () => 'A circular doubly linked list: next runs on top, prev below, and nil closes the circle.',
          found: () => 'search(16): p walked from nil.next = 9 to 16 and stopped at the key.',
          shape: e => {
            if (e.how === 'link') return 'insert(25): p points at the old first node and at nil.';
            if (phase === 'insert' && e.how === 'swing' && e.at === 'nil') return 'The old first node and nil now point at p: the front is linked in.';
            if (phase === 'insert' && e.how === 'move') return 'The list is 25, 9, 16, 4, 1: no special case for the front.';
            if (phase === 'delete' && e.how === 'swing' && e.at === 'k1') return 'delete(4): its two neighbours point at each other.';
            return null;
          },
          done: () => 'The list is 25, 9, 16, 1. Insertion and deletion are the same few pointer changes anywhere.',
        },
      };
    },
  });
});
