// Edit distance: the table D(i,j) of two strings, each cell the smallest of three neighbours (delete: above plus 1, insert:
// left plus 1, keep or replace: the diagonal plus 0 or 1), then the walk from (m,n) that reads one script of edits off.
// The strings and the narration are the scene file's; the pseudocode lines are those of the note's algorithm.
import type {View2D} from '@motion-canvas/2d';
import type {TableEvent} from '../families/table-events.ts';
import {tableScene, valuesOf} from './dp';
import algorithm, {example} from '../../../scenes/fig-edit-distance-2.algo.ts';

type Kind = 'match' | 'replace' | 'edit';

export function* editDistanceScene(view: View2D) {
  const {a, b} = example;
  yield* tableScene(view, {
    algorithm, input: example,
    frame: {codeSize: 28, minLine: 36, codeSlack: 24},
    table: {
      rows: a.length + 1, cols: b.length + 1, rowLabels: ['', ...a], colLabels: ['', ...b], pick: 'min',
      answer: {label: 'script', sep: ' ', prepend: true},
    },
    intro: 'D(i,j) is the fewest edits that turn the first i letters of LOVE into the first j letters of MOVIE; each cell is the smallest of three neighbours plus its cost.',
    beats: events => {
      const val = valuesOf(events);
      const kindOf = (e: Extract<TableEvent, {t: 'cell'}>): Kind => {
        const [i, j] = e.at, v = val(e);
        const diag = Number(v[i - 1][j - 1]) + (a[i - 1] === b[j - 1] ? 0 : 1);
        return diag === e.value ? (a[i - 1] === b[j - 1] ? 'match' : 'replace') : 'edit';
      };
      const first: Partial<Record<Kind, TableEvent>> = {};
      let lastCell: TableEvent | undefined, firstWalk: TableEvent | undefined, firstInsert: TableEvent | undefined;
      for (const e of events) {
        if (e.t === 'cell') {
          lastCell = e;
          first[kindOf(e)] ??= e;
        }
        if (e.t === 'walk') {
          firstWalk ??= e;
          if (e.take?.startsWith('+')) firstInsert ??= e;
        }
      }
      const final = val(events[events.length - 1]);
      const dist = final[a.length][b.length];
      const script = events.flatMap(e => (e.t === 'walk' && e.take ? [e.take] : [])).reverse().join(' ');
      const key = new Map<TableEvent, string>([
        [events[0], 'The base cases: turning a prefix into the empty string, or the other way round, costs its length: row 0 and column 0 count 0, 1, 2, ...'],
        [first.replace!, 'Different letters: replacing costs 1 on top of the diagonal cell; the other two neighbours cost 1 as well.'],
        [first.match!, 'Equal letters: the diagonal cell is kept at no extra cost and wins.'],
        [first.edit!, 'An insertion or a deletion wins: its neighbour plus 1 is smaller than the diagonal plus the replacement.'],
        [lastCell!, `The corner (${a.length},${b.length}) is the answer: ${a} turns into ${b} in ${dist} edits.`],
        [firstWalk!, 'The walk back from the corner: a diagonal step that attains the minimum keeps or replaces a letter.'],
        [firstInsert!, 'A step to the left is an insertion: the cell on the left plus 1 gave the value.'],
        [events[events.length - 1], `The walk reaches (0,0): ${script}, ${dist} edits.`],
      ]);
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {
          base: 'D(i,0)',
          cell: ['\\min\\{D(i-1,j),', '\\min\\{D(i,j),'],
          walk: e => (e.take!.startsWith('+') ? ['D(i,j)=D(i,j-1)+1', 'put insert'] : e.take!.startsWith('−') ? ['D(i,j)=D(i-1,j)+1', 'put delete'] : 'put keep or replace'),
          done: '^return',
        },
        say: {
          base: () => 'Base cases: from or to the empty string, the cost is the number of letters: 0, 1, 2, ...',
          cell: e => {
            const [i, j] = e.at, v = val(e), k = kindOf(e);
            const up = Number(v[i - 1][j]), left = Number(v[i][j - 1]), dg = Number(v[i - 1][j - 1]);
            if (e.fast) return `${a[i - 1]} ${a[i - 1] === b[j - 1] ? '=' : '≠'} ${b[j - 1]}: D(${i},${j}) = ${e.expr}.`;
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            return `${a[i - 1]} ${cost ? '≠' : '='} ${b[j - 1]}: delete ${up} + 1, insert ${left} + 1, ${cost ? 'replace' : 'keep'} ${dg} + ${cost}; the smallest, ${e.value}, ${k === 'edit' ? 'comes from an insertion or a deletion' : 'comes from the diagonal'}.`;
          },
          walk: e => {
            const [i, j] = e.from;
            if (e.take!.startsWith('+')) return `D(${i},${j}) = D(${i},${j - 1}) + 1: insert ${b[j - 1]}, step left.`;
            if (e.take!.startsWith('−')) return `D(${i},${j}) = D(${i - 1},${j}) + 1: delete ${a[i - 1]}, step up.`;
            return a[i - 1] === b[j - 1] ? `${a[i - 1]} = ${b[j - 1]}: keep it, step diagonally.` : `${a[i - 1]} ≠ ${b[j - 1]}: replace ${a[i - 1]} by ${b[j - 1]}, step diagonally.`;
          },
          done: () => `${dist} edits: ${script}.`,
        },
        key: {base: sel, cell: sel, walk: sel, done: sel},
        slow: {base: slow, cell: slow, walk: slow, done: slow},
      };
    },
  });
}
