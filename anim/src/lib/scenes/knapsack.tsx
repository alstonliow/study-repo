// The scene bodies of 0-1 knapsack and subset sum: the table family with two small variations in this file,
// SumTable (a chip is a candidate value, so the item's value is added to the "take" chip on its way) and
// BoolTable (a 1 is shaded, as the note's figure shades the reachable sums). Wished library change: `compute`
// taking per-chip addends, and a cell shading option; until then the subclasses reach the view's private parts.
import type {View2D} from '@motion-canvas/2d';
import {Txt} from '@motion-canvas/2d';
import {all, easeInOutCubic} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {useFrame, type FrameOptions} from '../frame';
import {TableView, type TableOptions, type TCellState} from '../families/table';
import type {Cell, Key, Labels, TableEvent} from '../families/table-events.ts';
import {type TableCtx, playTable} from '../families/table-play';
import type {Beats} from '../beats';
import {fly, forget, ring, roll, strike} from '../fx';
import {DUR, EASE, arc} from '../motion.ts';
import {resetMarks} from '../marks';
import {tint} from '../states.ts';
import {FS, useTheme, type Theme} from '../theme';
import {face} from '../widgets';
import {Vector2} from '@motion-canvas/core';
import {Node} from '@motion-canvas/2d';
import {valuesOf} from './dp';
import knapsackAlgorithm, {example as knapsackExample} from '../../../scenes/fig-knapsack-1.algo.ts';
import subsetAlgorithm, {example as subsetExample} from '../../../scenes/fig-subset-sum-1.algo.ts';

/** A table whose computed cell takes the larger of its chips, where chip k+1 carries the event's `plus` (the item's value added on the way). */
export class SumTable extends TableView {
  *compute(at: Cell, v: Key, from: Cell[], expr?: string, prev: Cell[] = [], o: {fast?: boolean; labels?: Labels; plus?: number} = {}) {
    const s = this, T = this.T, to: Vector2 = s.at(at), f = o.fast ? 0.4 : 1;
    const q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    yield* all(this.clear(q), this.setCell(s.settled ? [...prev, s.settled] : prev, 'idle', q), s.unlight(q));
    const arrows = from.map(c => s.connector(c, at, T.frontier, 4, true));
    s.trail = arrows;
    for (const l of arrows) s.under.add(l);
    yield* all(this.setCell(from, 'frontier', q), this.setCell(at, 'current', q), ...arrows.map((l: any) => l.end(1, mv, easeInOutCubic)),
               expr ? s.expr.text(expr).opacity(0).opacity(1, q) : undefined, o.labels ? s.light(o.labels, q) : undefined);
    const font = face(String(v));
    const chips: Txt[] = from.map(c => {
      const t = (<Txt text={s.txt[c[0]][c[1]].text()} fontFamily={font} fontSize={FS.min} fill={T.frontier} position={s.at(c)}
                      shadowColor={T.frontier} shadowBlur={12} />) as Txt;
      this.fx.add(t);
      return t;
    });
    const slot = (k: number) => to.add(new Vector2((k - (chips.length - 1) / 2) * 52, 0));
    yield* all(...chips.map((t, k) => arc(s.at(from[k]), slot(k), p => t.position(p), tr)));
    if (chips.length === 2 && o.plus) yield* roll(chips[1], String(Number(chips[1].text()) + o.plus), T.update, q); // the item's value joins
    const vals = chips.map(t => Number(t.text()));
    const win = vals.indexOf(Math.max(...vals));
    const lose = chips.length > 1 && vals[0] !== vals[1] ? chips.filter((_, k) => k !== win) : [];
    const old: Node[] = [];
    yield* all(...lose.map(t => (function* () { old.push(yield* strike(this.fx, t, T.reject, 14, mv)); }).call(this)));
    for (const t of lose) t.remove();
    const keep = chips.filter(t => !lose.includes(t));
    yield* all(...keep.map(t => all(t.position(to, mv, EASE.move), t.fontSize(FS.body, mv, EASE.move))), ...old.map(n => forget(n, mv)));
    for (const t of chips) t.remove();
    s.txt[at[0]][at[1]].text(String(v)).fontFamily(font);
    s.settled = at;
    yield* all(ring(this.fx, to, s.cw / 2, T.update, mv), this.setCell(at, 'final', q));
  }
}

