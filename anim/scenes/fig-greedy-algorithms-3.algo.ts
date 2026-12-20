// note-source: 79caa218
// Shortest processing time first (notes/cs/algorithm-patterns/greedy-algorithms, algorithm 'Shortest processing time first'):
// ANIMATION-ONLY input (the note has no example for it), animation-only, approved <date>. Five jobs with processing times
// 6, 2, 8, 3, 5 run on one machine: sorted by processing time, T and the sum of completion times grow job by job.
import {defineAlgorithm} from '../src/lib/algo.ts';

export interface Input {
  times: number[]; // job k is times[k - 1]
}

/** Animation-only, approved <date>: the sum of completion times is 73 in this order and 57 sorted. */
export const example: Input = {times: [6, 2, 8, 3, 5]};

export type SptEvent =
  | {t: 'show'; order: number[]} // job numbers in the order given
  | {t: 'sort'; order: number[]} // sorted by processing time
  | {t: 'init'} // T <- 0, Sigma <- 0
  | {t: 'run'; job: number; T: number; sigma: number; before: number} // T <- T + t, Sigma <- Sigma + T (`before`: T on entry)
  | {t: 'done'; order: number[]; sigma: number};

/** Sum of completion times of jobs in the given order. */
export const total = (ts: number[], order: number[]) => {
  let T = 0, s = 0;
  for (const j of order) s += T += ts[j - 1];
  return s;
};

export default defineAlgorithm<Input, SptEvent, number>({
  example,
  *run({times: ts}) {
    const given = ts.map((_, k) => k + 1);
    yield {t: 'show', order: given};
    const order = [...given].sort((a, b) => ts[a - 1] - ts[b - 1] || a - b);
    yield {t: 'sort', order};
    yield {t: 'init'};
    let T = 0, sigma = 0;
    for (const j of order) {
      const before = T;
      T += ts[j - 1];
      sigma += T;
      yield {t: 'run', job: j, T, sigma, before};
    }
    yield {t: 'done', order, sigma};
    return sigma;
  },
  reference({times: ts}) {
    // the least sum over all orders
    const n = ts.length;
    let best = Infinity;
    const go = (used: number, order: number[]): void => {
      if (order.length === n) return void (best = Math.min(best, total(ts, order)));
      for (let j = 1; j <= n; j++) if (!(used & (1 << j))) go(used | (1 << j), [...order, j]);
    };
    go(0, []);
    return best;
  },
  random(rand) {
    return {times: Array.from({length: 1 + Math.floor(rand() * 6)}, () => 1 + Math.floor(rand() * 9))};
  },
});
