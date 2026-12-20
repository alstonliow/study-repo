// note-source: 3da328f6
// Hire-assistant (notes/cs/algorithms/hiring-problem): candidates with ranks, the first order of exm-hiring-counts is not used, the third is.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {ArrayEvent} from '../src/lib/families/array-events.ts';

/** The third order of exm-hiring-counts (rank 10 is the best). */
export const example: number[] = [5, 2, 1, 8, 4, 7, 10, 9, 3, 6];

export default defineAlgorithm<number[], ArrayEvent, number>({
  example,
  *run(R) {
    let best = -1, hires = 0;
    yield {t: 'var', name: 'hires', value: 0};
    for (let i = 0; i < R.length; i++) {
      yield {t: 'pointer', name: 'i', i};
      if (best < 0) {
        yield {t: 'mark', i: [i], state: 'final'};
        best = i;
        hires++;
        yield {t: 'var', name: 'hires', value: hires};
        yield {t: 'var', name: 'best', value: R[best]};
        continue;
      }
      const better = R[i] > R[best];
      yield {t: 'compare', i, j: best, op: '>', result: better};
      if (better) {
        yield {t: 'mark', i: [best], state: 'idle'};
        yield {t: 'mark', i: [i], state: 'final'};
        best = i;
        hires++;
        yield {t: 'var', name: 'hires', value: hires};
        yield {t: 'var', name: 'best', value: R[best]};
      }
    }
    yield {t: 'pointer', name: 'i', i: null};
    yield {t: 'done', values: [...R]};
    return hires;
  },
  reference(R) {
    let m = -Infinity, h = 0;
    for (const r of R) if (r > m) (m = r), h++;
    return h;
  },
  random(rand) {
    const n = 2 + Math.floor(rand() * 9);
    return Array.from({length: n}, (_, i) => i + 1).sort(() => rand() - 0.5);
  },
});