/** A table of 1 and 0 where every 1 is shaded (the reachable entries, as in the note's figure). */
export class BoolTable extends TableView {
  private shade(cells: Cell[], dur: number) {
    const s = this;
    return all(...cells.filter(([r, c]) => s.txt[r][c].text() === '1').map(([r, c]) => s.bg[r][c].fill(tint(this.T.final, 0.3), dur)));
  }
  *setCell(cells: Cell | Cell[], st: TCellState, dur: number = DUR.quick) {
    const list = (!cells.length || Array.isArray(cells[0]) ? cells : [cells]) as Cell[];
    yield* super.setCell(list, st, dur);
    if (st === 'idle') yield* this.shade(list, dur);
  }
  *set(cell: Cell, v: Key, color?: string) {
    yield* super.set(cell, v, color);
    yield* this.shade([cell], DUR.quick);
  }
}

interface SceneOptions<I> {
  algorithm: Algorithm<I, TableEvent, unknown>;
  input: I;
  make: (T: Theme, box: any, o: TableOptions) => TableView;
  table: TableOptions;
  intro: string;
  frame?: FrameOptions;
  beats: (events: TableEvent[], T: Theme) => Beats<TableEvent, TableCtx>;
}

/** tableScene of dp.tsx with a table class of this file. */
export function* ownTableScene<I>(view: View2D, o: SceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36, ...o.frame});
  const tb = o.make(T, F.L.stage, o.table);
  F.put('stage', tb.root);
  yield* F.enter(tb.appear());
  yield* F.cap.say(o.intro);
  yield* playTable({table: tb, code: F.code, cap: F.cap}, events, o.beats(events, T));
}

/** A walk's answer so far, for narration. */
const answerOf = (events: TableEvent[]) => events.flatMap(e => (e.t === 'walk' && e.take ? [e.take] : [])).join('');

export function* knapsackScene(view: View2D) {
  const {items, S} = knapsackExample;
  const n = items.length;
  yield* ownTableScene(view, {
    algorithm: knapsackAlgorithm, input: knapsackExample, make: (T, box, o) => new SumTable(T, box, o),
    table: {rows: n + 1, cols: S + 1, rowLabels: [...items.map(([s, v]) => `(${s},${v})`), ''], colLabels: Array.from({length: S + 1}, (_, c) => String(c))},
    intro: 'x(i,c) is the best value from items i, i+1, … with capacity c. Rows are the items as (size, value); columns are the capacity.',
    beats: events => {
      const val = valuesOf(events);
      const cells = events.filter((e): e is Extract<TableEvent, {t: 'cell'}> => e.t === 'cell');
      const kind = (e: Extract<TableEvent, {t: 'cell'}>) => (e.from.length === 1 ? 'big' : e.labels?.hit ? 'take' : 'skip');
      const first = (k: string) => cells.find(e => kind(e) === k)!;
      const walks = events.filter((e): e is Extract<TableEvent, {t: 'walk'}> => e.t === 'walk');
      const lastCell = cells[cells.length - 1];
      const final = val(events[events.length - 1]);
      const key = new Map<TableEvent, string>([
        [events[0], 'The base row: with no items left the value is 0 for every capacity.'],
        [first('big'), 'The item does not fit: the capacity is smaller than its size, so the cell copies the cell below.'],
        [first('take'), 'It fits: the cell below (skip the item) competes with taking it, the item\'s value plus the cell below and to the left.'],
        [first('skip'), 'Taking the item is not better: skipping wins, and the other candidate is struck out.'],
        [lastCell, `The corner (0,${S}) is the answer: the best value for capacity ${S} is ${final[0][S]}.`],
        [walks.find(w => !w.take)!, 'The walk back from (0,S): equal to the cell below, so the item is skipped and the marker moves straight down.'],
        [walks.find(w => w.take)!, 'A different value from the cell below: the item is taken, and the marker moves down and left by its size.'],
        [events[events.length - 1], `The walk ends in the base row: take ${answerOf(events)}, value ${final[0][S]}.`],
      ]);
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {
          base: 'for $0\\le c\\le S$',
          cell: e => (e.from.length === 1 ? ['x(i,c)\\gets x(i+1,c)', 's_i\\le c'] : '\\max'),
          walk: () => '^return',
          done: '^return',
        },
        say: {
          cell: e => {
            const [i, c] = e.at, [s, v] = items[i], v0 = val(e);
            if (e.from.length === 1) return e.fast ? `Item ${i} has size ${s} > ${c}: x(${i},${c}) = ${e.value}.` : `Item ${i} has size ${s}, more than the capacity ${c}, so it cannot be taken: x(${i},${c}) = x(${i + 1},${c}) = ${e.value}.`;
            const skip = Number(v0[i + 1][c]), rest = Number(v0[i + 1][c - s]);
            if (e.fast) return `Skip ${skip} or take ${v}+${rest} = ${v + rest}: ${e.value}.`;
            return `Skip item ${i}: x(${i + 1},${c}) = ${skip}. Take it: ${v} + x(${i + 1},${c - s}) = ${v} + ${rest} = ${v + rest}. The larger, ${e.value}, lands${skip === v + rest ? ' (equal: either)' : ''}.`;
          },
          walk: e => {
            const [i, c] = e.from, [s, v] = items[i];
            return e.take ? `x(${i},${c}) differs from x(${i + 1},${c}): item ${i}, (${s},${v}), is taken; the capacity left is ${c - s}.` : `x(${i},${c}) = x(${i + 1},${c}): item ${i} is skipped.`;
          },
          done: () => `The items taken: ${answerOf(events)}, total value ${final[0][S]} in capacity ${S}.`,
        },
        key: {base: sel, cell: sel, walk: sel, done: sel},
        slow: {base: slow, cell: slow, walk: slow, done: slow},
      };
    },
  });
}

