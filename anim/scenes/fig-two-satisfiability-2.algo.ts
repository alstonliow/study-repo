// note-source: 60a45243
// 2-satisfiability by strongly connected components (notes/cs/graph-algorithms/two-satisfiability): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import {randomTwoSat, twoSatReference, twoSatRun, type TwoSat, type TwoSatResult} from '../src/lib/families/twosat-events.ts';

/** The formula of exm-two-satisfiability-1: (x ∨ y) ∧ (¬x ∨ y) ∧ (¬y ∨ z). */
export const example: TwoSat = {vars: ['x', 'y', 'z'], clauses: [['x', 'y'], ['¬x', 'y'], ['¬y', 'z']]};

export default defineAlgorithm<TwoSat, GraphEvent, TwoSatResult>({
  example,
  run: twoSatRun,
  // brute force over all assignments; a satisfiable run must also return an assignment that satisfies the formula
  reference: f => ({sat: twoSatReference(f), assignment: {}, valid: true}),
  agree: (got, want) => got.sat === want.sat && got.valid,
  random: randomTwoSat,
});
