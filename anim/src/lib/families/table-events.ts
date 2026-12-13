/**
 * Events of the table family (meta/SPEC.md §18.4 item 5): dynamic programming
 * over a 1D or 2D table, and matrices. A cell is [row, column], 0-based; a 1D
 * table has one row. Plain TS (no rendering imports).
 */
export type Key = number | string;
export type Cell = [number, number];

export type TableEvent =
  | {t: 'base'; cells: Cell[]; value: Key} // base cases, all at once
  | {t: 'cell'; at: Cell; value: Key; from: Cell[]; expr?: string} // computed from the cells it uses
  | {t: 'order'; cells: Cell[]} // the fill order, shown once
  | {t: 'trace'; path: Cell[]} // reading the answer back
  | {t: 'var'; name: string; value: Key}
  | {t: 'done'};
