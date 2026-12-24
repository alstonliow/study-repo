// note-source: 409897d3
// Longest palindromic subsequence (notes/cs/dp-intervals-trees-subsets/longest-palindromic-subsequence): the table L(i,j) of
// the note's string CHARACTER, filled by increasing length j-i from the diagonal of ones, then one palindrome read
// off from the top right corner (0,n-1): equal end letters become its outer letters, otherwise the larger neighbour.
// 0-based; the cell [i,j] is the letters s[i..j]. The cells below the diagonal (empty strings) stay blank.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  s: string;
}

export const example: Input = {s: 'CHARACTER'};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({s}) {
    const n = s.length;
    const L: number[][] = Array.from({length: n + 1}, () => Array(n + 1).fill(0)); // L[i][j]; an empty range reads 0
    for (let i = 0; i < n; i++) L[i][i] = 1;
    yield {t: 'base', cells: Array.from({length: n}, (_, i): Cell => [i, i]), value: 1};
    // the first cell of each kind runs at full length; the rest is routine
    const seen = {match: false, tie: false, miss: false};
    for (let len = 1; len < n; len++) {
      for (let i = 0; i + len < n; i++) {
        const j = i + len, hit = s[i] === s[j];
        const inner = i + 1 <= j - 1 ? L[i + 1][j - 1] : 0;
        let kind: keyof typeof seen;
        if (hit) {
          L[i][j] = 2 + inner;
          kind = 'match';
        } else {
          L[i][j] = Math.max(L[i + 1][j], L[i][j - 1]);
          kind = L[i + 1][j] === L[i][j - 1] ? 'tie' : 'miss';
        }
        const fast = seen[kind] && !(i === 0 && j === n - 1);
        seen[kind] = true;
        yield hit
          ? {t: 'cell', at: [i, j], value: L[i][j], from: inner ? [[i + 1, j - 1]] : [], expr: `2 + ${inner} = ${L[i][j]}`, plus: 2, fast, labels: {row: i, col: j, hit}}
          : {t: 'cell', at: [i, j], value: L[i][j], from: [[i + 1, j], [i, j - 1]], expr: `max(${L[i + 1][j]}, ${L[i][j - 1]}) = ${L[i][j]}`, fast, labels: {row: i, col: j, hit}};
      }
    }
    // the walk: a step to (i+1,j-1) takes the outer letter pair; it ends on one letter (the middle) or on nothing
    let i = 0, j = n - 1, left = '';
    while (i < j) {
      if (s[i] === s[j]) {
        left += s[i];
        yield {t: 'walk', from: [i, j], to: [i + 1, j - 1], take: s[i]};
        i++, j--;
      } else if (L[i + 1][j] >= L[i][j - 1]) {
        yield {t: 'walk', from: [i, j], to: [i + 1, j]};
        i++;
      } else {
        yield {t: 'walk', from: [i, j], to: [i, j - 1]};
        j--;
      }
    }
    yield {t: 'done'};
    const mid = i === j ? s[i] : '';
    const len = 2 * left.length + mid.length;
    if (len !== L[0][n - 1]) throw new Error('the walk did not read off a palindrome of length L(0,n-1)');
    return len;
  },
  reference({s}) {
    const n = s.length;
    const L: number[][] = Array.from({length: n + 2}, () => Array(n + 2).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      L[i][i] = 1;
      for (let j = i + 1; j < n; j++) L[i][j] = s[i] === s[j] ? 2 + (i + 1 <= j - 1 ? L[i + 1][j - 1] : 0) : Math.max(L[i + 1][j], L[i][j - 1]);
    }
    return n ? L[0][n - 1] : 0;
  },
  random(rand) {
    return {s: Array.from({length: 1 + Math.floor(rand() * 9)}, () => 'ABC'[Math.floor(rand() * 3)]).join('')};
  },
});
