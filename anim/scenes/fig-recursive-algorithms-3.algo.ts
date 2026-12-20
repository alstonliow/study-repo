// note-source: 0940934c
// Fibonacci with a memo (notes/cs/algorithm-design/recursive-algorithms, algorithm 'Fibonacci with a memo: F(i)'): F(5), the
// input of the call tree in fig-recursive-algorithms-1. The calls go down; a call whose index is already a key of the memo
// returns M[i] at once, the others store their value in the memo as they return.
import {defineAlgorithm} from '../src/lib/algo.ts';

export type MemoEvent =
  | {t: 'call'; i: number; depth: number}
  | {t: 'hit'; i: number; value: number} // i is a key of M: return M[i]
  | {t: 'base'; i: number} // M[i] <- i
  | {t: 'store'; i: number; value: number; a: number; b: number} // M[i] <- F(i-1) + F(i-2)
  | {t: 'return'; i: number; value: number; into?: 'a' | 'b'} // the value goes to the caller's local a (= F(i-1)) or b (= F(i-2))
  | {t: 'done'};

export const example = {n: 5};

/** The call tree of a run: node k has the call's index, its parent and whether it was answered from the memo. */
export interface CallNode {
  id: string;
  i: number;
  parent: string | null;
  hit: boolean;
}

export default defineAlgorithm<{n: number}, MemoEvent, number>({
  example,
  *run({n}) {
    const memo = new Map<number, number>();
    function* F(i: number, depth: number, into?: 'a' | 'b'): Generator<MemoEvent, number, void> {
      yield {t: 'call', i, depth};
      if (memo.has(i)) {
        const value = memo.get(i)!;
        yield {t: 'hit', i, value};
        yield {t: 'return', i, value, into};
        return value;
      }
      if (i <= 1) {
        memo.set(i, i);
        yield {t: 'base', i};
      } else {
        const a = yield* F(i - 1, depth + 1, 'a');
        const b = yield* F(i - 2, depth + 1, 'b');
        memo.set(i, a + b);
        yield {t: 'store', i, value: a + b, a, b};
      }
      const value = memo.get(i)!;
      yield {t: 'return', i, value, into};
      return value;
    }
    const r = yield* F(n, 1);
    yield {t: 'done'};
    return r;
  },
  reference({n}) {
    let a = 0, b = 1;
    for (let k = 0; k < n; k++) [a, b] = [b, a + b];
    return a;
  },
  random: rand => ({n: Math.floor(rand() * 14)}),
});
