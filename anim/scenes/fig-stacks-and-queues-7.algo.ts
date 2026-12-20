// note-source: dd40700f
// Next greater-or-equal element with a monotonic stack, on the temperatures of the note's figure.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {MonoEvent} from '../src/lib/families/seq-events.ts';

export const example = {A: [73, 74, 75, 71, 69, 72, 76, 73]};

export default defineAlgorithm<typeof example, MonoEvent, (number | null)[]>({
  example,
  *run({A}) {
    const next: (number | null)[] = A.map((): number | null => null);
    const S: number[] = [];
    yield {t: 'init'};
    for (let i = 1; i <= A.length; i++) {
      yield {t: 'visit', i};
      for (;;) {
        const top = S.length ? S[S.length - 1] : 0;
        const yes = top > 0 && A[top - 1] <= A[i - 1];
        yield {t: 'test', j: top, i, yes};
        if (!yes) break;
        S.pop();
        next[top - 1] = i;
        yield {t: 'pop', j: top, i, end: 'back'};
      }
      S.push(i);
      yield {t: 'push', i};
    }
    for (const j of S) yield {t: 'none', j};
    yield {t: 'done'};
    return next;
  },
  reference: ({A}) => A.map((a, j) => {
    const i = A.findIndex((b, k) => k > j && b >= a);
    return i < 0 ? null : i + 1;
  }),
  random: rand => ({A: Array.from({length: 4 + Math.floor(rand() * 5)}, () => 60 + Math.floor(rand() * 20))}),
});
