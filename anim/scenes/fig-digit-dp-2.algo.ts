// note-source: e3db1a46
// Digit DP (notes/cs/dp-intervals-trees-subsets/digit-dp, exm-digit-dp-1): the calls Count(i, t, p) for N = 25 and the property "no two equal adjacent
// digits", as a call tree. A call scans the digits c = 0..u on a strip; the digits that pass lead to Count(i+1, ...); at i = L it returns 1.
import {defineAlgorithm} from '../src/lib/algo.ts';

export type DigitEvent =
  | {t: 'call'; id: string; parent?: string; via?: number; i: number; tight: boolean; prev: number | null; label: string}
  | {t: 'scan'; id: string; u: number; prev: number | null; ok: number[]} // the strip: digits above u are out, the digit p is rejected, the rest pass
  | {t: 'return'; id: string; value: number}
  | {t: 'done'};

export interface Input {
  n: string;
}

export const example: Input = {n: '25'};

export const pLabel = (p: number | null) => (p === null ? '–' : String(p));

export default defineAlgorithm<Input, DigitEvent, number>({
  example,
  *run({n}) {
    const L = n.length;
    const memo = new Map<string, number>();
    let count = 0;
    // A call at the last digit does not draw its calls: the passing digits are the leaves, each worth 1 (the scan's `ok`).
    function* Count(i: number, tight: boolean, prev: number | null, parent: string | undefined, via: number | undefined): Generator<DigitEvent, number, void> {
      const id = `c${count++}`;
      yield {t: 'call', id, parent, via, i, tight, prev, label: `(${i},${tight ? 'T' : 'F'},${pLabel(prev)})`};
      const key = `${i},${tight},${prev}`;
      let r = 0;
      if (memo.has(key)) r = memo.get(key)!;
      else {
        const u = tight ? Number(n[i]) : 9;
        const ok = Array.from({length: u + 1}, (_, c) => c).filter(c => c !== prev);
        yield {t: 'scan', id, u, prev, ok};
        for (const c of ok) {
          const p2 = prev === null && c === 0 ? null : c;
          if (i + 1 === L) r += 1;
          else r += yield* Count(i + 1, tight && c === u, p2, id, c);
        }
        memo.set(key, r);
      }
      yield {t: 'return', id, value: r};
      return r;
    }
    const r = yield* Count(0, true, null, undefined, undefined);
    yield {t: 'done'};
    return r;
  },
  reference({n}) {
    let c = 0;
    for (let x = 0; x <= Number(n); x++) if (!/(\d)\1/.test(String(x))) c++;
    return c;
  },
  random: rand => ({n: String(Math.floor(rand() * 400))}),
});
