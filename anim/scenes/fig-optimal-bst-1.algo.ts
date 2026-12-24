// note-source: b7bf92f2
// Optimal binary search tree (notes/cs/dp-intervals-trees-subsets/optimal-bst), the example exm-optimal-bst-misses: five keys and
// six gaps, weights in hundredths. e(i,j) is the least weighted cost of a tree on keys i..j (with the gaps between and
// beside them); an empty range is one gap, e(i,i-1) = q(i-1). Cell [i-1, j] holds e(i,j) (keys and gaps are 1-based in
// the note), so the base values lie on the diagonal. Filled by increasing number of keys, then the tree is read
// back from the best roots R(i,j): a 'node' event per key (root first, then its left and right ranges) and per gap.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {Cell, TableEvent} from '../src/lib/families/table-events.ts';

export interface Input {
  p: number[]; // key weights p_1..p_n
  q: number[]; // gap weights q_0..q_n
}

export const example: Input = {p: [15, 10, 5, 10, 20], q: [5, 10, 5, 5, 5, 10]};

/** A cell with the roots that tie for the least cost. */
export type OCell = Extract<TableEvent, {t: 'cell'}> & {roots: number[]};
/** A node of the tree read back: a key r (a root of the range i..j) or a gap g, hanging under `parent` (a key). */
export interface TreeNode {
  t: 'node';
  kind: 'key' | 'gap';
  index: number;
  range: [number, number]; // i, j of the range it roots (a gap: i, i-1)
  cell: Cell;
  parent?: number;
  side?: 'left' | 'right';
}
export type OEvent = Exclude<TableEvent, {t: 'cell'}> | OCell | TreeNode;

export default defineAlgorithm<Input, OEvent, number>({
  example,
  *run({p, q}) {
    const n = p.length;
    const e: number[][] = Array.from({length: n + 2}, () => Array(n + 2).fill(0));
    const R: number[][] = Array.from({length: n + 2}, () => Array(n + 2).fill(0));
    const W = (i: number, j: number) => {
      let s = q[i - 1];
      for (let k = i; k <= j; k++) s += p[k - 1] + q[k];
      return s;
    };
    for (let i = 1; i <= n + 1; i++) {
      e[i][i - 1] = q[i - 1];
      yield {t: 'base', cells: [[i - 1, i - 1]], value: q[i - 1]};
    }
    const seen = {one: false, many: false, tie: false};
    for (let l = 1; l <= n; l++) {
      for (let i = 1; i + l - 1 <= n; i++) {
        const j = i + l - 1;
        let best = Infinity, root = i;
        const cost: number[] = [];
        for (let r = i; r <= j; r++) {
          cost[r] = e[i][r - 1] + e[r + 1][j];
          if (cost[r] < best) (best = cost[r]), (root = r);
        }
        const roots = [];
        for (let r = i; r <= j; r++) if (cost[r] === best) roots.push(r);
        const w = W(i, j);
        e[i][j] = best + w;
        R[i][j] = root;
        const kind = l === 1 ? 'one' : roots.length > 1 ? 'tie' : 'many';
        const fast = seen[kind] && !(i === 1 && j === n);
        seen[kind] = true;
        yield {
          t: 'cell', at: [i - 1, j], value: e[i][j], from: [[i - 1, root - 1], [root, j]], expr: `${w} + ${best} = ${e[i][j]}`, plus: w, fast,
          labels: {row: i - 1, col: j}, roots,
        };
      }
    }
    // read the tree back, preorder
    function* build(i: number, j: number, parent?: number, side?: 'left' | 'right'): Generator<OEvent, void, void> {
      if (j < i) {
        yield {t: 'node', kind: 'gap', index: j, range: [i, j], cell: [i - 1, i - 1], parent, side};
        return;
      }
      const r = R[i][j];
      yield {t: 'node', kind: 'key', index: r, range: [i, j], cell: [i - 1, j], parent, side};
      yield* build(i, r - 1, r, 'left');
      yield* build(r + 1, j, r, 'right');
    }
    yield* build(1, n);
    yield {t: 'done'};
    return e[1][n];
  },
  reference({p, q}) {
    const n = p.length;
    const memo = new Map<string, number>();
    // cost of the best tree on keys i..j, by trying every root and adding the weight of every item once per level
    const best = (i: number, j: number): number => {
      if (j < i) return q[i - 1];
      const k = `${i},${j}`;
      const c = memo.get(k);
      if (c !== undefined) return c;
      let w = q[i - 1];
      for (let t = i; t <= j; t++) w += p[t - 1] + q[t];
      let m = Infinity;
      for (let r = i; r <= j; r++) m = Math.min(m, best(i, r - 1) + best(r + 1, j));
      memo.set(k, m + w);
      return m + w;
    };
    return best(1, n);
  },
  random(rand) {
    const n = 1 + Math.floor(rand() * 5);
    const w = () => 1 + Math.floor(rand() * 20);
    return {p: Array.from({length: n}, w), q: Array.from({length: n + 1}, w)};
  },
});
