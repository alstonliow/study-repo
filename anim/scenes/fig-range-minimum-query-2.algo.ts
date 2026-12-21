// note-source: 97db8790
// Sparse table of exm-range-minimum-query-1 (notes/cs/range-queries/range-minimum-query): A = 8 7 2 8 6 9 4 5, the table of minima (values shown
// instead of positions), then rmq(0, 4) from two overlapping entries of one row.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  A: number[];
  query: [number, number];
}
export interface Result {
  table: number[][]; // table[k][i]: the minimum of A[i .. i + 2^k - 1]
  answer: number;
}

export const example: Input = {A: [8, 7, 2, 8, 6, 9, 4, 5], query: [0, 4]};

export const log2 = (x: number) => 31 - Math.clz32(x);

export default defineAlgorithm<Input, TableEvent, Result>({
  example,
  *run({A, query: [i, j]}) {
    const n = A.length, K = log2(n);
    const M: number[][] = [[...A]];
    yield {t: 'base', cells: [], value: 0};
    for (let k = 1; k <= K; k++) {
      M[k] = [];
      for (let x = 0; x + 2 ** k <= n; x++) {
        M[k][x] = Math.min(M[k - 1][x], M[k - 1][x + 2 ** (k - 1)]);
        yield {t: 'cell', at: [k, x], value: M[k][x], from: [[k - 1, x], [k - 1, x + 2 ** (k - 1)]], fast: x > 0};
      }
    }
    const len = j - i + 1, k = log2(len);
    yield {t: 'var', name: 'k', value: k};
    const a = M[k][i], b = M[k][j - 2 ** k + 1];
    yield {t: 'trace', path: [[k, i], [k, j - 2 ** k + 1]]};
    yield {t: 'var', name: 'ans', value: Math.min(a, b)};
    yield {t: 'done'};
    return {table: M, answer: Math.min(a, b)};
  },
  reference({A, query: [i, j]}) {
    const M = A.map((_, x) => A.slice(x).map((__, d) => Math.min(...A.slice(x, x + d + 1))));
    const table: number[][] = [];
    for (let k = 0; 2 ** k <= A.length; k++) table.push(Array.from({length: A.length - 2 ** k + 1}, (_, x) => M[x][2 ** k - 1]));
    return {table, answer: Math.min(...A.slice(i, j + 1))};
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 11);
    const A = Array.from({length: n}, () => 1 + Math.floor(rand() * 20));
    const i = Math.floor(rand() * n);
    return {A, query: [i, i + Math.floor(rand() * (n - i))]};
  },
});
