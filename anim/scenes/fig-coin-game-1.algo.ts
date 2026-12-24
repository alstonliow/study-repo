// note-source: 0259d561
// Alternating coin game (notes/cs/dp-intervals-trees-subsets/coin-game), first solution: x(i,j) of the note's coins 5,10,100,25,
// filled by increasing length, then the optimal play read back from (0,n-1): the mover takes the end coin whose
// remainder is worse for the opponent. Sums come from prefix sums P.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  v: number[];
}

export const example: Input = {v: [5, 10, 100, 25]};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({v}) {
    const n = v.length;
    const P = [0];
    for (const c of v) P.push(P[P.length - 1] + c);
    const x: number[][] = Array.from({length: n}, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) x[i][i] = v[i];
    for (let i = 0; i < n; i++) yield {t: 'base', cells: [[i, i] as Cell], value: v[i]};
    const seen = {tie: false, pick: false};
    for (let len = 1; len < n; len++) {
      for (let i = 0; i + len < n; i++) {
        const j = i + len, S = P[j + 1] - P[i];
        const a = S - x[i + 1][j], b = S - x[i][j - 1];
        x[i][j] = Math.max(a, b);
        const kind = a === b ? 'tie' : 'pick';
        const fast = seen[kind] && !(i === 0 && j === n - 1);
        seen[kind] = true;
        yield {t: 'cell', at: [i, j], value: x[i][j], from: [[i + 1, j], [i, j - 1]], expr: `max(${S} − ${x[i + 1][j]}, ${S} − ${x[i][j - 1]}) = ${x[i][j]}`, fast, labels: {row: i, col: j}};
      }
    }
    // optimal play: the mover (alternating) takes coin i if S - x(i+1,j) is the larger, else coin j
    let i = 0, j = n - 1, mine = 0, mover = 0;
    const got = [0, 0];
    while (i < j) {
      const S = P[j + 1] - P[i];
      if (S - x[i + 1][j] >= S - x[i][j - 1]) {
        yield {t: 'walk', from: [i, j], to: [i + 1, j], take: String(v[i])};
        got[mover] += v[i];
        i++;
      } else {
        yield {t: 'walk', from: [i, j], to: [i, j - 1], take: String(v[j])};
        got[mover] += v[j];
        j--;
      }
      mover ^= 1;
    }
    yield {t: 'walk', from: [i, i], to: [i, i], take: String(v[i])};
    got[mover] += v[i];
    mine = got[0];
    yield {t: 'done'};
    if (mine !== x[0][n - 1]) throw new Error('optimal play does not give x(0,n-1)');
    return x[0][n - 1];
  },
  reference({v}) {
    const n = v.length;
    // the two-table version: me(i,j) with me to move, you(i,j) with the opponent to move
    const me = (i: number, j: number, memo = new Map<string, number>(), who = 0): number => {
      if (i > j) return 0;
      const k = `${i},${j},${who}`;
      const c = memo.get(k);
      if (c !== undefined) return c;
      const r = who === 0
        ? Math.max(v[i] + me(i + 1, j, memo, 1), v[j] + me(i, j - 1, memo, 1))
        : Math.min(me(i + 1, j, memo, 0), me(i, j - 1, memo, 0));
      memo.set(k, r);
      return r;
    };
    return me(0, n - 1);
  },
  random(rand) {
    return {v: Array.from({length: 1 + Math.floor(rand() * 7)}, () => 1 + Math.floor(rand() * 30))};
  },
});
