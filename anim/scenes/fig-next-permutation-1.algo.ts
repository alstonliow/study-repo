// note-source: 11a18b58
// Next permutation (notes/cs/algorithm-patterns/next-permutation): the arrangement 13542 of the note's figure.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

export const example: number[] = [1, 3, 5, 4, 2];

export default defineAlgorithm<number[], ArrayEvent, number[]>({
  example,
  *run(input) {
    const A = [...input];
    const n = A.length;
    let i = n - 2;
    yield {t: 'pointer', name: 'i', i: Math.max(i, 0)};
    while (i >= 0) {
      const ge = A[i] >= A[i + 1];
      yield {t: 'compare', i, j: i + 1, op: '≥', result: ge};
      if (!ge) break;
      i--;
      if (i >= 0) yield {t: 'pointer', name: 'i', i};
    }
    if (i >= 0) {
      let j = n - 1;
      yield {t: 'pointer', name: 'j', i: j};
      while (true) {
        const le = A[j] <= A[i];
        yield {t: 'compare', i: j, j: i, op: '≤', result: le};
        if (!le) break;
        j--;
        yield {t: 'pointer', name: 'j', i: j};
      }
      yield {t: 'swap', i, j};
      [A[i], A[j]] = [A[j], A[i]];
    }
    let lo = i + 1, hi = n - 1;
    if (lo < hi) yield {t: 'range', lo, hi};
    while (lo < hi) {
      yield {t: 'swap', i: lo, j: hi};
      [A[lo], A[hi]] = [A[hi], A[lo]];
      lo++;
      hi--;
    }
    yield {t: 'range', lo: 1, hi: 0};
    yield {t: 'done', values: [...A]};
    return A;
  },
  reference(A) {
    const perms = new Set<string>();
    const go = (rest: number[], acc: number[]) => {
      if (!rest.length) perms.add(acc.join());
      rest.forEach((v, k) => go([...rest.slice(0, k), ...rest.slice(k + 1)], [...acc, v]));
    };
    go(A, []);
    const all = [...perms].map(s => s.split(',').map(Number)).sort((p, q) => {
      for (let k = 0; k < p.length; k++) if (p[k] !== q[k]) return p[k] - q[k];
      return 0;
    });
    const at = all.findIndex(p => p.join() === A.join());
    return all[(at + 1) % all.length];
  },
  random: rand => Array.from({length: 2 + Math.floor(rand() * 5)}, () => Math.floor(rand() * 5)),
});
