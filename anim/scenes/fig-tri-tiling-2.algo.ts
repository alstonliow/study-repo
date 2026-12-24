// note-source: 4f7f02f8
// Domino tilings of a 3 x n board (notes/cs/dp-intervals-trees-subsets/tri-tiling, exm-tri-tiling): the tables f(k) and g(k) for k = 0..8,
// f(k) = f(k-2) + 2 g(k-1), g(k) = f(k-1) + g(k-2), the widths in increasing order.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  n: number;
}

export const example: Input = {n: 8};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({n}) {
    const f = [1, 0], g = [0, 1];
    const base: Cell[] = [[0, 0], [0, 1], [1, 0], [1, 1]];
    yield {t: 'base', cells: base, value: 0, values: [1, 0, 0, 1]};
    for (let k = 2; k <= n; k++) {
      f[k] = f[k - 2] + 2 * g[k - 1];
      yield {t: 'cell', at: [0, k], value: f[k], from: [[0, k - 2], [1, k - 1]], expr: `${f[k - 2]} + 2·${g[k - 1]} = ${f[k]}`, fast: k > 2 && k < n};
      g[k] = f[k - 1] + g[k - 2];
      yield {t: 'cell', at: [1, k], value: g[k], from: [[0, k - 1], [1, k - 2]], expr: `${f[k - 1]} + ${g[k - 2]} = ${g[k]}`, fast: k > 2 && k < n};
    }
    yield {t: 'done'};
    return f[n];
  },
  reference({n}) {
    // brute-force count of the domino tilings of the 3 x n board
    const go = (free: Set<number>): number => {
      if (!free.size) return 1;
      const a = Math.min(...free), r = Math.floor(a / n), c = a % n;
      let t = 0;
      for (const b of [a + n, a + 1]) {
        if (b === a + 1 && c === n - 1) continue;
        if (free.has(b)) {
          const rest = new Set(free);
          rest.delete(a), rest.delete(b);
          t += go(rest);
        }
      }
      void r;
      return t;
    };
    return go(new Set(Array.from({length: 3 * n}, (_, i) => i)));
  },
  random: rand => ({n: Math.floor(rand() * 7)}),
});
