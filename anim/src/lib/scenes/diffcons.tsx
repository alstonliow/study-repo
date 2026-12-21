// The scene of a system of difference constraints: the constraint graph with the distance table, Bellman–Ford's passes and, when the
// system is infeasible, the negative cycle. The two scenes differ in their input and sentences.
import type {View2D} from '@motion-canvas/2d';
import {collect, fmt, type Algorithm} from '../algo.ts';
import {type DiffSystem, constraintGraph} from '../families/diffcons-events.ts';
import {useFrame} from '../frame';
import {GraphView} from '../families/graph';
import type {GraphEvent} from '../families/graph-events.ts';
import {playGraph} from '../families/graph-play';
import {fitTier} from '../layouts.ts';
import {resetMarks} from '../marks';
import {ArrayTable} from '../panels';
import {useTheme} from '../theme';

export interface DiffScene {
  algorithm: Algorithm<DiffSystem, GraphEvent, unknown>;
  example: DiffSystem;
  intro: string;
  /** The sentence of the closing key frame when the system is infeasible (the cycle), or of the solution. */
  closing: (cycle: string[] | null, d: Record<string, number>) => string;
}

export function* diffScene(view: View2D, S: DiffScene) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 176});
  const g0 = constraintGraph(S.example);
  const {events} = collect(S.algorithm.run(S.example));
  const {at, scale} = fitTier(F.L.stage, {0: [0, 0.2], 1: [1.8, 2.6], 2: [4.4, 1.3], 3: [1.8, 0], 4: [2.9, 1.3]});
  // 1 → 3 and 3 → 1 bend apart; the two diagonals put their weights at different ends
  const both = S.example.cons.some(c => c[0] === 3 && c[1] === 1);
  const spec: Record<string, [number, number]> = both ? {'13': [16, 0.5], '31': [16, 0.5], '12': [0, 0.75]} : {'12': [0, 0.75]};
  const g = new GraphView(T, {nodes: at, scale, tagBelow: ['3'], quiet: g0.edges.filter(e => e[0] === '0').map(e => e[0] + e[1]), edges: g0.edges.map(([u, v, w]) => (spec[u + v] ? [u, v, w, ...spec[u + v]] : [u, v, w]))});
  const table = new ArrayTable(T, g0.nodes, ['d', 'π'], {box: F.L.aux!});
  F.put('stage', g.root).put('aux', table.root);

  yield* F.enter(g.appear());
  yield* F.cap.say(S.intro);
  yield* F.show(table.root);

  const passes = events.filter(e => e.t === 'round').length;
  const cyc = events.flatMap(e => (e.t === 'cycle' ? [e.path] : []))[0] ?? null;
  const fin = events.flatMap(e => (e.t === 'finish' ? [e.value] : []))[0] ?? {};
  yield* playGraph({T, g, code: F.code, table, cap: F.cap}, events, {
    lines: {
      init: 'run Bellman',
      consider: 'run Bellman',
      improve: 'run Bellman',
      keep: 'run Bellman',
      round: 'run Bellman',
      cycle: 'negative cycle',
      finish: 'for $i=1',
    } as never,
    say: {
      init: () => 'Start Bellman–Ford at the extra vertex 0: d(0) = 0, every other d = ∞.',
      consider: e => `Relax ${e.u} → ${e.v}: is ${fmt(e.via)} below d(${e.v}) = ${fmt(e.old)}?`,
      round: e => (e.changed ? `Pass ${e.i} is over: ${e.changed} distance${e.changed > 1 ? 's' : ''} improved.` : `Pass ${e.i} is over: nothing improved.`),
      cycle: e => `An edge still relaxes after ${passes} passes: the cycle ${[...e.path, e.path[0]].join(' → ')} has negative weight.`,
      finish: () => S.closing(cyc, fin),
    },
    key: {
      init: () => 'd(0) = 0; the edges 0 → i have weight 0, so the first pass sets every d(i) ≤ 0.',
      round: (e, c) => (e.i === passes || e.i === 1 ? `Pass ${e.i} done: ${Object.keys(c.value).map(v => `${v} ${fmt(c.value[v])}`).join(', ')}.` : null),
      cycle: () => `Pass ${passes + 1} still relaxes an edge: a negative cycle, so no solution.`,
      finish: () => S.closing(cyc, fin),
    },
    slow: {round: () => true, cycle: () => true},
  });
}
