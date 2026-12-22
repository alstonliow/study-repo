// note-source: f5cf1871
// Edit distance (notes/cs/algorithm-design/edit-distance): the table D(i,j) of the note's example exm-edit-distance-1,
// LOVE to MOVIE, filled by rows, then the walk back from (m,n) that reads off one shortest sequence of edits.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  a: string;
  b: string;
}

export const example: Input = {a: 'LOVE', b: 'MOVIE'};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({a, b}) {
    const m = a.length, n = b.length;
    const D: number[][] = Array.from({length: m + 1}, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) D[i][0] = i;
    for (let j = 0; j <= n; j++) D[0][j] = j;
    const border: Cell[] = [...Array.from({length: n + 1}, (_, j): Cell => [0, j]), ...Array.from({length: m}, (_, i): Cell => [i + 1, 0])];
    yield {t: 'base', cells: border, value: 0, values: border.map(([i, j]) => i + j)};
    // the first cell of each kind runs at full length (the pace of the choreography); the rest is routine
    const seen = {match: false, replace: false, edit: false};
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const hit = a[i - 1] === b[j - 1];
        const up = D[i - 1][j] + 1, left = D[i][j - 1] + 1, diag = D[i - 1][j - 1] + (hit ? 0 : 1);
        D[i][j] = Math.min(up, left, diag);
        const kind: keyof typeof seen = diag === D[i][j] ? (hit ? 'match' : 'replace') : 'edit';
        const fast = seen[kind] && !(i === m && j === n);
        seen[kind] = true;
        yield {
          t: 'cell', at: [i, j], value: D[i][j], from: [[i - 1, j], [i, j - 1], [i - 1, j - 1]],
          expr: `min(${up}, ${left}, ${diag}) = ${D[i][j]}`, fast, labels: {row: i, col: j, hit},
        };
      }
    }
    let i = m, j = n, edits = 0;
    while (i > 0 || j > 0) {
      const diag = i > 0 && j > 0 ? D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1) : Infinity;
      if (D[i][j] === diag) {
        const same = a[i - 1] === b[j - 1];
        yield {t: 'walk', from: [i, j], to: [i - 1, j - 1], take: same ? a[i - 1] : `${a[i - 1]}→${b[j - 1]}`};
        if (!same) edits++;
        i--, j--;
      } else if (j > 0 && D[i][j] === D[i][j - 1] + 1) {
        yield {t: 'walk', from: [i, j], to: [i, j - 1], take: `+${b[j - 1]}`};
        edits++, j--;
      } else {
        yield {t: 'walk', from: [i, j], to: [i - 1, j], take: `−${a[i - 1]}`};
        edits++, i--;
      }
    }
    yield {t: 'done'};
    if (edits !== D[m][n]) throw new Error('the script does not have D(m,n) edits');
    return D[m][n];
  },
  reference({a, b}) {
    // memoised on suffixes, the other direction from the table
    const memo = new Map<string, number>();
    const f = (i: number, j: number): number => {
      if (i === a.length) return b.length - j;
      if (j === b.length) return a.length - i;
      const k = `${i},${j}`;
      let v = memo.get(k);
      if (v === undefined) {
        v = Math.min(1 + f(i + 1, j), 1 + f(i, j + 1), (a[i] === b[j] ? 0 : 1) + f(i + 1, j + 1));
        memo.set(k, v);
      }
      return v;
    };
    return f(0, 0);
  },
  random(rand) {
    const word = () => Array.from({length: Math.floor(rand() * 7)}, () => 'ABC'[Math.floor(rand() * 3)]).join('');
    return {a: word(), b: word()};
  },
});
