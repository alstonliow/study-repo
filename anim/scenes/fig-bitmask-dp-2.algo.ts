// note-source: 2ecfed95
// Held-Karp, forward (push) form (notes/cs/dp-intervals-trees-subsets/bitmask-dp): the note's four cities (exm-bitmask-dp-tsp-small).
// The table has one row per subset containing city 0 (rows in the order of the masks 1, 3, 5, ..., 2^n - 1) and one column per
// last city. Every reached cell x(S,v) pushes x(S,v) + d(v,u) to the cell x(S+u,u) of each city u outside S, which keeps the
// smaller value; the tour is read back from the cell that gave the best total.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell} from '../src/lib/families/table-events.ts';

export interface Input {
  d: number[][];
}

export const example: Input = {d: [[0, 2, 9, 10], [1, 0, 6, 4], [15, 7, 0, 8], [6, 3, 12, 0]]};

const INF = Infinity;
/** The row of a mask that contains city 0: masks 1, 3, 5, ... are rows 0, 1, 2, ... */
export const rowOf = (mask: number) => (mask - 1) >> 1;
export const maskOf = (row: number) => 2 * row + 1;

export interface Cand {
  from: Cell;
  d: number;
  x: number;
  total: number;
}
export type HKEvent =
  | {t: 'init'; inf: Cell[]; zero: Cell} // every x(S,v) with v in S is infinite, x({0},0) = 0
  | {t: 'push'; from: Cell; to: Cell; d: number; x: number; total: number; prev: number | null; win: boolean; fast?: boolean; first: boolean}
  | {t: 'answer'; cands: Cand[]; win: number; value: number}
  | {t: 'start'; at: Cell; take: string}
  | {t: 'walk'; from: Cell; to: Cell; take: string; d: number}
  | {t: 'done'};

export default defineAlgorithm<Input, HKEvent, number>({
  example,
  *run({d}) {
    const n = d.length, full = (1 << n) - 1, rows = 1 << (n - 1);
    const x: number[][] = Array.from({length: full + 1}, () => Array(n).fill(INF));
    const pred: number[][] = Array.from({length: full + 1}, () => Array(n).fill(-1));
    x[1][0] = 0;
    const inf: Cell[] = [];
    for (let r = 0; r < rows; r++) for (let v = 0; v < n; v++) if ((maskOf(r) >> v) & 1 && (r || v)) inf.push([r, v]);
    yield {t: 'init', inf, zero: [0, 0]};
    // the first push, the first push that meets a value already there and the first that loses run at full length
    const seen = {fresh: false, replace: false, lose: false};
    for (let S = 1; S <= full; S += 2) {
      let firstOfSource = new Set<number>();
      for (let v = 0; v < n; v++) {
        if (!((S >> v) & 1) || x[S][v] === INF) continue;
        firstOfSource = new Set();
        for (let u = 0; u < n; u++) {
          if ((S >> u) & 1) continue;
          const to = S | (1 << u), total = x[S][v] + d[v][u], prev = x[to][u];
          const win = total < prev;
          if (win) (x[to][u] = total, (pred[to][u] = v));
          const kind = prev === INF ? 'fresh' : win ? 'replace' : 'lose';
          const fast = seen[kind];
          seen[kind] = true;
          yield {t: 'push', from: [rowOf(S), v], to: [rowOf(to), u], d: d[v][u], x: x[S][v], total, prev: prev === INF ? null : prev, win, fast, first: firstOfSource.size === 0};
          firstOfSource.add(u);
        }
      }
    }
    const cands: Cand[] = [];
    for (let v = 1; v < n; v++) cands.push({from: [rowOf(full), v], d: d[v][0], x: x[full][v], total: x[full][v] + d[v][0]});
    let win = 0;
    cands.forEach((c, k) => { if (c.total < cands[win].total) win = k; });
    yield {t: 'answer', cands, win, value: cands[win].total};
    let S = full, v = win + 1;
    yield {t: 'start', at: [rowOf(S), v], take: String(v)};
    while (S !== 1) {
      const u = pred[S][v], to = S ^ (1 << v);
      yield {t: 'walk', from: [rowOf(S), v], to: [rowOf(to), u], take: String(u), d: d[u][v]};
      S = to;
      v = u;
    }
    yield {t: 'done'};
    return cands[win].total;
  },
  reference({d}) {
    const n = d.length;
    let best = INF;
    const go = (last: number, left: number[], cost: number): void => {
      if (!left.length) return void (best = Math.min(best, cost + d[last][0]));
      for (const u of left) go(u, left.filter(w => w !== u), cost + d[last][u]);
    };
    go(0, Array.from({length: n - 1}, (_, k) => k + 1), 0);
    return best;
  },
  random(rand): Input {
    const n = 2 + Math.floor(rand() * 4);
    return {d: Array.from({length: n}, (_, u) => Array.from({length: n}, (_, v) => (u === v ? 0 : 1 + Math.floor(rand() * 15))))};
  },
});
