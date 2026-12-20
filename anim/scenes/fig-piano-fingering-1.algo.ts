// note-source: 7b47d204
// Piano fingering (notes/cs/algorithm-design/piano-fingering): the suffix table x(i,f) for n = 4 notes and F = 3 fingers,
// filled from the last note back, each cell guessing the finger of the next note; then the cheapest fingering read forward.
// The note's figure (fig-more-dynamic-programs-4) gives the subproblem DAG but no costs ("the note gives no particular d"),
// so the difficulties below are animation-only numbers (owner decision pending, see the report): chosen so that the lightest
// path is the one the figure highlights, fingers 2, 1, 3, 2, and so that no cell has a tie between its three guesses.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell} from '../src/lib/families/table-events.ts';

/** d[i][f][g]: difficulty of moving from note i played with finger f + 1 to note i + 1 played with finger g + 1. */
export interface Input {
  d: number[][][];
}

export const example: Input = {
  d: [
    [[6, 7, 7], [1, 3, 6], [5, 7, 1]],
    [[2, 5, 1], [2, 2, 6], [2, 3, 4]],
    [[2, 5, 7], [7, 7, 6], [3, 1, 4]],
  ],
};

export interface Cand {
  from: Cell; // x(i+1, g): row g - 1, column i + 1
  d: number;
  x: number;
  total: number;
}
export type PianoEvent =
  | {t: 'base'; cells: Cell[]; value: number}
  | {t: 'cell'; at: Cell; value: number; cands: Cand[]; win: number; fast?: boolean}
  | {t: 'answer'; cands: {from: Cell; total: number}[]; win: number; value: number}
  | {t: 'start'; at: Cell; take: string}
  | {t: 'walk'; from: Cell; to: Cell; take: string; d: number}
  | {t: 'done'};

export default defineAlgorithm<Input, PianoEvent, number>({
  example,
  *run({d}) {
    const n = d.length + 1, F = d[0].length;
    const x: number[][] = Array.from({length: n}, () => Array(F).fill(0));
    const pick: number[][] = Array.from({length: n}, () => Array(F).fill(0)); // the finger chosen for the next note
    yield {t: 'base', cells: Array.from({length: F}, (_, f): Cell => [f, n - 1]), value: 0};
    let first = true;
    for (let i = n - 2; i >= 0; i--) {
      for (let f = 0; f < F; f++) {
        const cands: Cand[] = Array.from({length: F}, (_, g) => ({from: [g, i + 1] as Cell, d: d[i][f][g], x: x[i + 1][g], total: d[i][f][g] + x[i + 1][g]}));
        let win = 0;
        cands.forEach((c, g) => { if (c.total < cands[win].total) win = g; });
        x[i][f] = cands[win].total;
        pick[i][f] = win;
        yield {t: 'cell', at: [f, i], value: x[i][f], cands, win, fast: !first};
        first = false;
      }
    }
    let best = 0;
    for (let f = 1; f < F; f++) if (x[0][f] < x[0][best]) best = f;
    yield {t: 'answer', cands: Array.from({length: F}, (_, f) => ({from: [f, 0] as Cell, total: x[0][f]})), win: best, value: x[0][best]};
    let f = best;
    yield {t: 'start', at: [f, 0], take: String(f + 1)};
    for (let i = 0; i < n - 1; i++) {
      const g = pick[i][f];
      yield {t: 'walk', from: [f, i], to: [g, i + 1], take: String(g + 1), d: d[i][f][g]};
      f = g;
    }
    yield {t: 'done'};
    return x[0][best];
  },
  reference({d}) {
    const n = d.length + 1, F = d[0].length;
    let best = Infinity;
    const go = (i: number, f: number, cost: number): void => {
      if (i === n - 1) return void (best = Math.min(best, cost));
      for (let g = 0; g < F; g++) go(i + 1, g, cost + d[i][f][g]);
    };
    for (let f = 0; f < F; f++) go(0, f, 0);
    return best;
  },
  random(rand): Input {
    const n = 2 + Math.floor(rand() * 4), F = 2 + Math.floor(rand() * 3);
    const m = () => Array.from({length: F}, () => Array.from({length: F}, () => 1 + Math.floor(rand() * 9)));
    return {d: Array.from({length: n - 1}, m)};
  },
});
