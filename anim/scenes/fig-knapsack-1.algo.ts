// note-source: 531994cf
// 0-1 knapsack (notes/cs/algorithm-design/knapsack): the table x(i,c) of the note's figure, four items (size, value)
// = (1,1), (3,4), (4,5), (5,7) and capacity 7, filled from the base row up; then the walk from (0,S) that reads which
// items are taken (skip: straight down; take: down and left by the item's size).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  items: [number, number][]; // (size, value)
  S: number;
}

export const example: Input = {items: [[1, 1], [3, 4], [4, 5], [5, 7]], S: 7};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({items, S}) {
    const n = items.length;
    const x: number[][] = Array.from({length: n + 1}, () => Array(S + 1).fill(0));
    yield {t: 'base', cells: Array.from({length: S + 1}, (_, c): Cell => [n, c]), value: 0};
    // the first cell of each kind runs at full length, the rest is routine
    const seen = {big: false, skip: false, take: false};
    for (let i = n - 1; i >= 0; i--) {
      const [s, v] = items[i];
      for (let c = 0; c <= S; c++) {
        const skip = x[i + 1][c];
        if (s > c) {
          x[i][c] = skip;
          const fast = seen.big && !(i === 0 && c === S);
          seen.big = true;
          yield {t: 'cell', at: [i, c], value: x[i][c], from: [[i + 1, c]], expr: `size ${s} > ${c}: no room, x = ${skip}`, fast, labels: {row: i, col: c, hit: false}};
          continue;
        }
        const take = v + x[i + 1][c - s];
        x[i][c] = Math.max(skip, take);
        const kind = take > skip ? 'take' : 'skip';
        const fast = seen[kind] && !(i === 0 && c === S);
        seen[kind] = true;
        // `plus` is the item's value: it joins the second chip (the cell with the item taken) on its way
        yield {t: 'cell', at: [i, c], value: x[i][c], from: [[i + 1, c], [i + 1, c - s]], expr: `max(${skip}, ${v}+${x[i + 1][c - s]} = ${take}) = ${x[i][c]}`,
               plus: v, fast, labels: {row: i, col: c, hit: take > skip}};
      }
    }
    let i = 0, c = S, taken = 0, value = 0;
    while (i < n) {
      if (x[i][c] === x[i + 1][c]) {
        yield {t: 'walk', from: [i, c], to: [i + 1, c]};
      } else {
        const [s, v] = items[i];
        yield {t: 'walk', from: [i, c], to: [i + 1, c - s], take: `${taken ? '+' : ''}(${s},${v})`};
        c -= s, value += v, taken++;
      }
      i++;
    }
    yield {t: 'done'};
    if (value !== x[0][S]) throw new Error('the walk did not read off a set of value x(0,S)');
    return x[0][S];
  },
  reference({items, S}) {
    const best = Array(S + 1).fill(0);
    for (const [s, v] of items) for (let c = S; c >= s; c--) best[c] = Math.max(best[c], best[c - s] + v);
    return best[S];
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 5);
    return {items: Array.from({length: n}, (): [number, number] => [1 + Math.floor(rand() * 6), 1 + Math.floor(rand() * 9)]), S: Math.floor(rand() * 11)};
  },
});
