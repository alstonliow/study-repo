// note-source: 67799031
// Systems of difference constraints via Bellman–Ford (notes/cs/graph-algorithms/difference-constraints): input and events.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {constraintGraph, feasibleReference, negativeCycle, randomDiff, satisfies, type DiffResult, type DiffSystem} from '../src/lib/families/diffcons-events.ts';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import bellmanFord from './fig-bellman-ford-2.algo.ts';

/** exm-difference-constraints-1, feasible: x2−x1 ≤ 3, x3−x2 ≤ −2, x3−x1 ≤ 2, x4−x3 ≤ 1, x1−x4 ≤ −1, x4−x2 ≤ 0. */
export const example: DiffSystem = {n: 4, cons: [[1, 2, 3], [2, 3, -2], [1, 3, 2], [3, 4, 1], [4, 1, -1], [2, 4, 0]]};

/** The Bellman–Ford events of the constraint graph; if an edge still relaxes after the passes, the violating test and the cycle. */
export function* diffRun(s: DiffSystem): Generator<GraphEvent, DiffResult, void> {
  const g = constraintGraph(s);
  let d: Record<string, number> = {}, parent: Record<string, string | null> = {};
  const run = bellmanFord.run(g);
  for (;;) {
    const step = run.next();
    if (step.done) break;
    const e = step.value as GraphEvent;
    if (e.t === 'finish') (d = e.value), (parent = e.parent);
    else yield e;
  }
  const cycle = negativeCycle(g, d, parent);
  if (cycle) {
    const [u, v, w] = g.edges.find(([a, b, c]) => d[a] + c < d[b])!;
    yield {t: 'consider', u, v, w, via: d[u] + w, old: d[v]};
    yield {t: 'cycle', path: cycle};
    return {feasible: false, x: [], valid: true};
  }
  yield {t: 'finish', value: d, parent};
  const x = Array.from({length: s.n}, (_, i) => d[String(i + 1)]);
  return {feasible: true, x, valid: satisfies(s, x)};
}

export default defineAlgorithm<DiffSystem, GraphEvent, DiffResult>({
  example,
  run: diffRun,
  // Floyd–Warshall on the constraint edges for feasibility; a returned solution must satisfy every constraint
  reference: s => ({feasible: feasibleReference(s), x: [], valid: true}),
  agree: (got, want) => got.feasible === want.feasible && got.valid,
  random: randomDiff,
});
