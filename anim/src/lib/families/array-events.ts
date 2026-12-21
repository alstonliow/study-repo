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
  | {t: 'range'; lo: number; hi: number; tag?: string} // the subarray in play; lo > hi clears; `tag` tells a scene which role it has
  | {t: 'split'; lo: number; mid: number; hi: number}
  | {t: 'merge'; lo: number; mid: number; hi: number; order: number[]} // order[k]: the slot that comes k-th
  | {t: 'take'; from: number; to: number; side?: 'L' | 'R'; tie?: boolean; rest?: boolean} // the value of slot `from` (a level down) rises into slot `to`: one step of a merge; `rest`: the other side is empty, no comparison
  | {t: 'copy'; lo: number; mid: number; hi: number} // the sorted halves are the lists L and R of a merge (no motion: a narration step)
  | {t: 'merged'; lo: number; mid: number; hi: number; values?: Key[]} // a merge is complete: the level below goes
  | {t: 'call'; fn: string; args: Key[]; locals?: [string, Key][]} // a recursive call: a frame on the call stack (the scene gives the stage a `stack`)
  | {t: 'local'; name: string; value: Key} // a local of the top frame
  | {t: 'return'; value?: Key}
  | {t: 'mark'; i: number[]; state: 'idle' | 'frontier' | 'current' | 'update' | 'final' | 'path' | 'dim' | 'reject'} // cells take a state (no step)
  | {t: 'pick'; i: number; name?: string; lift?: boolean} // a slot is chosen (a pivot, a random index): its cell lights and the pointer `name` goes there
  | {t: 'bucket'; i: number; b: number}
  | {t: 'sorttray'; b: number; order: number[]} // bucket b is sorted in place: order[k] = the old place (from the bottom) of the item that ends k-th
  | {t: 'gather'}
  | {t: 'pointer'; name: string; i: number | null; on?: 'out' | 'top'} // null hides it; `on` puts it under the second row ('out') or over the first ('top', for a pointer added on the 'above' side)
  | {t: 'out'; i: number; value: Key; from?: number} // slot i of the second row (the scene's `out`) gets a value, flying in from slot `from` of the first row
  | {t: 'outmark'; i: number[]; state: 'idle' | 'frontier' | 'current' | 'update' | 'final' | 'path' | 'dim' | 'reject'} // cells of the second row take a state (no step)
  | {t: 'var'; name: string; value: Key}
  | {t: 'final'; i: number[]} // in place for good
  | {t: 'done'; values: Key[]};
