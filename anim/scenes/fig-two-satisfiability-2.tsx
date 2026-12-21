// 2-SAT on the formula of exm-two-satisfiability-1: the implication graph grows by clauses, components are numbered, variables are set.
import {makeScene2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView} from '../src/lib/families/graph';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import {playGraph} from '../src/lib/families/graph-play';
import {literals} from '../src/lib/families/twosat-events.ts';
import {fitTier} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {ArrayTable} from '../src/lib/panels';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-two-satisfiability-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 248});
  const {events} = collect(algorithm.run(example));
  const lits = literals(example);
  const pts: Record<string, [number, number]> = {};
  example.vars.forEach((v, i) => {
    pts[v] = [i * 2, 1];
    pts['¬' + v] = [i * 2, -1];
  });
  const {at, scale} = fitTier(F.L.stage, pts);
  const g = new GraphView(T, {nodes: at, scale, weights: false, tagBelow: lits.filter(l => l.startsWith('¬')),
    edges: events.flatMap(e => (e.t === 'clause' ? e.edges.map(([u, v]) => [u, v, 1] as [string, string, number]) : []))});
  const rows = ['comp(x)', 'comp(¬x)', 'value'];
  const table = new ArrayTable(T, example.vars, rows, {box: F.L.aux!, headW: 150});
  F.put('stage', g.root).put('aux', table.root);

  const extra = (e: GraphEvent) => {
    if (e.t !== 'assign') return undefined;
    const [a, b] = e.value ? [e.high, e.low] : [e.low, e.high];
    return all(table.set(rows[0], e.u, String(a)), table.set(rows[1], e.u, String(b)), table.set(rows[2], e.u, e.value ? '1' : '0', T.final));
  };

  yield* F.enter(g.appearNodes());
  yield* F.cap.say('Each clause (a ∨ b) says: if a is false then b is true, and the other way round.');
  yield* F.show(table.root);
  const total = events.filter(e => e.t === 'component').length;
  const num = (e: Extract<GraphEvent, {t: 'component'}>) => e.index;
  yield* playGraph({T, g, code: F.code, cap: F.cap, extra, keepTree: true}, events, {
    lines: {
      clause: 'add the edges',
      component: 'number the strongly',
      assign: ['for all variables', 'otherwise false'],
      finish: 'return the assignment',
    } as never,
    say: {
      component: e => `${e.nodes.join(', ')} is a component of its own, number ${num(e)} in topological order.`,
      assign: e => `${e.u}: the components of ${e.u} and ¬${e.u} are ${e.low} and ${e.high}, so ${e.u} = ${e.value ? 'true (later)' : 'false (earlier)'}.`,
      finish: () => 'A satisfying assignment: every variable takes the literal in the later component.',
    },
    key: {
      clause: e => (e.b === 'z' ? 'All three clauses added: six implication edges.' : null),
      component: e => (num(e) === total ? `All ${total} components numbered; none contains x and ¬x together.` : null),
      assign: e => (e.u === 'z' ? 'All variables set from the component numbers.' : null),
      finish: () => 'Satisfiable: the assignment above satisfies the formula.',
    },
    slow: {clause: e => e.b === 'z', component: e => num(e) === total, assign: e => e.u === 'z'},
  });
});
