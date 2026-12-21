import {all, waitFor} from '@motion-canvas/core';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {mark} from '../marks';
import {DUR} from '../motion.ts';
import type {ArrayTable, Caption} from '../panels';
import type {Pseudocode} from '../pseudo';
import type {Theme} from '../theme';
import {GraphView} from './graph';
import type {SetBoard} from './sets';
import type {SetEvent} from './sets-events.ts';

/**
 * Default choreography of the sets family (meta/SPEC.md §18.2 item 3): the tree is a graph view, the sets are containers beside its
 * vertices (SetBoard). A scene supplies the pseudocode lines, narration and key frames; `table` receives the answers.
 */
export interface SetsCtx {
  moves: number;
}

export const SAY: PerEvent<SetEvent, SetsCtx, string> = {
  start: e => `S(${e.v}) starts as {${e.colour}}, the colour of ${e.v}.`,
  merge: e => `Merge S(${e.v}) and S(${e.c}): sizes ${e.sizes[0]} and ${e.sizes[1]}.${e.swap ? ' A is the smaller, so the two trade places: A is always the larger.' : ''}`,
  insert: e => (e.fresh ? `${e.x} is new in the larger set: insert it.` : `${e.x} is already in the larger set: nothing to add.`),
  merged: e => `The larger container is now S(${e.v}); the smaller one is discarded.`,
  answer: e => `ans(${e.v}) = |S(${e.v})| = ${e.value}.`,
  done: e => `Done: ${e.total} insertions for ${e.total === 1 ? 'one element' : 'all the elements'}.`,
};

export interface SetsStage {
  T: Theme;
  g: GraphView;
  board: SetBoard;
  code?: Pseudocode;
  cap?: Caption;
  table?: ArrayTable;
  row?: string;
}

export function* playSets(S: SetsStage, events: SetEvent[], beats: Beats<SetEvent, SetsCtx> = {}) {
  const {T, g, board} = S;
  const ctx: SetsCtx = {moves: 0};
  const B = beatsOf(beats, S.code, S.cap, ctx, SAY);
  const stepped = new Set<object>();
  const step = (e: SetEvent, title: string) => {
    stepped.add(e);
    B.step(e, title);
  };
  const key = (e: SetEvent, title: string) => {
    const k = B.key(e, title);
    if (!k && !stepped.has(e)) mark(title, {of: e});
    return k;
  };
  for (const e of events) {
    switch (e.t) {
      case 'start':
        step(e, `S(${e.v}) = {${e.colour}}`);
        yield* all(B.focus(e), B.say(e), g.setNode(e.v, 'current'));
        yield* board.start(e.v, e.colour);
        if (key(e, `S(${e.v}) = {${e.colour}}`)) yield* waitFor(DUR.key);
        break;
      case 'merge':
        step(e, `Merge S(${e.v}), S(${e.c})`);
        yield* all(B.focus(e), B.say(e), g.setEdge(e.v, e.c, 'active'), g.setNode(e.c, 'frontier'));
        yield* board.letters(e.v, e.c, false);
        if (e.swap) {
          yield* board.swap(e.v, e.c);
          yield* waitFor(DUR.quick);
        }
        if (key(e, `Merge S(${e.v}), S(${e.c})`)) yield* waitFor(DUR.key);
        break;
      case 'insert':
        ctx.moves++;
        step(e, `Insert ${e.x}`);
        yield* all(B.focus(e), B.say(e));
        yield* board.insert(e.from, e.into, e.x, e.fresh);
        if (key(e, `Insert ${e.x}`)) yield* waitFor(DUR.key);
        break;
      case 'merged':
        step(e, `Merged into S(${e.v})`);
        yield* all(B.focus(e), B.say(e));
        yield* all(board.merged(e.v, e.c, e.swap), g.setEdge(e.v, e.c, 'tree'), g.setNode(e.c, 'final'));
        if (key(e, `S(${e.v}) after ${e.c}`)) yield* waitFor(DUR.key);
        break;
      case 'answer':
        step(e, `ans(${e.v})`);
        yield* all(B.focus(e), B.say(e), g.setNode(e.v, 'final'), S.table?.set(S.row ?? 'ans', e.v, String(e.value), T.final), g.pulse(e.v, T.final));
        if (key(e, `ans(${e.v}) = ${e.value}`)) yield* waitFor(DUR.key);
        break;
      case 'done':
        yield* all(B.focus(e), B.say(e));
        key(e, 'Done');
        yield* waitFor(DUR.end);
        break;
    }
  }
}
