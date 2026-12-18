// Alternating coin game on the coins 5, 10, 100, 25: the table x(i,j) of the player to move, each cell the larger of
// two candidates S - x(...) (the opponent keeps x of the remainder), then optimal play read back, coin by coin.
import {type View2D} from '@motion-canvas/2d';
import {type ThreadGenerator, all, easeInOutCubic} from '@motion-canvas/core';
import type {Cell, Key, TableEvent} from '../families/table-events.ts';
import {fly} from '../fx';
import {DUR, arc} from '../motion';
import {valuesOf} from './dp';
import {CandTable, intervalScene} from './interval';
import {face} from '../widgets';
import {FS} from '../theme';
import algorithm, {example} from '../../../scenes/fig-coin-game-1.algo.ts';

/** The traceback of a game: the marker follows optimal play and each coin taken joins the play line, mover by mover. */
class CoinTable extends CandTable {
  private plays: string[] = [];

  *walk(a: Cell, b: Cell, take?: string): ThreadGenerator {
    const T = this.T, P = this.p;
    const first = !P.marker;
    if (first) {
      yield* all(P.clear(), P.unlight(), this.setCell(P.settled ?? [], 'idle'));
      P.settled = undefined;
      this.plays = [];
      P.marker = this.makeMarker(a);
      yield* all(this.setCell(a, 'path'), P.expr.text('play: ').fill(T.final).opacity(0).opacity(1, DUR.quick));
    }
    const same = a[0] === b[0] && a[1] === b[1];
    if (!same) {
      const l = P.connector(a, b, T.current, 5, true);
      P.under.add(l);
      const m = P.marker!;
      yield* all(l.end(1, DUR.move, easeInOutCubic), arc(P.at(a), P.at(b), p => m.position(p), DUR.move, 0), this.setCell(b, 'path'));
    }
    if (take) {
      yield* fly(this.fx, take, P.at(a), P.expr.position(), {font: face(take), size: FS.body, color: T.final}, DUR.travel);
      this.plays.push(`${this.plays.length % 2 ? 'you' : 'me'} ${take}`);
      P.expr.text(`play: ${this.plays.join(' · ')}`);
    }
  }
}

export function* coinScene(view: View2D) {
  const {v} = example;
  const n = v.length;
  yield* intervalScene(view, {
    algorithm, input: example,
    table: {rows: n, cols: n, rowLabels: v.map(String), colLabels: v.map(String), cellW: 112},
    frame: {codeSize: 28, codeSlack: 24},
    make: (T, box, o) => new CoinTable(T, box, o),
    intro: 'x(i,j) is the most the player to move can guarantee from coins i to j; rows are the left coin, columns the right coin.',
    setup: (events, tb) => {
      const val = valuesOf(events);
      for (const e of events) {
        if (e.t !== 'cell') continue;
        const [i, j] = e.at, g = val(e), S = v.slice(i, j + 1).reduce((s, c) => s + c, 0);
        const a = S - Number(g[i + 1][j]), b = S - Number(g[i][j - 1]);
        tb.plan(e.at, {chips: [String(a), String(b)], win: a === b ? undefined : a > b ? 0 : 1});
      }
    },
    beats: (events, _T, tb) => {
      const val = valuesOf(events);
      const cells = events.filter((e): e is Extract<TableEvent, {t: 'cell'}> => e.t === 'cell');
      const walks = events.filter((e): e is Extract<TableEvent, {t: 'walk'}> => e.t === 'walk');
      const sumOf = (i: number, j: number) => v.slice(i, j + 1).reduce((s, c) => s + c, 0);
      const firstPick = cells.find(e => val(e)[e.at[0] + 1][e.at[1]] !== val(e)[e.at[0]][e.at[1] - 1] && sumOf(e.at[0], e.at[1]) - Number(val(e)[e.at[0] + 1][e.at[1]]) !== sumOf(e.at[0], e.at[1]) - Number(val(e)[e.at[0]][e.at[1] - 1]));
      const tie = cells.find(e => val(e)[e.at[0] + 1][e.at[1]] === val(e)[e.at[0]][e.at[1] - 1]);
      const lastCell = cells[cells.length - 1];
      const answer = Number(val(lastCell)[0][n - 1]);
      const done = events[events.length - 1];
      const mine = walks.filter((_, k) => k % 2 === 0).map(w => Number(w.take));
      const yours = walks.filter((_, k) => k % 2 === 1).map(w => Number(w.take));
      tb.finish = `me ${mine.join(' + ')} = ${mine.reduce((s, c) => s + c, 0)} · you ${yours.join(' + ')} = ${yours.reduce((s, c) => s + c, 0)}`;
      const key = new Map<TableEvent, string>([
        [events[0], 'A single coin: the player to move takes it, so x(i,i) is the coin.'],
        [cells[0], 'Taking an end coin leaves the opponent x of the rest, so my candidate is S minus that; the larger candidate lands.'],
        [tie ?? cells[1], 'A tie: both end coins give the same value, so either may be taken.'],
        [lastCell, `The top right corner is the answer: the first player can guarantee ${answer} of ${sumOf(0, n - 1)}.`],
        [walks[0], 'Optimal play: from the corner the mover takes the end coin with the larger candidate and passes the remainder on.'],
        [done, `The play: me ${mine.join(' + ')} = ${answer}, the opponent keeps ${yours.join(' + ')}.`],
      ]);
      if (firstPick && !key.has(firstPick)) key.set(firstPick, 'The candidate with the smaller x for the opponent is the larger: it lands, the other is struck out.');
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {
          base: '$x(i,i)\\gets v_i$',
          cell: 'x(i,j)\\gets\\max',
          walk: '^return',
          done: '^return',
        },
        say: {
          base: e => `x(${e.cells[0][0]},${e.cells[0][0]}) = ${e.value}: the only coin.`,
          cell: e => {
            const [i, j] = e.at, g = val(e), S = sumOf(i, j);
            const down = Number(g[i + 1][j]), left = Number(g[i][j - 1] as Key);
            if (e.fast) return `Coins ${v.slice(i, j + 1).join(', ')}: x(${i},${j}) = ${e.value}.`;
            return `Coins ${v.slice(i, j + 1).join(', ')} sum to ${S}. Take the left coin: ${S} − x(${i + 1},${j}) = ${S - down}; the right: ${S} − x(${i},${j - 1}) = ${S - left}.`;
          },
          walk: (e, _c) => {
            const k = walks.indexOf(e), who = k % 2 ? 'you' : 'me';
            const [i, j] = e.from;
            if (i === j) return `One coin is left, ${e.take}: ${who === 'me' ? 'I take' : 'the opponent takes'} it.`;
            const S = sumOf(i, j), g = val(e);
            const a = S - Number(g[i + 1][j]), b = S - Number(g[i][j - 1]);
            return `${who === 'me' ? 'I' : 'The opponent'} take${who === 'me' ? '' : 's'} ${e.take}: ${e.to[0] > i ? 'left' : 'right'} coin, candidate ${Math.max(a, b)}${a === b ? ' (the other end ties)' : ''}.`;
          },
          done: () => `Play: ${walks.map((w, k) => `${k % 2 ? 'you' : 'me'} ${w.take}`).join(', ')}. I end with ${answer}.`,
        },
        key: {base: sel, cell: sel, walk: sel, done: sel},
        slow: {base: slow, cell: slow, walk: slow, done: slow},
      };
    },
  });
}
