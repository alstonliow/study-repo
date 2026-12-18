// The events and the run of a "chain" dynamic program over a sequence: item i has a weight w(i), may follow ("sit
// on") some other items j, and x(i) = w(i) + max x(j) over the j it may follow (or w(i) alone); the answer is the
// largest x(i), read back along the chosen successors. Longest increasing subsequence (weights 1) and stacking blocks
// (weights = heights) are both this. Plain TS, no rendering imports (the .algo.ts files of fig-lis-1 and fig-lis-2 use it).
import type {Cell, TableEvent} from '../families/table-events.ts';

export interface Cand {j: number; ok: boolean; sum: number; text: string}
export type ChainEvent =
  | TableEvent
  | {t: 'seq'; rows: string[][]} // the items, shown in the top rows of the table
  | {t: 'item'; i: number; cands: Cand[]; value: number; next: number; fast: boolean; last: boolean} // next: the chosen j, -1 for none
  | {t: 'pick'; i: number; value: number}; // the start of the best chain

export interface ChainSpec {
  n: number;
  weight: (i: number) => number;
  order: number[]; // the order the items are computed in
  cands: (i: number) => number[]; // the items i is compared with, in the order tried
  ok: (i: number, j: number) => boolean;
  why: (i: number, j: number, ok: boolean, sum: number) => string;
  rows: string[][]; // the table's rows above x
  xRow: number; // the row of x(i)
  label: (i: number, first: boolean) => string; // what a walk step adds to the answer line
}

export function* chainRun(s: ChainSpec): Generator<ChainEvent, number, void> {
  const x: number[] = Array(s.n).fill(0), next: number[] = Array(s.n).fill(-1);
  yield {t: 'seq', rows: s.rows};
  const seen = new Set<string>();
  for (const [k, i] of s.order.entries()) {
    let value = s.weight(i), pick = -1;
    const cands: Cand[] = [];
    for (const j of s.cands(i)) {
      const ok = s.ok(i, j), sum = s.weight(i) + x[j];
      cands.push({j, ok, sum, text: s.why(i, j, ok, sum)});
      if (ok && sum > value) (value = sum, (pick = j));
    }
    x[i] = value;
    next[i] = pick;
    const kind = !cands.length ? 'empty' : !cands.some(c => c.ok) ? 'none' : 'compete';
    const last = k === s.order.length - 1;
    const fast = seen.has(kind) && !last && !(kind === 'compete' && !seen.has('beat') && pick >= 0 && cands.filter(c => c.ok).length > 1);
    if (kind === 'compete' && pick >= 0 && cands.filter(c => c.ok).length > 1) seen.add('beat');
    seen.add(kind);
    yield {t: 'item', i, cands, value, next: pick, fast, last};
  }
  const top = Math.max(...x), start = x.indexOf(top);
  yield {t: 'pick', i: start, value: top};
  let sum = 0;
  yield {t: 'walk', from: [s.xRow, start] as Cell, to: [0, start] as Cell, take: s.label(start, true)};
  sum += s.weight(start);
  for (let i = start; next[i] >= 0; i = next[i]) {
    yield {t: 'walk', from: [0, i], to: [0, next[i]], take: s.label(next[i], false)};
    sum += s.weight(next[i]);
  }
  yield {t: 'done'};
  if (sum !== top) throw new Error('the chain read back does not weigh x(start)');
  return top;
}
