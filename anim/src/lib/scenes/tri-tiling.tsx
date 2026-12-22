// Domino tilings of a 3 x n board: two tables, f (full board) and g (a corner cell removed), filled by increasing width.
import type {View2D} from '@motion-canvas/2d';
import type {TableEvent} from '../families/table-events.ts';
import {tableScene, valuesOf} from './dp';
import algorithm, {example} from '../../../scenes/fig-tri-tiling-2.algo.ts';

export function* triTilingScene(view: View2D) {
  const {n} = example;
  yield* tableScene(view, {
    algorithm, input: example,
    table: {rows: 2, cols: n + 1, rowLabels: ['f', 'g'], colLabels: Array.from({length: n + 1}, (_, k) => String(k)), pick: 'sum', cellW: 100},
    frame: {codeSize: 28, minLine: 36, codeSlack: 24},
    intro: 'f(k) counts the tilings of the 3 × k board, g(k) those of the board with a corner cell removed; the last column is covered in a few ways.',
    beats: events => {
      const val = valuesOf(events);
      const cells = events.filter((e): e is Extract<TableEvent, {t: 'cell'}> => e.t === 'cell');
      const f2 = cells[0], g2 = cells[1], f3 = cells[2], last = cells[cells.length - 1];
      const f4 = cells.find(e => e.at[0] === 0 && e.at[1] === 4)!;
      const final = val(events[events.length - 1]);
      const key = new Map<TableEvent, string>([
        [events[0], 'The base cases: f(0) = 1 (the empty board), f(1) = 0, g(0) = 0 and g(1) = 1 (one vertical domino).'],
        [f2, 'f(2) = f(0) + 2·g(1): three flat dominoes, or a vertical domino with a flat one, in two mirror images.'],
        [g2, 'g(2) = f(1) + g(0): a vertical domino leaves f(1); two flat dominoes leave g(0).'],
        [f3, 'An odd width has area 3k, odd, so f is 0 there; g is 0 at even widths.'],
        [f4, 'f(4) = f(2) + 2·g(3) = 3 + 2·4 = 11.'],
        [last, `The last cell: f(${n}) = ${final[0][n]} tilings of the 3 × ${n} board.`],
      ]);
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {
          base: '$f(0)\\gets1',
          cell: e => (e.at[0] === 0 ? 'f(k)\\gets f(k-2)' : 'g(k)\\gets f(k-1)'),
          done: '^return',
        },
        say: {
          base: () => 'Base cases: f(0) = 1, f(1) = 0, g(0) = 0, g(1) = 1.',
          cell: e => {
            const k = e.at[1];
            if (e.fast) return `${e.at[0] === 0 ? 'f' : 'g'}(${k}) = ${e.expr}.`;
            return e.at[0] === 0
              ? `f(${k}) = f(${k - 2}) + 2·g(${k - 1}) = ${e.expr}.`
              : `g(${k}) = f(${k - 1}) + g(${k - 2}) = ${e.expr}.`;
          },
          done: () => `f(${n}) = ${final[0][n]}.`,
        },
        key: {base: sel, cell: sel, done: sel},
        slow: {base: slow, cell: slow, done: slow},
      };
    },
  });
}
