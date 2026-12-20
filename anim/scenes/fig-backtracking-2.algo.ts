// note-source: 0b8b8b51
// Backtracking (notes/cs/algorithm-patterns/backtracking, algorithm 'Backtracking'): the subsets of {1, 2, 3}, the state-space tree of
// fig-backtracking-1. A candidate x has one choice per item, in or out; Extend(x) tries `in` then `out`, the pruning test always
// passes here, and a complete x (all three items decided) is reported. The example never prunes (accepted: the figure's tree has
// no dead ends).
import {defineAlgorithm} from '../src/lib/algo.ts';

export interface Input {
  items: number[];
}
export const example: Input = {items: [1, 2, 3]};

export type Choice = 'in' | 'out';

export type BtEvent =
  | {t: 'call'; id: string; set: string; depth: number} // Extend(x) is called; id is the choices so far (i/o per item), set the subset x stands for
  | {t: 'complete'; id: string; set: string} // x is complete: reported
  | {t: 'choose'; id: string; c: Choice; item: number} // append c to x: node `id` (the child) appears
  | {t: 'test'; id: string} // the pruning test passes on x
  | {t: 'undo'; id: string; c: Choice} // remove c from x
  | {t: 'return'; id: string}
  | {t: 'done'; found: string[]};

const show = (items: number[], id: string) => `{${items.filter((_, k) => id[k] === 'i').join(',')}}`;

export default defineAlgorithm<Input, BtEvent, string[]>({
  example,
  *run({items}) {
    const found: string[] = [];
    function* extend(id: string): Generator<BtEvent, void, void> {
      yield {t: 'call', id, set: show(items, id), depth: id.length + 1};
      if (id.length === items.length) {
        found.push(show(items, id));
        yield {t: 'complete', id, set: show(items, id)};
        yield {t: 'return', id};
        return;
      }
      for (const c of ['in', 'out'] as const) {
        const child = id + (c === 'in' ? 'i' : 'o');
        yield {t: 'choose', id: child, c, item: items[id.length]};
        yield {t: 'test', id: child};
        yield* extend(child);
        yield {t: 'undo', id: child, c};
      }
      yield {t: 'return', id};
    }
    yield* extend('');
    yield {t: 'done', found};
    return found;
  },
  reference({items}) {
    const out: string[] = [];
    for (let m = 0; m < 1 << items.length; m++) {
      // `in` first: item k is in when bit (n - 1 - k) of the counter, counting down from all-in, is 0
      const id = items.map((_, k) => ((((1 << items.length) - 1 - m) >> (items.length - 1 - k)) & 1 ? 'i' : 'o')).join('');
      out.push(show(items, id));
    }
    return out;
  },
  random(rand) {
    return {items: Array.from({length: 1 + Math.floor(rand() * 4)}, (_, k) => k + 1)};
  },
});
