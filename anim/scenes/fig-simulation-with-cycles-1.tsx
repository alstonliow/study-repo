// Skipping a cycle on nine states (notes/cs/algorithm-patterns/simulation-with-cycles): the map f above, the first-seen times below.
import {makeScene2D} from '@motion-canvas/2d';
import {arrayScene} from '../src/lib/scenes/arrays';
import algorithm, {example} from './fig-simulation-with-cycles-1.algo.ts';

export default makeScene2D(function* (view) {
  const {f} = example;
  yield* arrayScene(view, {
    algorithm, input: example, values: f, label: 'f', view: {indices: 0}, out: {label: 'seen', values: f.map((): null => null), indices: 0}, vars: ['t', 'μ', 'λ', 'r'], pointers: [['s', 'current']],
    intro: 'Walk from state 0, writing the time each state is first reached under it, until a state comes up again; the cycle then tells where step 10⁶ lands.',
    beats: (events) => {
      const walkEnd = events.findIndex(e => e.t === 'mark');
      const replayAt = events.findIndex(e => e.t === 'range');
      const firstPick = events.findIndex(e => e.t === 'pick');
      const lastWalk = events.map(e => e.t).lastIndexOf('pick', walkEnd);
      const first = new Map<number, number>();
      for (const e of events) if (e.t === 'out') first.set(e.i, Number(e.value));
      const at = (e: unknown) => events.indexOf(e as never);
      return {
        lines: {
          pick: e => (at(e) === firstPick ? 'none for every' : at(e) < walkEnd ? '$s\\gets f(s)$; $t' : at(e) === replayAt + 1 ? '$s\\gets s_0$#2' : '$s\\gets f(s)$#2'),
          out: '$seen[s]\\gets t$',
          final: e => (at(e) < replayAt ? '$\\mu\\gets seen[s]$' : 'return'),
          range: ['if $K<\\mu$', 'end if'],
        },
        say: {
          pick: e => {
            if (at(e) === firstPick) return 'Start at s = 0, with nothing seen yet and t = 0.';
            if (at(e) < walkEnd) return at(e) === lastWalk ? `s = f(s) = ${e.i}, and seen[${e.i}] = ${first.get(e.i)} already: the walk has come round.` : `s = f(s) = ${e.i}, not seen before.`;
            if (at(e) === replayAt + 1) return 'Start again from s₀ = 0 and walk r steps.';
            return `s = f(s) = ${e.i}.`;
          },
          out: e => `seen[${e.i}] = ${e.value}: state ${e.i} is reached at time ${e.value}.`,
          final: (e, c) => (at(e) < replayAt ? `μ = seen[${e.i[0]}] = ${c.vars['μ']} and λ = t − μ = ${c.vars.t} − ${c.vars['μ']} = ${c.vars['λ']}: the cycle has ${c.vars['λ']} states.` : `The state after 10⁶ steps is ${e.i[0]}, found in only ${c.vars.r} steps.`),
          range: (_e, c) => `K = 10⁶ ≥ μ, so r = μ + ((K − μ) mod λ) = ${c.vars['μ']} + (999998 mod ${c.vars['λ']}) = ${c.vars.r}.`,
        },
        key: {
          out: e => (e.i === 7 ? 'Three states in, the times 0, 1, 2 are written: each state gets the time it is first reached.' : null),
          range: () => 'The walk to step 10⁶ is shortened to r = 4 steps.',
          pick: e => (at(e) === lastWalk ? `State ${e.i} is back: seen[${e.i}] = ${first.get(e.i)} and t = 8, so the walk repeats from here.` : null),
          final: e => (at(e) < replayAt ? 'The tail is 2 steps (0, 3) and the cycle has 6 states (7, 1, 5, 2, 8, 4): 8 states seen, at most N = 9.' : 'The answer is 5: the state after 4 steps is the state after a million.'),
        },
        title: {range: () => 'Steps r'},
      };
    },
  });
});
