// note-source: b47d3ee7
// Longest common subsequence (notes/cs/algorithm-design/lcs): the suffix table x(i,j) of the note's example
// exm-lcs-abcbdab, filled from the corner (|A|,|B|) up and left, then one answer read off from (0,0).
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  a: string;
  b: string;
}

export const example: Input = {a: 'ABCBDAB', b: 'BDCABA'};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({a, b}) {
    const m = a.length, n = b.length;
    const x: number[][] = Array.from({length: m + 1}, () => Array(n + 1).fill(0));
    yield {t: 'base', cells: [...Array.from({length: n + 1}, (_, j): Cell => [m, j]), ...Array.from({length: m}, (_, i): Cell => [i, n])], value: 0};
    // the first cell of each kind runs at full length (the pace of the choreography); the rest is routine
    const seen = {match: false, tie: false, miss: false};
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        const hit = a[i] === b[j];
        let kind: keyof typeof seen;
        if (hit) {
          x[i][j] = 1 + x[i + 1][j + 1];
          kind = 'match';
        } else {
          x[i][j] = Math.max(x[i + 1][j], x[i][j + 1]);
          kind = x[i + 1][j] === x[i][j + 1] ? 'tie' : 'miss';
        }
        const fast = seen[kind] && !(i === 0 && j === 0);
        seen[kind] = true;
        yield hit
          ? {t: 'cell', at: [i, j], value: x[i][j], from: [[i + 1, j + 1]], expr: `1 + ${x[i + 1][j + 1]} = ${x[i][j]}`, plus: 1, fast, labels: {row: i, col: j, hit}}
          : {t: 'cell', at: [i, j], value: x[i][j], from: [[i + 1, j], [i, j + 1]], expr: `max(${x[i + 1][j]}, ${x[i][j + 1]}) = ${x[i][j]}`, fast, labels: {row: i, col: j, hit}};
      }
    }
    let i = 0, j = 0, len = 0;
    while (i < m && j < n) {
      if (a[i] === b[j]) {
        yield {t: 'walk', from: [i, j], to: [i + 1, j + 1], take: a[i]};
        len++, i++, j++;
      } else if (x[i + 1][j] >= x[i][j + 1]) {
        yield {t: 'walk', from: [i, j], to: [i + 1, j]};
        i++;
      } else {
        yield {t: 'walk', from: [i, j], to: [i, j + 1]};
        j++;
      }
    }
    yield {t: 'done'};
    if (len !== x[0][0]) throw new Error('the walk did not read off a subsequence of length x(0,0)');
    return len;
  },
  reference({a, b}) {
    const L: number[][] = Array.from({length: a.length + 1}, () => Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++) L[i][j] = a[i - 1] === b[j - 1] ? L[i - 1][j - 1] + 1 : Math.max(L[i - 1][j], L[i][j - 1]);
    return L[a.length][b.length];
  },
  random(rand) {
    const word = () => Array.from({length: 1 + Math.floor(rand() * 7)}, () => 'ABC'[Math.floor(rand() * 3)]).join('');
    return {a: word(), b: word()};
  },
});
