import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {VarsPanel} from '../widgets';
import type {TableView} from './table';
import type {Cell, Key, TableEvent} from './table-events.ts';

/** Default choreography of the table family (meta/SPEC.md §18.2 item 3). */
export interface TableCtx {
  vars: Record<string, Key>;
}
export interface TableStage {
  table: TableView;
  code?: Pseudocode;
  cap?: Caption;
  vars?: VarsPanel;
}

const at = (c: Cell) => `(${c[0]}, ${c[1]})`;

/** Default narration of the table family, from the events (scenes override it per event). */
export const SAY: PerEvent<TableEvent, TableCtx, string> = {
  base: e => `Base case${e.cells.length > 1 ? 's' : ''}: ${e.value}.`,
  cell: e => `Cell ${at(e.at)} = ${e.value}${e.expr ? `, ${e.expr}` : ''}, from ${e.from.map(at).join(' and ') || 'nothing'}.`,
  order: () => 'The fill order: every cell after the cells it uses.',
  trace: () => 'Read the answer back from the last cell.',
  walk: e => `Step from ${at(e.from)} to ${at(e.to)}${e.take ? `, taking ${e.take}` : ''}.`,
  done: () => 'Done.',
};

export function* playTable(S: TableStage, events: TableEvent[], beats: Beats<TableEvent, TableCtx>): ThreadGenerator {
  const {table: tb, vars} = S;
  const ctx: TableCtx = {vars: {}};
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  let used: Cell[] = [];
  for (const e of events) {
    if (e.t === 'var') {
      ctx.vars[e.name] = e.value;
      if (vars) yield* vars.set(e.name, e.value);
      continue;
    }
    const title = ({base: 'Base cases', cell: 'Cell', walk: 'Traceback step', order: 'Fill order', trace: 'Traceback', done: 'Done'} as const)[e.t];
    B.step(e, title);
    // the last cell's arrows and the cells it used stay up until another kind of event
    const tidy = e.t !== 'cell' && used.length ? all(tb.clear(), tb.setCell(used, 'idle')) : undefined;
    if (e.t !== 'cell') used = [];
    yield* all(B.focus(e), B.say(e), tidy);
    switch (e.t) {
      case 'base':
        yield* all(...e.cells.map((c, k) => tb.set(c, e.values?.[k] ?? e.value, tb.T.ink)));
        break;
      case 'cell':
        yield* tb.compute(e.at, e.value, e.from, e.expr, used, {fast: e.fast, labels: e.labels, plus: e.plus});
        used = e.from;
        break;
      case 'walk':
        yield* tb.walk(e.from, e.to, e.take);
        break;
      case 'order':
        yield* tb.order(e.cells);
        break;
      case 'trace':
        yield* tb.traceback(e.path);
        break;
      case 'done':
        yield* tb.release();
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
