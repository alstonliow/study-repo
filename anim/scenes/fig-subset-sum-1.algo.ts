// note-source: f932f0c9
// Subset sum (notes/cs/algorithm-design/subset-sum): the table x(i,t) for the note's example 2, 5, 9, 14 and target 16
// (1 = yes, 0 = no), filled from the base row up, then the walk from (0,T) that reads off which numbers are used.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  a: number[];
  T: number;
}

export const example: Input = {a: [2, 5, 9, 14], T: 16};

export default defineAlgorithm<Input, TableEvent, boolean>({
  example,
  *run({a, T}) {
    const n = a.length;
    const x: number[][] = Array.from({length: n + 1}, () => Array(T + 1).fill(0));
    x[n][0] = 1;
    yield {t: 'base', cells: [[n, 0]], value: 1};
    if (T > 0) yield {t: 'base', cells: Array.from({length: T}, (_, k): Cell => [n, k + 1]), value: 0};
    // the first cell of each kind runs at full length, the rest is routine
    const seen = {copy: false, skip: false, take: false, no: false};
    for (let i = n - 1; i >= 0; i--) {
      for (let t = 0; t <= T; t++) {
        const skip = x[i + 1][t], take = t >= a[i] ? x[i + 1][t - a[i]] : 0;
        x[i][t] = skip || take ? 1 : 0;
        const kind = t < a[i] ? 'copy' : skip ? 'skip' : take ? 'take' : 'no';
        const fast = seen[kind] && !(i === 0 && t === T);
        seen[kind] = true;
        const from: Cell[] = t >= a[i] ? [[i + 1, t], [i + 1, t - a[i]]] : [[i + 1, t]];
        const expr = t < a[i] ? `${t} < ${a[i]}: copy ${skip}` : `${skip} or ${take} = ${x[i][t]}`;
        yield {t: 'cell', at: [i, t], value: x[i][t], from, expr, fast, labels: {row: i, col: t, hit: kind === 'take'}};
      }
    }
    if (x[0][T]) {
      let t = T, sum = 0, used = 0;
      for (let i = 0; i < n; i++) {
        if (x[i + 1][t]) yield {t: 'walk', from: [i, t], to: [i + 1, t]};
        else {
          yield {t: 'walk', from: [i, t], to: [i + 1, t - a[i]], take: `${used ? '+' : ''}${a[i]}`};
          t -= a[i], sum += a[i], used++;
        }
      }
      if (sum !== T) throw new Error('the walk did not read off a subset with sum T');
    }
    yield {t: 'done'};
    return x[0][T] === 1;
  },
  reference({a, T}) {
    const reach = new Set([0]);
    for (const v of a) for (const s of [...reach]) if (s + v <= T) reach.add(s + v);
    return reach.has(T);
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 5);
    return {a: Array.from({length: n}, () => 1 + Math.floor(rand() * 9)), T: Math.floor(rand() * 16)};
  },
});
