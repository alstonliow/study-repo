/**
 * Events of the array family (meta/SPEC.md §18.4 item 5): sorting, searching,
 * partitioning, two pointers, prefix sums. Slots are 0-based; scenes show
 * the note's indexing through the view's `indices` option.
 * Plain TS (no rendering imports): algorithms yield these under node.
 */
export type Key = number | string;

export type ArrayEvent =
  | {t: 'compare'; i: number; j: number; op: '<' | '≤' | '>' | '≥' | '=' | '≠'; result: boolean} // a[i] op a[j]
  | {t: 'probe'; i: number; key: Key; op: '<' | '≤' | '>' | '≥' | '=' | '≠'; result: boolean} // a[i] op key (search)
  | {t: 'swap'; i: number; j: number}
  | {t: 'write'; i: number; value: Key; from?: number} // a[i] ← value, copied from slot `from` if given
  | {t: 'shift'; from: number; to: number} // a[to] ← a[from], leaving a hole
  | {t: 'lift'; i: number} // the value of a[i] held aside (insertion sort's key)
  | {t: 'drop'; i: number} // the held value written to a[i]
  | {t: 'range'; lo: number; hi: number} // the subarray in play; lo > hi clears
  | {t: 'split'; lo: number; mid: number; hi: number}
  | {t: 'merge'; lo: number; mid: number; hi: number; order: number[]} // order[k]: the slot that comes k-th
  | {t: 'bucket'; i: number; b: number}
  | {t: 'gather'}
  | {t: 'pointer'; name: string; i: number | null} // null hides it
  | {t: 'var'; name: string; value: Key}
  | {t: 'final'; i: number[]} // in place for good
  | {t: 'done'; values: Key[]};
