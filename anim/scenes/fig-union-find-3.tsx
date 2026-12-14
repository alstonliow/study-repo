// Disjoint-set forest: seven edges of exm-union-find-components, then find(d) with path compression.
import {makeScene2D} from '@motion-canvas/2d';
import {FS} from '../src/lib/theme';
import {pointerScene} from '../src/lib/scenes/pointer';
import algorithm, {example} from './fig-union-find-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* pointerScene(view, {
    algorithm, input: example, trail: false, codeLine: 36, view: {fontSize: FS.body},
    intro: 'Ten vertices, each its own tree. Each edge joins the trees of its ends; the root of lower rank goes below the other.',
    beats: () => {
      let phase = 'union';
      let edge = 0;
      return {
        lines: {
          build: '^make_set',
          op: e => ((phase = e.op.op), e.op.op === 'find' ? '^find' : '^union'),
          visit: () => (phase === 'find' ? '$r\\gets x$' : '^$a\\gets$ find'),
          follow: '$r\\gets r.\\mathrm{parent}$',
          test: e => (e.text.startsWith('Both') ? '^if $a\\ne b' : 'a.\\mathrm{rank}<b.\\mathrm{rank}'),
          found: '^return $r$',
          done: '^return $r$',
          shape: e => (e.how === 'swing' || (e.how === 'move' && phase === 'find') ? '$x.\\mathrm{parent}\\gets r$'
            : e.how === 'union' ? '$b.\\mathrm{parent}\\gets a$' : 'a.\\mathrm{rank}\\gets a.\\mathrm{rank}+1'),
        },
        say: {
          op: e => `${e.op.op}(${e.op.args.join(', ')}).`,
          visit: e => `find(${e.id}): follow parents up to the root.`,
          follow: e => `The parent of ${e.from} is ${e.to}.`,
          found: e => `The root of d's tree is ${e.id}.`,
          shape: e => {
            if (e.how === 'swing') return `${e.at} now points straight at the root.`;
            if (e.how === 'union') return `${e.at} becomes a child of the other root.`;
            return phase === 'find' ? 'Path compression: the trees are flatter.' : 'The root of the joined tree has its new rank.';
          },
        },
        key: {
          build: () => 'Ten trees of one node, rank 0.',
          test: e => (e.text.startsWith('Both') ? 'The last edge (b, c): both ends already have the root a, so nothing changes.' : null),
          shape: e => {
            if (e.how === 'move' && phase === 'union') {
              edge++;
              if (edge === 4) return 'After four edges: b, e, a and h are roots of rank 1, each with one child.';
              if (edge === 5) return 'Edge (a, b): equal ranks, so b goes below a and a gets rank 2.';
              return null;
            }
            if (e.how === 'swing') return 'find(d): d pointed at b; now it points at the root a.';
            return null;
          },
          found: () => 'The tree of a is flat below its root: later finds from d take one step.',
        },
      };
    },
  });
});
