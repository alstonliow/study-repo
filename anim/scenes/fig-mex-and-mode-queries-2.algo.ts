// note-source: e7bb174c
// Maximum frequency by counting frequencies of frequencies (notes/cs/range-queries/mex-and-mode-queries, exm-mex-and-mode-queries-2): the operations
// add 1, add 2, add 1, add 1, remove 1, remove 1 on the arrays cnt and freq.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  ops: number[]; // +x: add x, -x: remove x (values 1..V)
  V: number;
}
export const example: Input = {ops: [1, 2, 1, 1, -1, -1], V: 3};

export default defineAlgorithm<Input, TableEvent, number[]>({
  example,
  *run({ops, V}) {
    const cnt = Array<number>(V + 1).fill(0), freq = Array<number>(ops.length + 2).fill(0);
    let m = 0;
    const cells: [number, number][] = [];
    for (let v = 1; v <= V; v++) cells.push([0, v], [1, v]);
    yield {t: 'base', cells, value: 0};
    const out: number[] = [];
    for (const op of ops) {
      const x = Math.abs(op), old = cnt[x];
      if (op > 0) {
        cnt[x]++;
        yield {t: 'cell', at: [0, x], value: cnt[x], from: [], fast: true};
        if (old > 0) {
          freq[old]--;
          yield {t: 'cell', at: [1, old], value: freq[old], from: [[0, x]], fast: true};
        }
        freq[cnt[x]]++;
        yield {t: 'cell', at: [1, cnt[x]], value: freq[cnt[x]], from: [[0, x]], fast: true};
        if (cnt[x] > m) m = cnt[x];
      } else {
        freq[old]--;
        if (old === m && freq[m] === 0) m--;
        cnt[x]--;
        yield {t: 'cell', at: [0, x], value: cnt[x], from: [], fast: true};
        yield {t: 'cell', at: [1, old], value: freq[old], from: [[0, x]], fast: true};
        if (cnt[x] > 0) {
          freq[cnt[x]]++;
          yield {t: 'cell', at: [1, cnt[x]], value: freq[cnt[x]], from: [[0, x]], fast: true};
        }
      }
      yield {t: 'var', name: 'm', value: m};
      out.push(m);
    }
    yield {t: 'done'};
    return out;
  },
  reference({ops, V}) {
    const cnt = Array<number>(V + 1).fill(0);
    return ops.map(op => {
      cnt[Math.abs(op)] += Math.sign(op);
      return Math.max(...cnt);
    });
  },
  random(rand) {
    const V = 1 + Math.floor(rand() * 4);
    const cnt = Array<number>(V + 1).fill(0), ops: number[] = [];
    for (let i = 0; i < 4 + Math.floor(rand() * 8); i++) {
      const x = 1 + Math.floor(rand() * V);
      if (cnt[x] > 0 && rand() < 0.4) (cnt[x]--, ops.push(-x));
      else (cnt[x]++, ops.push(x));
    }
    return {ops, V};
  },
});
