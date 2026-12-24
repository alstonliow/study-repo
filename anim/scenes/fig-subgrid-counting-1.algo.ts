// note-source: f2d84df0
// Single-colour subrectangles by a stack of heights (notes/cs/numbers-and-counting/subgrid-counting, exm-subgrid-1): the grid AABB / BAAB / AAAA.
// Columns and rows are 0-based here; the scene shows them from 1.
import {defineAlgorithm} from '../src/lib/algo.ts';

export interface Input {
  c: string[];
}

export const example: Input = {c: ['AABB', 'BAAB', 'AAAA']};

export type GEvent =
  | {t: 'row'; i: number; h: number[]} // the heights of row i, the stack empty
  | {t: 'visit'; i: number; j: number; reset: boolean} // column j; a change of colour empties the stack and moves b
  | {t: 'pop'; i: number; j: number; by: number; b: number} // column j leaves the stack because h[j] >= h[by]
  | {t: 'count'; i: number; j: number; p: number; top: boolean; s: number; expr: string; total: number} // s[j] from p (a stack top or the boundary b), pushed
  | {t: 'done'; total: number};

export default defineAlgorithm<Input, GEvent, number>({
  example,
  *run({c}) {
    const n = c.length, m = c[0].length;
    const h: number[] = Array(m).fill(0);
    let total = 0;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) h[j] = i > 0 && c[i][j] === c[i - 1][j] ? h[j] + 1 : 1;
      yield {t: 'row', i, h: [...h]};
      const S: number[] = [];
      const s: number[] = Array(m).fill(0);
      let b = -1;
      for (let j = 0; j < m; j++) {
        const reset = j > 0 && c[i][j] !== c[i][j - 1];
        if (reset) {
          S.length = 0;
          b = j - 1;
        }
        yield {t: 'visit', i, j, reset};
        while (S.length && h[S[S.length - 1]] >= h[j]) yield {t: 'pop', i, j: S.pop()!, by: j, b};
        const top = S.length > 0;
        const p = top ? S[S.length - 1] : b;
        s[j] = (top ? s[p] : 0) + h[j] * (j - p);
        S.push(j);
        total += s[j];
        yield {t: 'count', i, j, p, top, s: s[j], expr: `${top ? `s[${p + 1}] + ` : ''}${h[j]}·(${j + 1} − ${p + 1})`, total};
      }
    }
    yield {t: 'done', total};
    return total;
  },
  reference({c}) {
    const n = c.length, m = c[0].length;
    let t = 0;
    for (let a = 0; a < n; a++) for (let b = a; b < n; b++) for (let x = 0; x < m; x++) for (let y = x; y < m; y++) {
      const cells = new Set<string>();
      for (let r = a; r <= b; r++) for (let q = x; q <= y; q++) cells.add(c[r][q]);
      if (cells.size === 1) t++;
    }
    return t;
  },
  random: rand => {
    const n = 1 + Math.floor(rand() * 4), m = 1 + Math.floor(rand() * 5);
    return {c: Array.from({length: n}, () => Array.from({length: m}, () => 'ABC'[Math.floor(rand() * 2.5)]).join(''))};
  },
});
