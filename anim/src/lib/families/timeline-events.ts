/**
 * Events of the timeline family (meta/SPEC.md §18.4 item 5): intervals on an
 * axis, as in interval scheduling, weighted scheduling and sweeps.
 * Plain TS (no rendering imports).
 */
export interface Interval {
  id: string;
  start: number;
  end: number;
  label?: string; // default: the id
  row?: number; // default: its place in the list given to `show`
}

export type TimelineEvent =
  | {t: 'show'; bars: Interval[]} // every interval, one per row, in the given order
  | {t: 'sort'; order: string[]} // rows rearranged into this order (by finish time, say)
  | {t: 'consider'; id: string}
  | {t: 'accept'; id: string}
  | {t: 'reject'; id: string; by?: string} // `by`: the accepted interval it overlaps
  | {t: 'sweep'; at: number} // the sweep line moves to `at`
  | {t: 'var'; name: string; value: number | string}
  | {t: 'done'};
