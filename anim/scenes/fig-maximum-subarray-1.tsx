// Maximum subarray by divide and conquer on the 8 differences of exm-maximum-subarray-prices' first 9 prices.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene, callsOf} from '../src/lib/scenes/arrays';
import {fmt} from '../src/lib/algo.ts';
import algorithm, {example} from './fig-maximum-subarray-1.algo.ts';

export default makeScene2D(function* (view) {
  yield* arrayScene(view, {
    algorithm, input: example, values: example.map(fmt), stack: 'auto', vars: ['mid', 'sum', 'best'], frame: {speed: 0.5},
    intro: 'The best subarray lies in the left half, in the right half, or across the middle: solve both halves, then scan out from the middle.',
    beats: events => {
      const at = callsOf(events);
      let crossings = 0;
      const sum = (lo: number, hi: number) => example.slice(lo, hi + 1).reduce((s, x) => s + x, 0);
      return {
        lines: {call: 'lo=hi', range: e => (e.tag === 'call' ? 'mid\\gets' : e.tag === 'best' ? 'return whichever' : 'best crossing'), return: e => ((at(e)[0] === at(e)[1]) ? 'return $(lo,lo,A[lo])$' : 'return whichever')},
        say: {
          call: e => (e.args[0] === e.args[1] ? `maxsub(${e.args[0]}, ${e.args[1]}): one item, which is its own best subarray.` : `maxsub(${e.args[0]}, ${e.args[1]}): solve both halves first.`),
          range: e => {
            if (e.tag === 'call') return `Work on A[${e.lo}..${e.hi}]: mid = ${(e.lo + e.hi) >> 1}.`;
            if (e.tag === 'left') return `Left scan: A[${e.lo}..${e.hi}] sums to ${fmt(sum(e.lo, e.hi))}.`;
            if (e.tag === 'right') return `Right scan: A[${e.lo}..${e.hi}] sums to ${fmt(sum(e.lo, e.hi))}.`;
            if (e.tag === 'cross') return `The best crossing subarray is A[${e.lo}..${e.hi}], sum ${fmt(sum(e.lo, e.hi))}.`;
            if (e.tag === 'best') return `The best of the three is A[${e.lo}..${e.hi}], sum ${fmt(sum(e.lo, e.hi))}.`;
            return 'Back to this range: the halves are solved.';
          },
          return: (e, c) => `maxsub(${at(e)[0]}, ${at(e)[1]}) returns ${e.value}.`,
          final: e => `The maximum subarray is A[${e.i[0]}..${e.i[e.i.length - 1]}], sum 20: buy on day 3, sell on day 4.`,
        },
        key: {
          call: e => (e.args[0] === 0 && e.args[1] === 7 ? 'maxsub(0, 7): the whole array, a frame on the stack.' : null),
          range: e => (e.tag === 'cross' && ++crossings === 1 ? `The first crossing subarray: A[${e.lo}..${e.hi}], sum ${fmt(sum(e.lo, e.hi))}.`
            : e.tag === 'best' && e.lo === 3 && e.hi === 3 && crossings === 3 ? 'At the top: left 20, right 18 and crossing 17: the left wins.' : null),
          final: () => 'The maximum subarray is A[3..3], sum 20: buy on day 3, sell on day 4.',
        },
      };
    },
  });
});
