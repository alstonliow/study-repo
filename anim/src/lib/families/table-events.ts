/**
 * Events of the table family (meta/SPEC.md §18.4 item 5): dynamic programming
 * over a 1D or 2D table, and matrices. A cell is [row, column], 0-based; a 1D
 * table has one row. Plain TS (no rendering imports).
 */
export type Key = number | string;
export type Cell = [number, number];
/** Header labels lit while a cell is computed (a row label, a column label); `hit` when they match. */
export interface Labels {row?: number; col?: number; hit?: boolean}

export type TableEvent =
  | {t: 'base'; cells: Cell[]; value: Key; values?: Key[]} // base cases, all at once (`values`: one per cell, when they differ; `value` is then the last)
  | {t: 'cell'; at: Cell; value: Key; from: Cell[]; expr?: string; fast?: boolean; labels?: Labels; plus?: number} // computed from the cells it uses
  | {t: 'walk'; from: Cell; to: Cell; take?: string} // one step of a traceback (a marker moves; `take` is a letter that joins the answer)
  | {t: 'order'; cells: Cell[]} // the fill order, shown once
  | {t: 'trace'; path: Cell[]} // reading the answer back
  | {t: 'var'; name: string; value: Key}
  | {t: 'done'};
