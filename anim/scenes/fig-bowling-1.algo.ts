// note-source: 4ba9041a
// Bowling (notes/cs/algorithm-design/bowling): the suffix table B(i) of the note's pins 3,-2,4,4,-1,2, filled from
// the last pin: pin i is skipped, hit alone, or hit together with pin i+1. Then the best throws are read back from B(0)
// (the heaviest path of the subproblem DAG). Table row 1 is B; column n is the base B(n) = 0.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  v: number[];
}

export const example: Input = {v: [3, -2, 4, 4, -1, 2]};

export default defineAlgorithm<Input, TableEvent, number>({
  example,
  *run({v}) {
    const n = v.length;
    const B = Array(n + 2).fill(0);
    yield {t: 'base', cells: [[1, n]], value: 0};
    const seen = {skip: false, alone: false, pair: false};
    const choice: ('skip' | 'alone' | 'pair')[] = [];
    for (let i = n - 1; i >= 0; i--) {
      const opt = [B[i + 1], v[i] + B[i + 1]];
      if (i + 1 < n) opt.push(v[i] * v[i + 1] + B[i + 2]);
      B[i] = Math.max(...opt);
      const kind = (['skip', 'alone', 'pair'] as const)[opt.indexOf(B[i])];
      choice[i] = kind;
      const fast = seen[kind] && i !== 0;
      seen[kind] = true;
      const from = opt.length === 3 ? [[1, i + 1], [1, i + 1], [1, i + 2]] : [[1, i + 1], [1, i + 1]];
      yield {t: 'cell', at: [1, i], value: B[i], from: from as [number, number][], expr: `max(${opt.join(', ')}) = ${B[i]}`, fast, labels: {col: i}};
    }
    let i = 0, score = 0, first = true;
    while (i < n) {
      const k = choice[i];
      const gain = k === 'skip' ? 0 : k === 'alone' ? v[i] : v[i] * v[i + 1];
      const step = k === 'pair' ? 2 : 1;
      yield {t: 'walk', from: [1, i], to: [1, i + step], take: `${first ? '' : ' + '}${gain}`};
      first = false;
      score += gain;
      i += step;
    }
    yield {t: 'done'};
    if (score !== B[0]) throw new Error('the throws read back do not score B(0)');
    return B[0];
  },
  reference({v}) {
    // the heaviest path of the DAG: straight edge i -> i+1 worth max(v_i, 0), edge i -> i+2 worth v_i v_{i+1}
    const n = v.length;
    const best = Array(n + 1).fill(-Infinity);
    best[0] = 0;
    for (let i = 0; i < n; i++) {
      best[i + 1] = Math.max(best[i + 1], best[i] + Math.max(v[i], 0));
      if (i + 2 <= n) best[i + 2] = Math.max(best[i + 2], best[i] + v[i] * v[i + 1]);
    }
    return best[n];
  },
  random(rand) {
    return {v: Array.from({length: 1 + Math.floor(rand() * 8)}, () => Math.floor(rand() * 11) - 5)};
  },
});
