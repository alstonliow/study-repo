/**
 * Events of the dcrange family (meta/SPEC.md §18.4 item 5, round 8): the recursion of divide-and-conquer DP optimisation as intervals with
 * ranges. A call solves the indices [l, r] knowing that the best split lies in [lo, hi]; it scans the middle index m over a part of
 * that range, and hands the best split down as a bound. Plain TS (no rendering imports).
 */
export type DcEvent =
  | {t: 'init'; n: number; first: number; layer: number} // indices first..n are computed; `layer` is j
  | {t: 'call'; id: string; parent?: string; side?: 'left' | 'right'; depth: number; l: number; r: number; lo: number; hi: number}
  | {t: 'scan'; id: string; m: number; from: number; to: number; cands: {p: number; sum: number}[]; best: number} // p over from..to, the best of them
  | {t: 'fill'; id: string; m: number; value: number; opt: number} // f_j(m) and its split
  | {t: 'done'; f: Record<number, number>; opt: Record<number, number>; scanned: number; plain: number};

/** The splits scanned in all and what the plain recurrence scans, for the narration. */
export const plainScans = (first: number, n: number) => {
  let s = 0;
  for (let i = first; i <= n; i++) s += i - (first - 1);
  return s;
};
