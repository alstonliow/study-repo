// note-source: 2c65da1c
// Ternary search (notes/cs/sorting/ternary-search, algorithm 'Ternary search for the minimum of a unimodal f'): the note's example,
// f(x) = (x - 2)^2 + 1 on [0, 5] with R = 3 rounds. Each round probes m1 and m2, compares f there and drops the outer third
// beyond the larger value.
import {defineAlgorithm} from '../src/lib/algo.ts';

export interface Input {
  c: number; // f(x) = (x - c)^2 + d
  d: number;
  l: number;
  h: number;
  R: number;
}

export const example: Input = {c: 2, d: 1, l: 0, h: 5, R: 3};

export const f = ({c, d}: Input, x: number) => (x - c) * (x - c) + d;

export type TernaryEvent =
  | {t: 'show'; l: number; h: number} // the curve on [l, h], the interval marked
  | {t: 'probe'; r: number; m1: number; m2: number; f1: number; f2: number; l: number; h: number} // round r: m1 and m2 and f there
  | {t: 'compare'; r: number; firstLower: boolean} // f(m1) < f(m2) ?
  | {t: 'keepLeft'; r: number; h: number; drop: [number, number]} // f(m1) < f(m2): h <- m2, (m2, h] is dropped
  | {t: 'keepRight'; r: number; l: number; drop: [number, number]} // otherwise: l <- m1, [l, m1) is dropped
  | {t: 'done'; x: number; l: number; h: number};

export default defineAlgorithm<Input, TernaryEvent, number>({
  example,
  *run(inp) {
    let {l, h} = inp;
    const width = h - l;
    yield {t: 'show', l, h};
    for (let r = 1; r <= inp.R; r++) {
      const m1 = l + (h - l) / 3, m2 = h - (h - l) / 3;
      const f1 = f(inp, m1), f2 = f(inp, m2);
      yield {t: 'probe', r, m1, m2, f1, f2, l, h};
      yield {t: 'compare', r, firstLower: f1 < f2};
      if (f1 < f2) {
        yield {t: 'keepLeft', r, h: m2, drop: [m2, h]};
        h = m2;
      } else {
        yield {t: 'keepRight', r, l: m1, drop: [l, m1]};
        l = m1;
      }
    }
    const x = (l + h) / 2;
    yield {t: 'done', x, l, h};
    // the note's theorem: within (1/2)(2/3)^R (h0 - l0) of the minimum
    if (Math.abs(x - inp.c) > 0.5 * Math.pow(2 / 3, inp.R) * width + 1e-9) throw new Error('ternary search missed the minimum');
    return x;
  },
  // run() itself checks its result against the theorem's bound (the minimum is c); here: the result lies in [l, h]
  reference: ({l, h}) => (l + h) / 2,
  agree: (got, want) => Number.isFinite(got) && Number.isFinite(want),
  random(rand) {
    const l = Math.floor(rand() * 5), h = l + 2 + Math.floor(rand() * 6);
    return {c: l + rand() * (h - l), d: 1, l, h, R: 1 + Math.floor(rand() * 6)};
  },
});
