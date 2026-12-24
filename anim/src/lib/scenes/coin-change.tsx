// Fewest coins: the table m(s) from 0 up, each cell one more than the best of the cells s - c, then the walk from the
// target that reads one best multiset of coins off. Coins and narration are the scene file's.
import type {View2D} from '@motion-canvas/2d';
import type {TableEvent} from '../families/table-events.ts';
import {tableScene, valuesOf} from './dp';
import algorithm, {example} from '../../../scenes/fig-coin-change-2.algo.ts';

export function* coinChangeScene(view: View2D) {
  const {coins, x} = example;
  yield* tableScene(view, {
    algorithm, input: example,
    table: {rows: 1, cols: x + 1, rowLabels: ['m'], colLabels: Array.from({length: x + 1}, (_, s) => String(s)), pick: 'min', arcs: true, answer: {label: 'coins', sep: ' + '}},
    frame: {codeSize: 28, minLine: 36, codeSlack: 24},
    intro: `m(s) is the fewest coins with sum s, for the coins ${coins.join(', ')}; each cell adds one coin to the best earlier cell.`,
    beats: events => {
      const val = valuesOf(events);
      const cells = events.filter((e): e is Extract<TableEvent, {t: 'cell'}> => e.t === 'cell');
      const firstOf = (k: number) => cells.find(e => e.from.length === k);
      const lastCell = cells[cells.length - 1];
      const walks = events.filter(e => e.t === 'walk');
      const final = val(events[events.length - 1]);
      const used = walks.map(w => (w.t === 'walk' ? w.take : '')).join(' + ');
      const key = new Map<TableEvent, string>([
        [events[0], 'The base case: the sum 0 needs no coin.'],
        [firstOf(1)!, 'Only one coin fits: m(s) is one more than m(s - 1).'],
        [firstOf(2)!, 'Two coins fit: the smaller of the two earlier cells wins and gets one coin added; the other is struck out.'],
        [firstOf(3)!, 'Every coin fits: three candidates, and the best one decides.'],
        [lastCell, `The last cell is the answer: ${x} needs ${final[0][x]} coins.`],
        [walks[0], 'The walk back: from s step to s - c where m(s) = 1 + m(s - c); that coin is in the answer.'],
        [events[events.length - 1], `The walk reaches 0: ${used} = ${x}, ${final[0][x]} coins.`],
      ]);
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {
          base: '$m(0)\\gets0$',
          cell: '1+m(s-c_i):',
          walk: ['choose $c_i\\le s$', 'add $c_i$ to $S$'],
          done: 'return $m(x)$',
        },
        say: {
          base: () => 'Base case: m(0) = 0.',
          cell: e => {
            const s = e.at[1], v = val(e);
            const fit = coins.filter(c => c <= s), vals = fit.map(c => Number(v[0][s - c]));
            if (e.fast) return `m(${s}) = ${e.expr}.`;
            return `Coins that fit: ${fit.join(', ')}, leaving ${fit.map(c => s - c).join(', ')} with m = ${vals.join(', ')}. The best is ${Math.min(...vals)}, plus one coin: m(${s}) = ${e.value}.`;
          },
          walk: e => `m(${e.from[1]}) = 1 + m(${e.to[1]}): the coin ${e.take} is used; step to ${e.to[1]}.`,
          done: () => `${used} = ${x} with ${final[0][x]} coins.`,
        },
        key: {base: sel, cell: sel, walk: sel, done: sel},
        slow: {base: slow, cell: slow, walk: slow, done: slow},
      };
    },
  });
}
