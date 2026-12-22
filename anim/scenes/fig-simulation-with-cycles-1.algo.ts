// note-source: 819a7f89
// Skipping a cycle (notes/cs/algorithm-patterns/simulation-with-cycles, exm-sim-cycle-2): nine states, f = 3 5 8 7 7 2 0 1 4,
// start 0, K = 10^6. The first-seen times fill until state 7 repeats; then s_K is a walk of r = mu + ((K - mu) mod lambda) steps.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export interface Input {
  f: number[];
  s0: number;
  K: number;
}

export const example: Input = {f: [3, 5, 8, 7, 7, 2, 0, 1, 4], s0: 0, K: 1_000_000};

export default defineAlgorithm<Input, ArrayEvent, number>({
  example,
  *run({f, s0, K}) {
    const seen: (number | null)[] = f.map((): number | null => null);
    let s = s0, t = 0;
    yield {t: 'var', name: 't', value: 0};
    yield {t: 'pick', i: s, name: 's'};
    while (seen[s] === null) {
      seen[s] = t;
      yield {t: 'out', i: s, value: t};
      s = f[s];
      t++;
      yield {t: 'var', name: 't', value: t};
      yield {t: 'pick', i: s, name: 's'};
    }
    const mu = seen[s]!, lam = t - mu;
    // the cells of the cycle light up
    const cyc: number[] = [];
    for (let x = s; !cyc.includes(x); x = f[x]) cyc.push(x);
    yield {t: 'mark', i: cyc, state: 'frontier'};
    yield {t: 'outmark', i: [s], state: 'frontier'};
    yield {t: 'var', name: 'μ', value: mu};
    yield {t: 'var', name: 'λ', value: lam};
    yield {t: 'final', i: [s]};
    const r = K < mu ? K : mu + ((K - mu) % lam);
    yield {t: 'var', name: 'r', value: r};
    yield {t: 'range', lo: 1, hi: 0};
    s = s0;
    yield {t: 'pick', i: s, name: 's'};
    for (let i = 1; i <= r; i++) {
      s = f[s];
      yield {t: 'pick', i: s, name: 's'};
    }
    yield {t: 'final', i: [s]};
    return s;
  },
  reference({f, s0, K}) {
    let s = s0;
    for (let i = 0; i < K; i++) s = f[s];
    return s;
  },
  random: rand => {
    const N = 2 + Math.floor(rand() * 8);
    return {f: Array.from({length: N}, () => Math.floor(rand() * N)), s0: Math.floor(rand() * N), K: Math.floor(rand() * 40)};
  },
});
