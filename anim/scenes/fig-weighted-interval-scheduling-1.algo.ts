// note-source: b5ffadc0
// Weighted interval scheduling (notes/cs/algorithm-patterns/weighted-interval-scheduling): the eight requests of the note's
// figure (fig-interval-subproblems-2) with their weights. They are shown as they arrive, by finishing time, then sorted by
// start; next(i) is found for each, and x(i) is filled from the last request, taking or skipping each; the best selection is
// read back from x(1).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell} from '../src/lib/families/table-events.ts';

export interface Request {
  s: number;
  f: number;
  w: number;
}
export interface Input {
  requests: Request[]; // sorted by start; ties as given
}

/** [s, f) and w of the figure's requests 1..8. */
export const example: Input = {
  requests: [
    {s: 0, f: 6, w: 5}, {s: 1, f: 4, w: 2}, {s: 3, f: 5, w: 3}, {s: 3, f: 8, w: 5},
    {s: 4, f: 7, w: 3}, {s: 5, f: 9, w: 4}, {s: 6, f: 10, w: 3}, {s: 8, f: 11, w: 2},
  ],
};

export type WisEvent =
  | {t: 'show'; order: number[]} // request numbers (1-based) in the order they arrive
  | {t: 'sort'; order: number[]} // sorted by start
  | {t: 'next'; i: number; value: number; fast?: boolean} // next(i) = value, n + 1 for none
  | {t: 'base'; at: Cell}
  | {t: 'cell'; i: number; at: Cell; value: number; skip: {from: Cell; x: number}; take: {from: Cell; w: number; x: number; total: number}; takeWins: boolean; fast?: boolean}
  | {t: 'start'; i: number; take: string}
  | {t: 'walk'; from: number; to: number; took: boolean; take?: string}
  | {t: 'done'};

/** Table cells: row 0 is next(i), row 1 is x(i); column i - 1 is request i, column n is x(n + 1). */
export const NEXT = 0, X = 1;

export default defineAlgorithm<Input, WisEvent, number>({
  example,
  *run({requests: R}) {
    const n = R.length;
    const byFinish = R.map((_, k) => k + 1).sort((a, b) => R[a - 1].f - R[b - 1].f || a - b);
    yield {t: 'show', order: byFinish};
    yield {t: 'sort', order: R.map((_, k) => k + 1)};
    const next: number[] = [];
    for (let i = 1; i <= n; i++) {
      let j = i + 1;
      while (j <= n && R[j - 1].s < R[i - 1].f) j++;
      next[i] = j;
      yield {t: 'next', i, value: j, fast: i > 1 && i < n};
    }
    const x: number[] = Array(n + 2).fill(0);
    yield {t: 'base', at: [X, n]};
    for (let i = n; i >= 1; i--) {
      const skip = x[i + 1], take = R[i - 1].w + x[next[i]];
      x[i] = Math.max(skip, take);
      yield {
        t: 'cell', i, at: [X, i - 1], value: x[i], takeWins: take > skip,
        skip: {from: [X, i], x: skip}, take: {from: [X, next[i] - 1], w: R[i - 1].w, x: x[next[i]], total: take}, fast: i < n - 1 && i > 1,
      };
    }
    let i = 1;
    yield {t: 'start', i, take: ''};
    while (i <= n) {
      const took = R[i - 1].w + x[next[i]] > x[i + 1];
      const to = took ? next[i] : i + 1;
      yield {t: 'walk', from: i, to, took, take: took ? String(i) : undefined};
      i = to;
    }
    yield {t: 'done'};
    return x[1];
  },
  reference({requests: R}) {
    let best = 0;
    const go = (i: number, end: number, sum: number): void => {
      if (i === R.length) return void (best = Math.max(best, sum));
      go(i + 1, end, sum);
      if (R[i].s >= end) go(i + 1, R[i].f, sum + R[i].w);
    };
    go(0, -Infinity, 0);
    return best;
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 8);
    const rs = Array.from({length: n}, () => {
      const s = Math.floor(rand() * 10);
      return {s, f: s + 1 + Math.floor(rand() * 5), w: 1 + Math.floor(rand() * 9)};
    }).sort((a, b) => a.s - b.s);
    return {requests: rs};
  },
});
