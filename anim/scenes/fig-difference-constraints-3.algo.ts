// note-source: 67799031
// Systems of difference constraints, the infeasible system of exm-difference-constraints-1 (notes/cs/graph-algorithms/difference-constraints).
import {defineAlgorithm} from '../src/lib/algo.ts';
import {feasibleReference, randomDiff, type DiffResult, type DiffSystem} from '../src/lib/families/diffcons-events.ts';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import {diffRun, example as feasible} from './fig-difference-constraints-2.algo.ts';

/** The same system plus x1 − x3 ≤ −2: the cycle 1 → 2 → 3 → 1 has weight 3 − 2 − 2 = −1. */
export const example: DiffSystem = {n: 4, cons: [...feasible.cons, [3, 1, -2]]};

export default defineAlgorithm<DiffSystem, GraphEvent, DiffResult>({
  example,
  run: diffRun,
  reference: s => ({feasible: feasibleReference(s), x: [], valid: true}),
  agree: (got, want) => got.feasible === want.feasible && got.valid,
  random: randomDiff,
});
