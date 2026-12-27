// note-source: df30f468
// Strassen's seven products for the 2×2 matrices of the note's figure (notes/cs/algorithm-topics/strassen, fig-divide-and-conquer-3):
// A = [[1,2],[3,4]], B = [[5,6],[7,8]]. Each M_i is formed from sums of blocks (here single numbers), then the four entries of
// C = AB are assembled from the products.
import {defineAlgorithm} from '../src/lib/algo.ts';

export type Mat2 = number[][];
export interface Input {
  a: Mat2;
  b: Mat2;
}
/** A block of A or B, with the sign it carries in a factor: [matrix, row, column] 0-based. */
export interface Term {
  m: 'A' | 'B';
  cell: [number, number];
  sign: 1 | -1;
}
export type SEvent =
  | {t: 'init'; a: Mat2; b: Mat2}
  | {t: 'product'; i: number; left: Term[]; right: Term[]; l: number; r: number; value: number; fast: boolean} // M_i = left × right
  | {t: 'entry'; at: [number, number]; terms: {i: number; sign: 1 | -1}[]; value: number; fast: boolean} // C at = ± M_i ± …
  | {t: 'done'; c: Mat2};

export const example: Input = {a: [[1, 2], [3, 4]], b: [[5, 6], [7, 8]]};

const A = (r: number, c: number, sign: 1 | -1 = 1): Term => ({m: 'A', cell: [r - 1, c - 1], sign});
const B = (r: number, c: number, sign: 1 | -1 = 1): Term => ({m: 'B', cell: [r - 1, c - 1], sign});
/** The seven products of the proof: [left factor, right factor]. */
export const PRODUCTS: [Term[], Term[]][] = [
  [[A(1, 1), A(2, 2)], [B(1, 1), B(2, 2)]],
  [[A(2, 1), A(2, 2)], [B(1, 1)]],
  [[A(1, 1)], [B(1, 2), B(2, 2, -1)]],
  [[A(2, 2)], [B(2, 1), B(1, 1, -1)]],
  [[A(1, 1), A(1, 2)], [B(2, 2)]],
  [[A(2, 1), A(1, 1, -1)], [B(1, 1), B(1, 2)]],
  [[A(1, 2), A(2, 2, -1)], [B(2, 1), B(2, 2)]],
];
/** C11 = M1 + M4 − M5 + M7, C12 = M3 + M5, C21 = M2 + M4, C22 = M1 − M2 + M3 + M6. */
export const ENTRIES: {at: [number, number]; terms: {i: number; sign: 1 | -1}[]}[] = [
  {at: [0, 0], terms: [{i: 1, sign: 1}, {i: 4, sign: 1}, {i: 5, sign: -1}, {i: 7, sign: 1}]},
  {at: [0, 1], terms: [{i: 3, sign: 1}, {i: 5, sign: 1}]},
  {at: [1, 0], terms: [{i: 2, sign: 1}, {i: 4, sign: 1}]},
  {at: [1, 1], terms: [{i: 1, sign: 1}, {i: 2, sign: -1}, {i: 3, sign: 1}, {i: 6, sign: 1}]},
];

export default defineAlgorithm<Input, SEvent, Mat2>({
  example,
  *run({a, b}) {
    yield {t: 'init', a, b};
    const val = (t: Term) => t.sign * (t.m === 'A' ? a : b)[t.cell[0]][t.cell[1]];
    const M: number[] = [];
    for (const [k, [left, right]] of PRODUCTS.entries()) {
      const l = left.reduce((s, t) => s + val(t), 0), r = right.reduce((s, t) => s + val(t), 0);
      M[k + 1] = l * r;
      yield {t: 'product', i: k + 1, left, right, l, r, value: l * r, fast: k > 0 && k < 6};
    }
    const c: Mat2 = [[0, 0], [0, 0]];
    for (const [k, {at, terms}] of ENTRIES.entries()) {
      c[at[0]][at[1]] = terms.reduce((s, t) => s + t.sign * M[t.i], 0);
      yield {t: 'entry', at, terms, value: c[at[0]][at[1]], fast: k > 0 && k < 3};
    }
    yield {t: 'done', c: c.map(r => [...r])};
    return c;
  },
  reference({a, b}) {
    return a.map((row, i) => b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0)));
  },
  random(rand) {
    const m = () => [[0, 1].map(() => Math.floor(rand() * 19) - 9), [0, 1].map(() => Math.floor(rand() * 19) - 9)];
    return {a: m(), b: m()};
  },
});
