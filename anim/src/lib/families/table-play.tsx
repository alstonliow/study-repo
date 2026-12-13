import {type ThreadGenerator, all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats} from '../beats';
import {DUR} from '../motion.ts';
import type {Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {VarsPanel} from '../widgets';
import type {TableView} from './table';
import type {Key, TableEvent} from './table-events.ts';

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

export function* playTable(S: TableStage, events: TableEvent[], beats: Beats<TableEvent, TableCtx>): ThreadGenerator {
  const {table: tb, vars} = S;
  const ctx: TableCtx = {vars: {}};
  const B = beatsOf(beats, S.code, S.cap, ctx);
  for (const e of events) {
    if (e.t === 'var') {
      ctx.vars[e.name] = e.value;
      if (vars) yield* vars.set(e.name, e.value);
      continue;
    }
    const title = ({base: 'Base cases', cell: 'Cell', order: 'Fill order', trace: 'Traceback', done: 'Done'} as const)[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'base':
        yield* all(...e.cells.map(c => tb.set(c, e.value, tb.T.ink)));
        break;
      case 'cell':
        yield* tb.compute(e.at, e.value, e.from, e.expr);
        break;
      case 'order':
        yield* tb.order(e.cells);
        break;
      case 'trace':
        yield* tb.traceback(e.path);
        break;
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
