// note-source: 1f7dc94b
// Arithmetic parenthesization (notes/cs/dp-intervals-trees-subsets/arithmetic-parenthesization): the least and the largest value
// x(i,j,min), x(i,j,max) of every sub-expression a_i * ... a_{j-1} of the note's 2 x (-3) + 1 x (-4), filled by
// increasing length; each cell lists the candidates x(i,k,o') * x(k,j,o'') over the splits k. Then the split that gives
// the largest value is read back, down to the single numbers. A cell [i, j-1] of both tables holds x(i,j,.).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell} from '../src/lib/families/table-events.ts';

export interface Input {
  a: number[];
  ops: ('+' | '×')[]; // ops[k-1] is the operation between a_{k-1} and a_k
}

export const example: Input = {a: [2, -3, 1, -4], ops: ['×', '+', '×']};

export type Goal = 'min' | 'max';
/** One candidate of a cell: split k, which value of each side, the two values and the result. */
export interface Cand {
  k: number;
  lo: Goal;
  ro: Goal;
  l: number;
  r: number;
  v: number;
}
export type AEvent =
  | {t: 'base'; values: number[]} // the diagonal: x(i,i+1,.) = a_i
  | {t: 'cell'; i: number; j: number; at: Cell; min: number; max: number; cands: Cand[]; minC: number; maxC: number; fast: boolean}
  | {t: 'split'; i: number; j: number; goal: Goal; cand: Cand; depth: number} // one step of the read-back
  | {t: 'done'};

const apply = (op: '+' | '×', l: number, r: number) => (op === '+' ? l + r : l * r);

export default defineAlgorithm<Input, AEvent, number>({
  example,
  *run({a, ops}) {
    const n = a.length;
    const lo: number[][] = Array.from({length: n + 1}, () => Array(n + 1).fill(0));
    const hi: number[][] = Array.from({length: n + 1}, () => Array(n + 1).fill(0));
    const sel: Record<string, Cand> = {};
    for (let i = 0; i < n; i++) lo[i][i + 1] = hi[i][i + 1] = a[i];
    yield {t: 'base', values: a};
    let seen = 0;
    for (let len = 2; len <= n; len++) {
      for (let i = 0; i + len <= n; i++) {
        const j = i + len, cands: Cand[] = [];
        for (let k = i + 1; k < j; k++)
          for (const o1 of ['min', 'max'] as const)
            for (const o2 of ['min', 'max'] as const) {
              const l = (o1 === 'min' ? lo : hi)[i][k], r = (o2 === 'min' ? lo : hi)[k][j];
              // a duplicate (same split, same two values) is listed once
              if (!cands.some(c => c.k === k && c.l === l && c.r === r)) cands.push({k, lo: o1, ro: o2, l, r, v: apply(ops[k - 1], l, r)});
            }
        lo[i][j] = Math.min(...cands.map(c => c.v));
        hi[i][j] = Math.max(...cands.map(c => c.v));
        const minC = cands.findIndex(c => c.v === lo[i][j]), maxC = cands.findIndex(c => c.v === hi[i][j]);
        sel[`${i},${j},min`] = cands[minC];
        sel[`${i},${j},max`] = cands[maxC];
        yield {t: 'cell', i, j, at: [i, j - 1], min: lo[i][j], max: hi[i][j], cands, minC, maxC, fast: seen++ > 0 && len === 2};
      }
    }
    // read back the largest value: split at k, the left and right parts at the goals the candidate used
    function* back(i: number, j: number, goal: Goal, depth: number): Generator<AEvent, number, void> {
      if (j - i === 1) return a[i];
      const cand = sel[`${i},${j},${goal}`];
      yield {t: 'split', i, j, goal, cand, depth};
      const l = yield* back(i, cand.k, cand.lo, depth + 1);
      const r = yield* back(cand.k, j, cand.ro, depth + 1);
      return apply(ops[cand.k - 1], l, r);
    }
    const value = yield* back(0, n, 'max', 0);
    yield {t: 'done'};
    if (value !== hi[0][n]) throw new Error('the parenthesization read back does not give the largest value');
    return hi[0][n];
  },
  reference({a, ops}) {
    // every value of every parenthesization, by brute force
    const all = (i: number, j: number): number[] => {
      if (j - i === 1) return [a[i]];
      const out: number[] = [];
      for (let k = i + 1; k < j; k++) for (const l of all(i, k)) for (const r of all(k, j)) out.push(apply(ops[k - 1], l, r));
      return out;
    };
    return Math.max(...all(0, a.length));
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 5);
    return {a: Array.from({length: n}, () => Math.floor(rand() * 11) - 5), ops: Array.from({length: n - 1}, () => (rand() < 0.5 ? '+' : '×'))};
  },
});
