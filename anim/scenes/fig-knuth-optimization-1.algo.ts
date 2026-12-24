// note-source: b97812b4
// Knuth's optimization (notes/cs/dp-intervals-trees-subsets/knuth-optimization, exm-knuth-2): merging the piles 1, 1, 2, 3, 1, the tables f(i,j) and
// K(i,j) filled by increasing length, each interval trying only the splits k between K(i,j-1) and K(i+1,j).
import {defineAlgorithm} from '../src/lib/algo.ts';

export interface Input {
  a: number[];
}

export const example: Input = {a: [1, 1, 2, 3, 1]};

export type KEvent =
  | {t: 'base'; n: number} // f(i,i) = 0 and K(i,i) = i on the diagonals
  | {t: 'cell'; i: number; j: number; lo: number; hi: number; khi: number; fa: number; fb: number; tries: {k: number; sum: number}[]; best: number; sum: number; w: number; value: number; fast: boolean}
  | {t: 'done'; tried: number; full: number};

export default defineAlgorithm<Input, KEvent, number>({
  example,
  *run({a}) {
    const n = a.length;
    const S = [0];
    for (const v of a) S.push(S[S.length - 1] + v);
    const w = (i: number, j: number) => S[j] - S[i - 1];
    const f: number[][] = Array.from({length: n + 2}, () => Array(n + 2).fill(0));
    const K: number[][] = Array.from({length: n + 2}, () => Array(n + 2).fill(0));
    for (let i = 1; i <= n; i++) K[i][i] = i;
    yield {t: 'base', n};
    let tried = 0, full = 0;
    let seenNarrow = false;
    for (let d = 1; d < n; d++) {
      for (let i = 1; i + d <= n; i++) {
        const j = i + d;
        const lo = K[i][j - 1], hi = Math.min(K[i + 1][j], j - 1);
        const tries: {k: number; sum: number}[] = [];
        let best = lo, sum = Infinity;
        for (let k = lo; k <= hi; k++) {
          const s = f[i][k] + f[k + 1][j];
          tries.push({k, sum: s});
          if (s < sum) (sum = s), (best = k);
        }
        f[i][j] = sum + w(i, j);
        K[i][j] = best;
        tried += tries.length;
        full += j - i;
        const narrow = tries.length < j - i;
        const fast = (d > 1 && !narrow) || (narrow && seenNarrow && !(i === 1 && j === n));
        if (narrow) seenNarrow = true;
        yield {t: 'cell', i, j, lo, hi, khi: K[i + 1][j], fa: f[i][best], fb: f[best + 1][j], tries, best, sum, w: w(i, j), value: f[i][j], fast};
      }
    }
    yield {t: 'done', tried, full};
    return f[1][n];
  },
  reference({a}) {
    // the full scan of every split, O(n^3)
    const n = a.length;
    const S = [0];
    for (const v of a) S.push(S[S.length - 1] + v);
    const g: number[][] = Array.from({length: n + 2}, () => Array(n + 2).fill(0));
    for (let d = 1; d < n; d++)
      for (let i = 1; i + d <= n; i++) {
        const j = i + d;
        let m = Infinity;
        for (let k = i; k < j; k++) m = Math.min(m, g[i][k] + g[k + 1][j]);
        g[i][j] = m + S[j] - S[i - 1];
      }
    return g[1][n];
  },
  random: rand => ({a: Array.from({length: 1 + Math.floor(rand() * 8)}, () => 1 + Math.floor(rand() * 9))}),
});
