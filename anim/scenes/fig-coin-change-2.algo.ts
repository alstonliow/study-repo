// note-source: 40d3c918
// Fewest coins (notes/cs/algorithm-design/coin-change): the table m(s) for the note's example exm-coin-change-1, coins 1, 3, 4
// and the target 6, filled from 0 up, then the walk back from 6 that reads one best set of coins off.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  coins: number[];
  x: number;
}

export const example: Input = {coins: [1, 3, 4], x: 6};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({coins, x}) {
    const m: number[] = [0];
    yield {t: 'base', cells: [[0, 0]], value: 0};
    // the first cell of each kind (by how many coins fit) runs at full length, the rest is routine
    const seen = new Set<string>();
    for (let s = 1; s <= x; s++) {
      const fit = coins.filter(c => c <= s);
      const best = Math.min(...fit.map(c => m[s - c]));
      m[s] = fit.length ? 1 + best : Infinity;
      const kind = `${fit.length}`;
      const fast = seen.has(kind) && s !== x;
      seen.add(kind);
      if (!fit.length) yield {t: 'cell', at: [0, s], value: '∞', from: [], expr: 'no coin fits', fast};
      else yield {t: 'cell', at: [0, s], value: m[s], from: fit.map((c): [number, number] => [0, s - c]), expr: `1 + min(${fit.map(c => m[s - c]).join(', ')}) = ${m[s]}`, fast};
    }
    let s = x, used = 0;
    if (Number.isFinite(m[x])) {
      while (s > 0) {
        const c = coins.find(c => c <= s && m[s] === 1 + m[s - c])!;
        yield {t: 'walk', from: [0, s], to: [0, s - c], take: String(c)};
        s -= c, used++;
      }
      if (used !== m[x]) throw new Error('the walk did not use m(x) coins');
    }
    yield {t: 'done'};
    return m[x];
  },
  reference({coins, x}) {
    // breadth-first search over sums, the other direction from the table
    const dist = new Map<number, number>([[0, 0]]);
    let level = [0];
    for (let d = 1; level.length; d++) {
      const next: number[] = [];
      for (const v of level) for (const c of coins) if (v + c <= x && !dist.has(v + c)) (dist.set(v + c, d), next.push(v + c));
      level = next;
    }
    return dist.get(x) ?? Infinity;
  },
  random(rand) {
    const coins = [...new Set(Array.from({length: 1 + Math.floor(rand() * 3)}, () => 1 + Math.floor(rand() * 5)))];
    return {coins, x: Math.floor(rand() * 13)};
  },
});
