/**
 * The algorithm of a scene (meta/SPEC.md §18.2): a generator that runs it on an
 * input and yields typed events, returning the result. It is the only place the
 * algorithm is implemented for the animation; tests/algorithms.test.ts checks
 * its result against `reference` on the example and on random inputs.
 * Files: scenes/<id>.algo.ts, no rendering imports (it runs under plain node).
 */
import type {InputSpec} from './input.ts';

export interface Algorithm<I, E, R> {
  example: I;
  run(input: I): Generator<E, R, void>;
  reference(input: I): R;
  random?(rand: () => number): I;
  /** Whether a run's result agrees with the reference; default: deep equality. */
  agree?(got: R, want: R): boolean;
  /** The input a reader may give: schema, validator, auto-layout hook (src/lib/input.ts; reserved, no UI yet). */
  input?: InputSpec<I>;
}

export function defineAlgorithm<I, E, R>(a: Algorithm<I, E, R>): Algorithm<I, E, R> {
  return a;
}

/** All events of a run and its result. */
export function collect<E, R>(g: Generator<E, R, void>): {events: E[]; result: R} {
  const events: E[] = [];
  for (;;) {
    const s = g.next();
    if (s.done) return {events, result: s.value as R};
    events.push(s.value as E);
  }
}

/** A small seeded generator (mulberry32) for random test inputs. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const fmt = (x: number) => (x === Infinity ? '∞' : x === -Infinity ? '−∞' : String(x).replace('-', '−'));
