// note-source: bef31d94
// Earliest-finish-time-first (notes/cs/algorithm-patterns/greedy-algorithms, algorithm 'Earliest-finish-time-first'): the eight
// requests of fig-greedy-algorithms-1, numbered 1..8 as drawn. They are shown as given and sorted by finishing time; each request
// is taken if it starts at or after t, the finishing time of the last request taken, and skipped otherwise.
import {defineAlgorithm} from '../src/lib/algo.ts';

export interface Request {
  s: number;
  f: number;
}
export interface Input {
  requests: Request[]; // request k is requests[k - 1]
}

/** [s, f) of the figure's requests 1..8. */
export const example: Input = {
  requests: [{s: 0, f: 6}, {s: 1, f: 4}, {s: 3, f: 5}, {s: 3, f: 8}, {s: 4, f: 7}, {s: 5, f: 9}, {s: 6, f: 10}, {s: 8, f: 11}],
};

export type EftEvent =
  | {t: 'show'; order: number[]} // request numbers in the order given
  | {t: 'sort'; order: number[]} // sorted by finishing time
  | {t: 'init'} // R <- {}, t <- -inf
  | {t: 'consider'; i: number; test: boolean; t0: number} // s(i) >= t ? (t0 = the t it is compared with, -Infinity at first)
  | {t: 'take'; i: number; t1: number} // R <- R + {i}; t <- f(i)
  | {t: 'skip'; i: number; by: number} // s(i) < t: it overlaps request `by`, the last one taken
  | {t: 'done'; taken: number[]};

export default defineAlgorithm<Input, EftEvent, number[]>({
  example,
  *run({requests: Q}) {
    yield {t: 'show', order: Q.map((_, k) => k + 1)};
    const order = Q.map((_, k) => k + 1).sort((a, b) => Q[a - 1].f - Q[b - 1].f || a - b);
    yield {t: 'sort', order};
    yield {t: 'init'};
    const R: number[] = [];
    let tt = -Infinity;
    for (const i of order) {
      const ok = Q[i - 1].s >= tt;
      yield {t: 'consider', i, test: ok, t0: tt};
      if (ok) {
        R.push(i);
        tt = Q[i - 1].f;
        yield {t: 'take', i, t1: tt};
      } else yield {t: 'skip', i, by: R[R.length - 1]};
    }
    yield {t: 'done', taken: R};
    return R;
  },
  reference({requests}) {
    // a largest compatible set, by brute force over the requests by start: only its size is determined
    const Q = [...requests].sort((a, b) => a.s - b.s || a.f - b.f);
    let best = 0;
    const go = (i: number, end: number, size: number): void => {
      if (i === Q.length) return void (best = Math.max(best, size));
      go(i + 1, end, size);
      if (Q[i].s >= end) go(i + 1, Q[i].f, size + 1);
    };
    go(0, -Infinity, 0);
    return Array.from({length: best}, (_, k) => k);
  },
  agree: (got, want) => got.length === want.length,
  random(rand) {
    const n = 1 + Math.floor(rand() * 8);
    return {
      requests: Array.from({length: n}, () => {
        const s = Math.floor(rand() * 10);
        return {s, f: s + 1 + Math.floor(rand() * 5)};
      }),
    };
  },
});
