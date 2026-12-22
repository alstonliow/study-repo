// Counting the ways to pay a sum: o(s), ordered sequences, each cell the sum of the cells s - c; and u_j(s), unordered
// combinations, row j from row j - 1 and from the same row c_j cells to the left. The loop order is the difference.
import type {View2D} from '@motion-canvas/2d';
import type {TableEvent} from '../families/table-events.ts';
import {tableScene, valuesOf} from './dp';
import ordered, {example as exampleO} from '../../../scenes/fig-coin-ways-2.algo.ts';
import unordered, {example as exampleU} from '../../../scenes/fig-coin-ways-3.algo.ts';

type Cell = Extract<TableEvent, {t: 'cell'}>;
const cellsOf = (events: TableEvent[]) => events.filter((e): e is Cell => e.t === 'cell');
const sub = (n: number) => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[Number(c)]).join('');

export function* coinOrderedScene(view: View2D) {
  const {coins, x} = exampleO;
  yield* tableScene(view, {
    algorithm: ordered, input: exampleO,
    table: {rows: 1, cols: x + 1, rowLabels: ['o'], colLabels: Array.from({length: x + 1}, (_, s) => String(s)), pick: 'sum', arcs: true},
    frame: {codeSize: 28, minLine: 36, codeSlack: 24},
    intro: `o(s) counts the ordered sequences of the coins ${coins.join(', ')} with sum s; the last coin c leaves a sequence for s - c.`,
    beats: events => {
      const val = valuesOf(events), cells = cellsOf(events);
      const one = cells.find(e => e.from.length === 1)!, two = cells.find(e => e.from.length === 2)!, three = cells.find(e => e.from.length === 3)!;
      const four = cells.find(e => e.at[1] === 4)!, last = cells[cells.length - 1];
      const final = val(events[events.length - 1]);
      const key = new Map<TableEvent, string>([
        [events[0], 'The base case: the empty sequence is the one way to pay 0.'],
        [one, 'Only the coin 1 fits: every sequence ends in it, so o(1) = o(0).'],
        [two, 'Two coins fit: sequences ending in 1 and sequences ending in 3 are counted separately and added.'],
        [three, 'Three coins fit: three groups by the last coin.'],
        [four, 'o(4) = o(3) + o(1) + o(0) = 4: the sequences 1111, 13, 31 and 4; 13 and 31 are different sequences.'],
        [last, `o(${x}) = ${final[0][x]}: the number of ordered ways to pay ${x}.`],
      ]);
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {base: '$o(0)\\gets1$', cell: ['$o(s)\\gets0$', 'o(s)+o(s-c_i)'], done: '^return'},
        say: {
          base: () => 'Base case: o(0) = 1, the empty sequence.',
          cell: e => {
            const s = e.at[1], fit = coins.filter(c => c <= s);
            if (e.fast) return `o(${s}) = ${e.expr}.`;
            return `The last coin is ${fit.join(', ')}: o(${s}) = ${fit.map(c => `o(${s - c})`).join(' + ')} = ${e.expr}.`;
          },
          done: () => `o(${x}) = ${final[0][x]}.`,
        },
        key: {base: sel, cell: sel, done: sel},
        slow: {base: slow, cell: slow, done: slow},
      };
    },
  });
}

export function* coinUnorderedScene(view: View2D) {
  const {coins, x} = exampleU;
  const k = coins.length;
  yield* tableScene(view, {
    algorithm: unordered, input: exampleU,
    table: {
      rows: k + 2, cols: x + 1, rowLabels: [...Array.from({length: k + 1}, (_, j) => `u${sub(j)}`), 'o'], colLabels: Array.from({length: x + 1}, (_, s) => String(s)),
      pick: 'sum', cellW: 88,
    },
    frame: {codeSize: 28, minLine: 36, codeSlack: 24},
    intro: `u_j(s) counts the multisets of the first j coins with sum s: row j is row j - 1 plus row j shifted by the coin c_j. The bottom row o is the ordered count, for comparison.`,
    beats: events => {
      const val = valuesOf(events), cells = cellsOf(events);
      const first = cells.find(e => e.from.length === 2)!;
      const rowFirst = (j: number) => cells.find(e => e.at[0] === j && e.from.length === 2)!;
      const four = cells.find(e => e.at[0] === k && e.at[1] === 4)!;
      const last = cells[cells.length - 1];
      const final = val(events[events.length - 1]);
      const key = new Map<TableEvent, string>([
        [events[0], 'The base row u₀: with no coin only the sum 0 can be paid, in one way.'],
        [events[1], 'The bottom row o holds the ordered counts of the last animation.'],
        [first, 'Row 1, the coin 1: the cell above, plus the cell one coin to the left in the same row.'],
        [rowFirst(2), 'Row 2 brings in the coin 3: u₂(3) = u₁(3) + u₂(0) = 1 + 1, the multisets 111 and 3.'],
        [four, `u₃(4) = u₂(4) + u₃(0) = 2 + 1 = 3, but o(4) = ${final[k + 1][4]}: 13 and 31 are one multiset, since each coin value is introduced once, in a fixed order.`],
        [last, `u₃(${x}) = ${final[k][x]} combinations, against o(${x}) = ${final[k + 1][x]} sequences.`],
      ]);
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {
          base: '$u_0(0)\\gets1$',
          cell: e => (e.from.length === 1 ? 'u_j(s)\\gets u_{j-1}(s)' : ['u_j(s)\\gets u_{j-1}(s)', 'u_j(s)+u_j(s-c_j)']),
          done: '^return',
        },
        say: {
          base: e => (e.cells[0][0] === 0 ? 'Base row: u₀(0) = 1, the empty multiset; every other sum is 0.' : 'For comparison: the ordered counts o(s) from the last animation.'),
          cell: e => {
            const [j, s] = e.at, c = coins[j - 1];
            if (e.fast) return `u${sub(j)}(${s}) = ${e.expr}.`;
            if (e.from.length === 1) return `The coin ${c} is larger than ${s}: u${sub(j)}(${s}) copies the cell above, ${e.value}.`;
            return `u${sub(j)}(${s}) = u${sub(j - 1)}(${s}) + u${sub(j)}(${s - c}) = ${e.expr}.`;
          },
          done: () => `u₃(${x}) = ${final[k][x]}.`,
        },
        key: {base: sel, cell: sel, done: sel},
        slow: {base: slow, cell: slow, done: slow},
      };
    },
  });
}
