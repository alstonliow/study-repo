// note-source: b95612fd
// Freivalds' check on the matrices of the note's figure (notes/cs/algorithm-topics/freivalds, fig-randomized-algorithms-2): A and B of
// fig-divide-and-conquer-3 and a wrong C with C22 = 51 where AB has 50. Every vector r in {0,1}^2 is tried in turn: the products
// Br, A(Br) and Cr are formed as matrix–vector products and compared.
import {defineAlgorithm} from '../src/lib/algo.ts';

export type Mat2 = number[][];
export interface Input {
  a: Mat2;
  b: Mat2;
  c: Mat2;
}
export type FEvent =
  | {t: 'init'; a: Mat2; b: Mat2; c: Mat2}
  | {t: 'trial'; j: number; r: number[]} // the vector r of trial j
  | {t: 'matvec'; j: number; name: 'Br' | 'ABr' | 'Cr'; m: 'A' | 'B' | 'C'; x: number[]; out: number[]; terms: number[][]; fast: boolean} // m · x, row i = sum of terms[i]
  | {t: 'compare'; j: number; r: number[]; left: number[]; right: number[]; equal: boolean}
  | {t: 'done'; exposing: number; of: number};

export const example: Input = {a: [[1, 2], [3, 4]], b: [[5, 6], [7, 8]], c: [[19, 22], [43, 51]]};
export const VECTORS = [[0, 0], [0, 1], [1, 0], [1, 1]];

const mul = (m: Mat2, x: number[]) => m.map(row => row.map((v, j) => v * x[j]));
const sum = (xs: number[]) => xs.reduce((s, v) => s + v, 0);

export default defineAlgorithm<Input, FEvent, boolean[]>({
  example,
  *run({a, b, c}) {
    yield {t: 'init', a, b, c};
    const exposes: boolean[] = [];
    for (const [j0, r] of VECTORS.entries()) {
      const j = j0 + 1, fast = j === 1 || j === 3;
      yield {t: 'trial', j, r};
      const tb = mul(b, r), br = tb.map(sum);
      yield {t: 'matvec', j, name: 'Br', m: 'B', x: r, out: br, terms: tb, fast};
      const ta = mul(a, br), abr = ta.map(sum);
      yield {t: 'matvec', j, name: 'ABr', m: 'A', x: br, out: abr, terms: ta, fast};
      const tc = mul(c, r), cr = tc.map(sum);
      yield {t: 'matvec', j, name: 'Cr', m: 'C', x: r, out: cr, terms: tc, fast};
      const equal = abr.every((v, i) => v === cr[i]);
      yield {t: 'compare', j, r, left: abr, right: cr, equal};
      exposes.push(!equal);
    }
    yield {t: 'done', exposing: exposes.filter(Boolean).length, of: VECTORS.length};
    return exposes;
  },
  reference({a, b, c}) {
    // the product AB itself, then (AB)r against Cr
    const ab = a.map((row, i) => b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0)));
    return VECTORS.map(r => ab.some((row, i) => sum(row.map((v, j) => v * r[j])) !== sum(c[i].map((v, j) => v * r[j]))));
  },
  random(rand) {
    const m = () => [0, 1].map(() => [0, 1].map(() => Math.floor(rand() * 10)));
    const a = m(), b = m();
    const c = a.map((row, i) => b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0)));
    if (rand() < 0.8) c[Math.floor(rand() * 2)][Math.floor(rand() * 2)] += 1 + Math.floor(rand() * 3);
    return {a, b, c};
  },
});
