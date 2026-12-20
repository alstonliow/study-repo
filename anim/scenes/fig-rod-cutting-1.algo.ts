// note-source: 1ebc0b5b
// Rod cutting (notes/cs/algorithm-design/rod-cutting): L = 10 and the price table of exm-rod-cutting-price-table.
// For every length l the candidates p = 1..l (a first piece of length p: v(p) + x(l-p)) are tried in turn and the first
// best one is kept, with its p. At the end the cuts of a rod of length `show` (7, as in the example) are read back.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  prices: number[]; // v(1..L)
  show: number; // the length whose cuts are read back
}
export interface Cand {p: number; v: number; rest: number; sum: number}
export type RodEvent =
  | TableEvent
  | {t: 'prices'; values: number[]}
  | {t: 'rod'; l: number; cands: Cand[]; best: number; value: number; fast: boolean; ties: number}; // best: index of the first maximum

export const example: Input = {prices: [1, 5, 8, 9, 10, 17, 17, 20, 24, 30], show: 7};

export default defineAlgorithm<Input, RodEvent, number>({
  example,
  *run({prices, show}) {
    const L = prices.length;
    const x = [0], first = [0];
    yield {t: 'prices', values: prices};
    yield {t: 'base', cells: [[1, 0]], value: 0};
    for (let l = 1; l <= L; l++) {
      const cands: Cand[] = Array.from({length: l}, (_, k) => ({p: k + 1, v: prices[k], rest: x[l - k - 1], sum: prices[k] + x[l - k - 1]}));
      const value = Math.max(...cands.map(c => c.sum));
      const best = cands.findIndex(c => c.sum === value);
      x[l] = value;
      first[l] = cands[best].p;
      yield {t: 'rod', l, cands, best, value, fast: l > 2 && l !== 4 && l !== 7, ties: cands.filter(c => c.sum === value).length};
    }
    let l = show, total = 0, pieces = 0;
    while (l > 0) {
      const p = first[l];
      yield {t: 'walk', from: [1, l], to: [1, l - p], take: `${pieces ? '+' : ''}${p}`};
      total += prices[p - 1], pieces++, l -= p;
    }
    yield {t: 'done'};
    if (total !== x[show]) throw new Error('the cuts do not earn x(show)');
    return x[L];
  },
  reference({prices}) {
    const best = [0];
    for (let l = 1; l <= prices.length; l++) best[l] = Math.max(...prices.slice(0, l).map((v, k) => v + best[l - k - 1]));
    return best[prices.length];
  },
  random(rand) {
    const L = 1 + Math.floor(rand() * 9);
    return {prices: Array.from({length: L}, () => 1 + Math.floor(rand() * 30)), show: 1 + Math.floor(rand() * L)};
  },
});