export function* subsetSumScene(view: View2D) {
  const {a, T: target} = subsetExample;
  const n = a.length;
  yield* ownTableScene(view, {
    algorithm: subsetAlgorithm, input: subsetExample, make: (T, box, o) => new BoolTable(T, box, o),
    table: {rows: n + 1, cols: target + 1, rowLabels: [...a.map(String), ''], colLabels: Array.from({length: target + 1}, (_, t) => String(t)), cellW: 56},
    intro: 'x(i,t) is 1 (shaded) when some subset of a_i, a_{i+1}, … sums to t, and 0 otherwise. Rows are the numbers, columns the target t.',
    beats: events => {
      const val = valuesOf(events);
      const cells = events.filter((e): e is Extract<TableEvent, {t: 'cell'}> => e.t === 'cell');
      const kind = (e: Extract<TableEvent, {t: 'cell'}>) => {
        const [i, t] = e.at, v = val(e);
        return t < a[i] ? 'copy' : v[i + 1][t] ? 'skip' : v[i + 1][t - a[i]] ? 'take' : 'no';
      };
      const first = (k: string) => cells.find(e => kind(e) === k)!;
      const walks = events.filter((e): e is Extract<TableEvent, {t: 'walk'}> => e.t === 'walk');
      const lastCell = cells[cells.length - 1];
      const final = val(events[events.length - 1]);
      const key = new Map<TableEvent, string>([
        [events[0], 'The base row: with no numbers left only the sum 0 is possible, so only t = 0 is 1.'],
        [first('copy'), 'The number is larger than t, so it cannot be used: the cell copies the cell below.'],
        [first('take'), 'The cell below is 0, but the number fits and the rest is reachable: the cell becomes 1.'],
        [lastCell, `The corner (0,${target}) is ${final[0][target]}: some subset sums to ${target}.`],
        [walks.find(w => w.take)!, 'The walk back: the cell below is 0, so the number is used and the marker moves down and left by its value.'],
        [events[events.length - 1], `The walk ends at the base cell: ${answerOf(events)} = ${target}.`],
      ]);
      const sel = (e: TableEvent) => key.get(e) ?? null;
      const slow = (e: TableEvent) => key.has(e) || (e.t === 'cell' && !e.fast);
      return {
        lines: {
          base: 'x(n,0)',
          cell: e => (e.from.length === 1 ? 'x(i,t)\\gets x(i+1,t)' : e.value === 1 && !val(e)[e.at[0] + 1][e.at[1]] ? '$x(i,t)\\gets$ yes' : 't\\ge a_i'),
          walk: () => '^return',
          done: '^return',
        },
        say: {
          cell: e => {
            const [i, t] = e.at, v = val(e);
            if (e.from.length === 1) return e.fast ? `${t} < ${a[i]}: x(${i},${t}) = ${e.value}.` : `${a[i]} > ${t}: the number is too large, so x(${i},${t}) = x(${i + 1},${t}) = ${e.value}.`;
            const skip = v[i + 1][t], take = v[i + 1][t - a[i]];
            if (e.fast) return `Skip ${skip}, take ${take}: ${e.value}.`;
            return `Skip ${a[i]}: x(${i + 1},${t}) = ${skip}. Use it: x(${i + 1},${t - a[i]}) = ${take}. One 1 is enough, so x(${i},${t}) = ${e.value}.`;
          },
          walk: e => {
            const [i, t] = e.from;
            return e.take ? `x(${i + 1},${t}) = 0, so ${a[i]} is used; the target left is ${t - a[i]}.` : `x(${i + 1},${t}) = 1: ${a[i]} is not needed.`;
          },
          done: () => `The numbers used: ${answerOf(events)} = ${target}.`,
        },
        key: {base: sel, cell: sel, walk: sel, done: sel},
        slow: {base: slow, cell: slow, walk: slow, done: slow},
      };
    },
  });
}
