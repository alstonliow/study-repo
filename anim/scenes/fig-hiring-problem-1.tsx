// Hire-assistant on the third order of exm-hiring-counts (notes/cs/algorithms/hiring-problem).
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-hiring-problem-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example, badge: true, vars: ['best', 'hires'], pointers: [['i', 'frontier']],
    intro: 'Candidates arrive in this order; a candidate is hired exactly when they are better than everyone before.',
    beats: events => {
      const total = events.filter(e => e.t === 'mark' && e.state === 'final').length;
      return {
        lines: {compare: 'better than'},
        say: {
          compare: (e, c) => (e.result ? `Candidate ${c.values[e.i]} is better than the best so far, ${c.values[e.j]}: hire.` : `Candidate ${c.values[e.i]} is not better than ${c.values[e.j]}: no hire.`),
          done: () => `${total} hires in all: the candidates that beat everyone before them.`,
        },
        key: {
          compare: e => (e.result && e.i === 3 ? 'Rank 8 beats 5: the second hire.' : e.result && e.i === 6 ? 'Rank 10, the best, is hired; nobody after can beat it.' : null),
          done: () => `${total} hires: ranks 5, 8 and 10.`,
        },
      };
    },
  });
});
