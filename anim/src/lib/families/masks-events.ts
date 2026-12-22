/**
 * Events of the masks family (meta/SPEC.md §18.4 item 5, round 8): the 2^n subsets of {0..n-1} as bitmasks on a grid, each with a
 * value, and the transforms that run over them bit by bit (sum over subsets and its inverse). Plain TS (no rendering imports).
 */
export type MaskEvent =
  | {t: 'init'; n: number; values: number[]} // the masks and their starting values
  | {t: 'phase'; sign: 1 | -1} // the zeta transform (+1) or its inverse, the Möbius transform (-1), begins
  | {t: 'round'; bit: number; sign: 1 | -1} // one pass over the masks that contain `bit`
  | {t: 'pair'; mask: number; from: number; old: number; add: number; value: number; sign: 1 | -1; fast?: boolean} // g(mask) += sign * g(from)
  | {t: 'done'; values: number[]};

/** The zeta (sign +1) or Möbius (sign -1) transform of `values` over n bits, as events; returns the result. */
export function* maskRounds(n: number, values: number[], sign: 1 | -1): Generator<MaskEvent, number[], void> {
  const g = [...values];
  yield {t: 'phase', sign};
  for (let b = 0; b < n; b++) {
    yield {t: 'round', bit: b, sign};
    let first = true;
    for (let S = 0; S < 1 << n; S++) {
      if (!(S >> b & 1)) continue;
      const from = S ^ (1 << b), old = g[S];
      g[S] = old + sign * g[from];
      yield {t: 'pair', mask: S, from, old, add: g[from], value: g[S], sign, fast: !first};
      first = false;
    }
  }
  return g;
}

/** A mask written in n binary digits, the highest bit first. */
export const bits = (S: number, n: number) => S.toString(2).padStart(n, '0');
