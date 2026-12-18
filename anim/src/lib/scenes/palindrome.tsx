// Longest palindromic subsequence of CHARACTER: the table L(i,j) of letter intervals, each cell from shorter intervals
// (equal end letters: 2 plus the inner interval; otherwise the larger neighbour), then the walk from the top right
// corner that reads one palindrome off, outer letters first. The pseudocode lines are those of the note's algorithm.
import type {View2D} from '@motion-canvas/2d';
import type {TableEvent} from '../families/table-events.ts';
import {valuesOf} from './dp';
import {intervalScene} from './interval';
import algorithm, {example} from '../../../scenes/fig-longest-palindromic-subsequence-1.algo.ts';

export function* palindromeScene(view: View2D) {
  const {s} = example;
  const n = s.length;
  yield* intervalScene(view, {
    algorithm, input: example,
    table: {rows: n, cols: n, rowLabels: [...s], colLabels: [...s]},
    intro: 'L(i,j) is the length of a longest palindromic subsequence of the letters from i to j; each cell comes from shorter intervals.',
    beats: (events, _T, tb) => {
      const val = valuesOf(events);
      const cells = events.filter((e): e is Extract<TableEvent, {t: 'cell'}> => e.t === 'cell');
      const firstMatch = cells.find(e => e.plus);
      const firstMiss = cells.find(e => !e.plus && val(e)[e.from[0][0]][e.from[0][1]] !== val(e)[e.from[1][0]][e.from[1][1]]);
      const lastCell = cells[cells.length - 1];
      const walks = events.filter((e): e is Extract<TableEvent, {t: 'walk'}> => e.t === 'walk');
      const firstTake = walks.find(e => e.take);
      const left = walks.map(e => e.take ?? '').join('');
      const done = events[events.length - 1];
      const finalGrid = val(done);
      const lastStep = walks[walks.length - 1];
      const mid = lastStep.to[0] === lastStep.to[1] ? s[lastStep.to[0]] : '';
      const answer = left + mid + [...left].reverse().join('');
      const key = new Map<TableEvent, string>([
        [events[0], 'The diagonal: one letter alone is a palindrome, so L(i,i) = 1.'],
        [cells[0], 'Different end letters: one of them is unused, so the larger neighbour wins; here the two are equal.'],
        [firstMatch!, 'Equal end letters become the outer letters of the palindrome: 2 plus the interval between them.'],
        [firstMiss!, 'Different end letters again: the larger neighbour lands, the smaller one is struck out.'],
        [lastCell, `The top right corner is the answer: the longest palindromic subsequence has length ${finalGrid[0][n - 1]}.`],
        [walks[0], 'The walk back from the corner: the end letters differ, so step to the larger neighbour.'],
        [firstTake!, 'Equal end letters: they are the outer letters of the answer, and the walk steps diagonally inwards.'],
        [done, `The walk ends on the middle letter ${mid}: ${left}, then ${mid}, then ${left} mirrored, gives ${answer}.`],
      ]);
      if (!mid) key.set(done, `The walk ends between two letters: ${left} followed by its mirror gives ${answer}.`);
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      tb.finish = `S = ${answer}`;
      return {
        lines: {
          base: '$L(i,i)\\gets1$',
          cell: e => (e.plus ? 'L(i,j)\\gets2+L(i+1,j-1)' : '\\max'),
          walk: '^return',
          done: '^return',
        },
        say: {
          base: () => 'Every single letter is a palindrome of length 1: the diagonal is filled with 1.',
          cell: e => {
            const [i, j] = e.at, v = val(e);
            if (e.fast) return `${s[i]} ${e.plus ? '=' : '≠'} ${s[j]}: L(${i},${j}) = ${e.expr}.`;
            if (e.plus) return `${s[i]} = ${s[j]}: both ends are used, so L(${i},${j}) = 2 + L(${i + 1},${j - 1}) = 2 + ${i + 1 <= j - 1 ? v[i + 1][j - 1] : 0} = ${e.value}.`;
            const down = v[i + 1][j], left = v[i][j - 1];
            return `${s[i]} ≠ ${s[j]}: one end is unused, so take the larger of L(${i + 1},${j}) = ${down} and L(${i},${j - 1}) = ${left}${down === left ? ' (equal)' : ''}: ${e.value}.`;
          },
          walk: e => {
            const [i, j] = e.from, v = val(e);
            if (e.take) return `${s[i]} = ${s[j]}: take ${e.take} as an outer letter, and step diagonally to (${e.to[0]},${e.to[1]}).`;
            const down = v[i + 1][j], l = v[i][j - 1];
            return e.to[0] > i
              ? `${s[i]} ≠ ${s[j]}: L(${i + 1},${j}) = ${down} ≥ L(${i},${j - 1}) = ${l}, so step down: the first letter is unused.`
              : `${s[i]} ≠ ${s[j]}: L(${i},${j - 1}) = ${l} is larger than L(${i + 1},${j}) = ${down}, so step left: the last letter is unused.`;
          },
          done: () => (mid ? `Middle letter ${mid}; the first half ${left} mirrored after it: S = ${answer}, ${answer.length} letters.` : `S = ${answer}, ${answer.length} letters.`),
        },
        key: {base: sel, cell: sel, walk: sel, done: sel},
        slow: {base: slow, cell: slow, walk: slow, done: slow},
      };
    },
  });
}
