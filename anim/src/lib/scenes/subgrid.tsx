// The scene body of the subgrid count (notes/cs/numbers-and-counting/subgrid-counting): the grid of colours with its current row lit,
// the heights h and the counts s of that row as two rows of cells, and the stack of columns beside them.
// A popped column leaves the stack; the count of a column is written from the cell it builds on (the stack top, or none).
import type {View2D} from '@motion-canvas/2d';
import {all, waitFor, type ThreadGenerator} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {useFrame, type FrameOptions} from '../frame';
import {ArrayView} from '../families/array';
import {SeqView} from '../families/seq';
import {TableView} from '../families/table';
import {type Box, stack} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {useTheme} from '../theme';
import {Pointers} from '../widgets';

export interface SubgridEvent {t: string}
type Ev =
  | {t: 'row'; i: number; h: number[]}
  | {t: 'visit'; i: number; j: number; reset: boolean}
  | {t: 'pop'; i: number; j: number; by: number; b: number}
  | {t: 'count'; i: number; j: number; p: number; top: boolean; s: number; expr: string; total: number}
  | {t: 'done'; total: number};

export interface SubgridOptions<I extends {c: string[]}> {
  algorithm: Algorithm<I, Ev, unknown>;
  input: I;
  intro: string;
  frame?: FrameOptions;
  beats: (events: Ev[]) => Beats<Ev, {}>;
}

const SAY: PerEvent<Ev, {}, string> = {
  row: e => `Row ${e.i + 1}: the heights are ${e.h.join(', ')}.`,
  visit: e => `Column ${e.j + 1}${e.reset ? ': the colour changes, so the stack starts again here.' : '.'}`,
  pop: e => `h[${e.j + 1}] ≥ h[${e.by + 1}]: column ${e.j + 1} leaves the stack.`,
  count: e => `s[${e.j + 1}] = ${e.expr} = ${e.s}.`,
  done: e => `The total is ${e.total}.`,
};

export function* subgridScene<I extends {c: string[]}>(view: View2D, o: SubgridOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const {c} = o.input;
  const n = c.length, m = c[0].length;
  const F = useFrame(T, view, 'A', {aux: false, vars: true, speed: 0.6, ...o.frame});
  const S = F.L.stage;
  const leftW = 640;
  const left: Box = {...S, w: leftW};
  const right: Box = {...S, x: S.x + leftW + 16, w: S.w - leftW - 16};
  const [gb, hb, sb] = stack(left, [290, 192, 0]);
  const grid = new TableView(T, gb, {rows: n, cols: m, rowLabels: c.map((_, i) => `${i + 1}`), colLabels: Array.from({length: m}, (_, j) => `${j + 1}`), expr: false, maxTier: 1.25});
  const blank = Array.from({length: m}, (): null => null) as unknown as number[];
  const hRow = new ArrayView(T, blank, hb, {indices: 1, room: {above: 8, below: 64}, maxTier: 1, label: 'h'});
  const sRow = new ArrayView(T, blank, sb, {indices: 1, room: {above: 8, below: 8}, maxTier: 1, label: 's'});
  const stk = new SeqView(T, right, {dir: 'up', cap: m, maxTier: 1.25});
  const ptr = new Pointers(T).add('j', T.current);
  F.put('stage', grid.root, hRow.root, sRow.root, stk.root);
  F.root.add(ptr.root);
  F.vars!.declare('total');

  yield* F.enter(grid.appear(), hRow.appear(), sRow.appear(), stk.appear());
  yield* grid.fill(c.map(r => [...r]));
  yield* F.cap.say(o.intro);

  const ctx = {};
  const B = beatsOf(o.beats(events), F.code, F.cap, ctx, SAY);
  const live: number[] = [];
  const cell = (i: number, j: number): [number, number] => [i, j];
  for (const e of events) {
    const title = {row: 'New row', visit: 'Next column', pop: 'Pop', count: 'Count', done: 'Done'}[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'row':
        while (live.length) {
          live.pop();
          yield* stk.pop('back');
        }
        yield* all(grid.setCell(Array.from({length: n * m}, (_, k) => cell(Math.floor(k / m), k % m)), 'idle'), grid.setCell(Array.from({length: m}, (_, j) => cell(e.i, j)), 'frontier'),
                   ...e.h.map((v, j) => hRow.write(j, v)), sRow.setCell(Array.from({length: m}, (_, j) => j), 'dim'), ptr.hide('j'));
        break;
      case 'visit':
        if (e.reset) {
          while (live.length) {
            live.pop();
            yield* stk.pop('back');
          }
        }
        yield* all(ptr.to('j', hRow.below(e.j), `s${e.j}`), grid.setCell(cell(e.i, e.j), 'current'), hRow.setCell(e.j, 'current'));
        break;
      case 'pop':
        live.pop();
        yield* all(hRow.setCell(e.j, 'reject'), stk.pop('back') as unknown as ThreadGenerator);
        yield* hRow.setCell(e.j, 'idle');
        break;
      case 'count':
        live.push(e.j);
        yield* all(sRow.write(e.j, e.s, e.top ? sRow.at(e.p) : hRow.at(e.j)), sRow.setCell(e.j, 'update'), e.top ? sRow.setCell(e.p, 'frontier') : undefined);
        yield* all(stk.push('back', e.j + 1), F.vars!.set('total', e.total) as unknown as ThreadGenerator, sRow.setCell(e.j, 'idle'), e.top ? sRow.setCell(e.p, 'idle') : undefined, grid.setCell(cell(e.i, e.j), 'frontier'), hRow.setCell(e.j, 'idle'));
        break;
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
