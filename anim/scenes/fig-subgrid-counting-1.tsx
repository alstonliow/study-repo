// The stack of heights on the grid AABB / BAAB / AAAA (notes/cs/numbers-and-counting/subgrid-counting).
import {makeScene2D} from '@motion-canvas/2d';
import {subgridScene} from '../src/lib/scenes/subgrid';
import algorithm, {example} from './fig-subgrid-counting-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* subgridScene(view, {
    algorithm, input: example,
    intro: 'Each row gives column heights h; a stack of columns with growing heights gives s[j], the rectangles with their bottom-right corner in column j.',
    beats: () => ({
      lines: {
        row: ['$h[j]\\gets1+h[j]', '$b\\gets0$'],
        visit: e => (e.reset ? ['if $j>1$', '$b\\gets j-1$'] : 'for $j=1$'),
        pop: 'pop $S$',
        count: ['$p\\gets', 'push $j$'],
        done: 'return',
      },
      key: {
        visit: e => (e.reset && e.i === 0 && e.j === 2 ? 'The colour changes before column 3: the stack restarts, and b = 2 is the column before the new block.' : null),
        pop: e => (e.i === 2 && e.j === 1 && e.by === 2 ? 'Column 3 (height 2) pops column 2 (height 3); the stack top is now column 1, so s[3] = 1 + 2·2 = 5.' : null),
        row: e => (e.i === 0 ? 'Row 1 is AABB: all heights are 1, since there is no row above.' : e.i === 2 ? 'Row 3 is one colour block, so one stack serves all four columns; the heights are 1, 3, 2, 1.' : null),
        count: e => (e.i === 2 && e.j === 3 ? 'Column 4: columns 3 and 1 are popped, the stack is empty, and s[4] = 1·4 = 4.' : null),
        done: () => 'The total is 6 + 7 + 14 = 27 single-colour subrectangles, each column pushed and popped once.',
      },
    }),
  });
});
