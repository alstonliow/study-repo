// note-source: a7545d36
// Fenwick tree operations (notes/cs/range-queries/fenwick-trees): the example of exm-fenwick-tree-1, prefix(7), then add(3, δ)
// with δ = 4 (the animation's own choice).
import {defineAlgorithm} from '../src/lib/algo.ts';

export interface Input {
  a: number[]; // a_1..a_n
  q: number; // prefix(q)
  at: number; // add(at, delta)
  delta: number;
}
export interface Result {
  prefix: number;
  T: number[]; // after the add
}

export type FenEvent =
  | {t: 'build'; a: number[]; T: number[]}
  | {t: 'call'; op: 'prefix' | 'add'; i: number; delta?: number}
  | {t: 'init'}
  | {t: 'test'; op: 'prefix' | 'add'; i: number; go: boolean}
  | {t: 'take'; i: number; low: number; next: number; value: number; s: number} // s ← s + T[i]; i ← i − low(i)
  | {t: 'bump'; i: number; low: number; next: number; old: number; value: number} // T[i] ← T[i] + δ; i ← i + low(i)
  | {t: 'return'; s: number}
  | {t: 'done'};

export const example: Input = {a: [5, 2, 9, -3, 5, 20, 10, -8], q: 7, at: 3, delta: 4};

const low = (i: number) => i & -i;
/** T from the definition: T[i] is the sum of the block of length low(i) ending at i. */
export const fenwick = (a: number[]) => a.map((_, k) => a.slice(k + 1 - low(k + 1), k + 1).reduce((s, x) => s + x, 0));

export default defineAlgorithm<Input, FenEvent, Result>({
  example,
  *run({a, q, at, delta}) {
    const n = a.length;
    const T = [0, ...fenwick(a)]; // 1-based
    yield {t: 'build', a: [...a], T: T.slice(1)};
    let i = q, s = 0;
    yield {t: 'call', op: 'prefix', i};
    yield {t: 'init'};
    for (;;) {
      yield {t: 'test', op: 'prefix', i, go: i > 0};
      if (i <= 0) break;
      const l = low(i);
      s += T[i];
      yield {t: 'take', i, low: l, next: i - l, value: T[i], s};
      i -= l;
    }
    yield {t: 'return', s};
    const prefix = s;
    i = at;
    yield {t: 'call', op: 'add', i, delta};
    for (;;) {
      yield {t: 'test', op: 'add', i, go: i <= n};
      if (i > n) break;
      const l = low(i), old = T[i];
      T[i] += delta;
      yield {t: 'bump', i, low: l, next: i + l, old, value: T[i]};
      i += l;
    }
    yield {t: 'done'};
    return {prefix, T: T.slice(1)};
  },
  reference({a, q, at, delta}) {
    const b = [...a];
    b[at - 1] += delta;
    return {prefix: a.slice(0, q).reduce((x, y) => x + y, 0), T: fenwick(b)};
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 16);
    return {a: Array.from({length: n}, () => Math.floor(rand() * 30) - 9), q: 1 + Math.floor(rand() * n), at: 1 + Math.floor(rand() * n),
            delta: Math.floor(rand() * 20) - 9};
  },
});
