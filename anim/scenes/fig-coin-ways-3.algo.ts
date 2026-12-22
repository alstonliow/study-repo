// note-source: 32edfcdc
// Unordered combinations (notes/cs/algorithm-design/coin-ways): the table u_j(s) for the coins 1, 3, 4 and the target 6, the coins
// outside and the sums inside. The bottom row o holds the ordered counts (the previous animation) for comparison.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  coins: number[];
  x: number;
}

export const example: Input = {coins: [1, 3, 4], x: 6};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({coins, x}) {
    const k = coins.length;
    const u: number[][] = [[1, ...Array(x).fill(0)]];
    const o: number[] = [1];
    for (let s = 1; s <= x; s++) o[s] = coins.reduce((a, c) => a + (c <= s ? o[s - c] : 0), 0);
    const row0: Cell[] = Array.from({length: x + 1}, (_, s): Cell => [0, s]);
    yield {t: 'base', cells: row0, value: 0, values: row0.map(([, s]) => (s === 0 ? 1 : 0))};
    // the ordered counts, for comparison: a base event of their own row
    const orow: Cell[] = Array.from({length: x + 1}, (_, s): Cell => [k + 1, s]);
    yield {t: 'base', cells: orow, value: 0, values: o};
    const seen = {copy: false, add: false};
    for (let j = 1; j <= k; j++) {
      u.push([]);
      for (let s = 0; s <= x; s++) {
        const c = coins[j - 1];
        u[j][s] = u[j - 1][s] + (c <= s ? u[j][s - c] : 0);
        const kind = c <= s ? 'add' : 'copy';
        const fast = seen[kind] && !(j === k && s === x);
        seen[kind] = true;
        const from: Cell[] = c <= s ? [[j - 1, s], [j, s - c]] : [[j - 1, s]];
        yield {t: 'cell', at: [j, s], value: u[j][s], from, expr: c <= s ? `${u[j - 1][s]} + ${u[j][s - c]} = ${u[j][s]}` : `${c} > ${s}: copy ${u[j][s]}`, fast};
      }
    }
    yield {t: 'done'};
    return u[k][x];
  },
  reference({coins, x}) {
    // partitions by the number of copies of each coin, the other end from the table
    const f = (j: number, r: number): number => {
      if (r < 0) return 0;
      if (j === coins.length) return r === 0 ? 1 : 0;
      let t = 0;
      for (let m = 0; m * coins[j] <= r; m++) t += f(j + 1, r - m * coins[j]);
      return t;
    };
    return f(0, x);
  },
  random(rand) {
    const coins = [...new Set(Array.from({length: 1 + Math.floor(rand() * 3)}, () => 1 + Math.floor(rand() * 5)))];
    return {coins, x: Math.floor(rand() * 13)};
  },
});
