// Stack push and pop on [15, 6, 2, 9]: push 17, push 3, pop.
import {makeScene2D} from '@motion-canvas/2d';
import {seqScene} from '../src/lib/scenes/seq';
import algorithm, {example} from './fig-stacks-and-queues-3.algo.ts';

export default makeScene2D(function* (view) {
  yield* seqScene(view, {
    algorithm, input: example, frame: {title: 'Stack in an array'}, kind: 'stack',
    intro: 'A stack lives in an array S: the items fill S[0..n-1] and n counts them.',
    beats: () => {
      let ops = 0;
      return {
        lines: {
          op: e => (e.op.op === 'push' ? 'push$(x)$:' : 'pop$()$:'),
          test: 'if $n=0$',
          push: 'S[n]\\gets x',
          pop: ['n\\gets n-1', 'return $S[n]$'],
        },
        say: {
          op: e => `${e.op.op}${e.op.args.length ? `(${e.op.args[0]})` : '()'}.`,
          test: e => (e.yes ? 'n = 0: nothing to pop.' : `n = ${e.n}, not 0: there is an item to pop.`),
          push: e => `S[${e.slot}] gets ${e.value}, and n becomes ${e.n}.`,
          pop: e => `n becomes ${e.n}, and S[${e.slot}] = ${e.value} is returned.`,
        },
        key: {
          op: () => (++ops === 1 ? 'S holds 15, 6, 2, 9 in S[0..3]: n = 4, and the top of the stack is S[n − 1] = 9.' : null),
          push: e => (e.value === 17 ? 'push(17) writes S[4], where n pointed: n = 5, and 17 is the top.' : 'push(3) writes S[5]; n = 6.'),
          pop: () => 'pop only lowers n: 3 is returned from S[5], which is free again but not erased.',
          done: () => 'Last in, first out: 3 went in last and came out first; 15, 6, 2, 9, 17 remain.',
        },
      };
    },
  });
});
