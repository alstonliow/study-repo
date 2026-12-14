// Union by size with linked lists: elements a..h, five unions, find(f).
import {makeScene2D} from '@motion-canvas/2d';
import {FS} from '../src/lib/theme';
import {pointerScene} from '../src/lib/scenes/pointer';
import algorithm, {example} from './fig-union-find-2.algo.ts';

export default makeScene2D(function* (view) {
  yield* pointerScene(view, {
    algorithm, input: example, vars: ['X', 'Y'], view: {colW: 150, rowH: 220, keyW: 88, keyH: 56, fontSize: FS.body},
    intro: 'Each element is a node that names the head of its list; each head also keeps its list size.',
    beats: () => {
      let unions = 0;
      return {
        lines: {
          build: '^find',
          op: e => (e.op.op === 'find' ? '^find' : '^union'),
          var: '$X\\gets x.\\mathrm{head}$',
          test: e => (e.text.startsWith('Same') ? '^if $X\\ne Y$' : 'X.\\mathrm{size}<Y.\\mathrm{size}'),
          visit: '^find',
          found: '^find',
          done: '^find',
          shape: e => (e.how === 'tag' && e.ring ? '$X\\gets x.\\mathrm{head}$' : e.how === 'tag' ? '$z.\\mathrm{head}\\gets X$' : 'append'),
        },
        say: {
          op: e => `${e.op.op}(${e.op.args.join(', ')}).`,
          var: e => `${e.name} = ${e.value}: the head of that list.`,
          shape: e => {
            if (e.how === 'tag') return e.ring ? 'The heads of the two lists.' : `${e.at}.head is now ${e.shape.nodes[e.at!].tag!.slice(5)}.`;
            if (e.how === 'link') return `The last node of X's list is linked to Y's first.`;
            return 'The nodes of the smaller list slide into the larger one; the size is updated.';
          },
          visit: e => `find(${e.id}) reads the head tag of ${e.id}, one step.`,
          found: e => `${e.id} is the head: find(f) = ${e.id}.`,
        },
        key: {
          build: () => 'Eight elements, eight lists of one node; each node is its own head.',
          shape: e => {
            if (e.how !== 'move') return null;
            unions++;
            return unions === 1 ? 'union(a, b): b took the head a and joined a; the list has size 2.'
              : unions === 3 ? 'union(a, c): c and d joined a and b; every element of the smaller list got a new head.'
              : unions === 5 ? 'union(a, e): e and f slid into a\'s row: six elements, head a. The larger list never moves.'
              : null;
          },
          found: () => 'find(f) = a in one step: just read f\'s head tag.',
        },
        slow: {shape: e => e.how === 'move' && unions >= 0},
      };
    },
  });
});
