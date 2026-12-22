// note-source: 50728da7
// Ordered counts (notes/cs/algorithm-design/coin-ways): o(s) for the coins 1, 3, 4 and the target 6 of exm-coin-change-1,
// the sums outside and the coins inside, each cell the sum of the cells s - c over the coins that fit.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  coins: number[];
  x: number;
}

export const example: Input = {coins: [1, 3, 4], x: 6};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({coins, x}) {
    const o: number[] = [1];
    yield {t: 'base', cells: [[0, 0]], value: 1};
    const seen = new Set<number>();
    for (let s = 1; s <= x; s++) {
      const fit = coins.filter(c => c <= s);
      o[s] = fit.reduce((a, c) => a + o[s - c], 0);
      const fast = seen.has(fit.length) && s !== x;
      seen.add(fit.length);
      yield {t: 'cell', at: [0, s], value: o[s], from: fit.map((c): [number, number] => [0, s - c]), expr: fit.map(c => o[s - c]).join(' + ') + ` = ${o[s]}`, fast};
    }
    yield {t: 'done'};
    return o[x];
  },
  reference({coins, x}) {
    // sequences by their first coin, the other end from the table
    const memo = new Map<number, number>();
    const f = (r: number): number => (r === 0 ? 1 : r < 0 ? 0 : (memo.get(r) ?? (memo.set(r, coins.reduce((a, c) => a + f(r - c), 0)), memo.get(r)!)));
    return f(x);
  },
  random(rand) {
    const coins = [...new Set(Array.from({length: 1 + Math.floor(rand() * 3)}, () => 1 + Math.floor(rand() * 5)))];
    return {coins, x: Math.floor(rand() * 13)};
  },
});
