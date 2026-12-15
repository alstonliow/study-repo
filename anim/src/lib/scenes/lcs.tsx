// Longest common subsequence: the suffix table x(i,j) of two strings, each cell from the cells it uses (a match: one,
// plus 1; otherwise the larger of two), then the walk from (0,0) that reads one answer off. The strings and the
// narration are the scene file's; the pseudocode lines are those of the note's algorithm 'Longest common subsequence'.
import type {View2D} from '@motion-canvas/2d';
import type {TableEvent} from '../families/table-events.ts';
import {tableScene, valuesOf} from './dp';
import algorithm, {example} from '../../../scenes/fig-lcs-1.algo.ts';

export function* lcsScene(view: View2D) {
  const {a, b} = example;
  yield* tableScene(view, {
    algorithm, input: example,
    table: {rows: a.length + 1, cols: b.length + 1, rowLabels: [...a, ''], colLabels: [...b, '']},
    intro: 'x(i,j) is the length of a longest common subsequence of the suffixes A[i:] and B[j:]; each cell comes from its neighbours below and to the right.',
    beats: events => {
      const val = valuesOf(events);
      const last = events[events.length - 2]; // the walk's last step
      const final = val(events[events.length - 1]);
      const firstCell = {match: undefined as TableEvent | undefined, miss: undefined as TableEvent | undefined};
      let lastCell: TableEvent | undefined, firstTake: TableEvent | undefined, firstTie: TableEvent | undefined, answer = '';
      for (const e of events) {
        if (e.t === 'cell') {
          lastCell = e;
          const k = e.plus ? 'match' : e.from.length === 2 && val(e)[e.from[0][0]][e.from[0][1]] !== val(e)[e.from[1][0]][e.from[1][1]] ? 'miss' : undefined;
          if (k && !firstCell[k]) firstCell[k] = e;
        }
        if (e.t === 'walk') {
          if (e.take) (firstTake ??= e, answer += e.take);
          else if (!firstTie) {
            const [i, j] = e.from, v = val(e);
            if (v[i + 1][j] === v[i][j + 1]) firstTie = e;
          }
        }
      }
      const key = new Map<TableEvent, string>([
        [events[0], 'The base cases: an empty suffix of A or of B has no common subsequence, so row 7 and column 6 are 0.'],
        [firstCell.match!, 'A match: the letters agree, so the cell is 1 plus its diagonal neighbour.'],
        [firstCell.miss!, 'No match: the two neighbours, below and to the right, compete; the larger value lands and the other is struck out.'],
        [lastCell!, `The corner (0,0) is the answer: the longest common subsequence has length ${final[0][0]}.`],
        [firstTake!, 'The walk back from (0,0): on a match the letter joins the answer and the marker moves diagonally.'],
        [firstTie!, 'A tie: x(i+1,j) = x(i,j+1), so the test ≥ moves down; moving right would give another, equally long answer.'],
        [events[events.length - 1], `The walk ends at an edge: S = ${answer}, length ${final[0][0]}. Other ties give other answers of the same length.`],
      ]);
      const hit = (e: Extract<TableEvent, {t: 'cell'}>) => !!e.plus;
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {
          base: 'for all $j$',
          cell: e => (hit(e) ? 'x(i,j)\\gets1+x(i+1,j+1)' : '\\max'),
          walk: e => (e.take ? ['if $A[i]=B[j]$ then#2', 'append'] : e.to[0] > e.from[0] ? '$i\\gets i+1$#2' : '$j\\gets j+1$#2'),
          done: '^return',
        },
        say: {
          cell: e => {
            const [i, j] = e.at, v = val(e);
            if (e.fast) return `${a[i]} ${e.plus ? '=' : '≠'} ${b[j]}: x(${i},${j}) = ${e.expr}.`;
            if (e.plus) return `A[${i}] = B[${j}] = ${a[i]}: a match, so x(${i},${j}) = 1 + x(${i + 1},${j + 1}) = 1 + ${v[i + 1][j + 1]} = ${e.value}.`;
            const down = v[i + 1][j], right = v[i][j + 1];
            return `A[${i}] = ${a[i]} ≠ ${b[j]} = B[${j}]: take the larger of x(${i + 1},${j}) = ${down} and x(${i},${j + 1}) = ${right}${down === right ? ' (equal)' : ''}: ${e.value}.`;
          },
          walk: e => {
            const [i, j] = e.from, v = val(e);
            if (e.take) return `A[${i}] = B[${j}] = ${e.take}: take it and step diagonally to (${i + 1},${j + 1}).`;
            const down = v[i + 1][j], right = v[i][j + 1];
            return e.to[0] > e.from[0]
              ? `${a[i]} ≠ ${b[j]}: x(${i + 1},${j}) = ${down} ≥ x(${i},${j + 1}) = ${right}, so step down${down === right ? ' (a tie)' : ''}.`
              : `${a[i]} ≠ ${b[j]}: x(${i},${j + 1}) = ${right} is larger than x(${i + 1},${j}) = ${down}, so step right.`;
          },
          done: () => `S = ${answer}: ${final[0][0]} letters, one longest common subsequence.`,
        },
        key: {base: sel, cell: sel, walk: sel, done: sel},
        slow: {base: slow, cell: slow, walk: slow, done: slow},
      };
    },
  });
}
