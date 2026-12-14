// Dijkstra's algorithm on the graph of fig-dijkstra-1 (notes/cs/graph-algorithms/dijkstra).
import {makeScene2D} from '@motion-canvas/2d';
import {collect, fmt} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier, stack} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {ArrayTable, QueueView} from '../src/lib/panels';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-dijkstra-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 232});
  const [tb, qb] = stack(F.L.aux!, [168, 0]);

  // the figure's coordinates (TikZ units), spread over the stage
  const {at, scale} = fitTier(F.L.stage, {s: [0, 0], a: [1.6, 0.8], b: [3.2, 0.8], c: [1.6, -0.8], d: [3.2, -0.8]});
  const g = new GraphView(T, {nodes: at, scale, tagBelow: ['c', 'd'],
    edges: example.edges.map(([u, v, w]) => (u + v === 'bd' || u + v === 'db' ? [u, v, w, 25] : [u, v, w]))});
  const table = new ArrayTable(T, example.nodes, ['d', 'π'], {box: tb});
  const queue = new QueueView(T, {box: qb});
  F.put('stage', g.root).put('aux', table.root, queue.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('Shortest paths from s, with non-negative weights.');
  yield* F.show(table.root, queue.root);

  const {events} = collect(algorithm.run(example));
  yield* playGraph({T, g, code: F.code, table, queue, cap: F.cap}, events, {
    lines: {
      init: ['d(s)\\gets0', 'Q\\gets'],
      pick: 'delete\\_min',
      consider: ['\\operatorname{Adj}', 'd(v)>d(u)'],
      improve: ['d(v)\\gets d(u)', 'decrease\\_key'],
      finish: 'return',
    },
    say: {
      pick: e => `delete_min removes ${e.u}, the smallest key in Q: d(${e.u}) = ${fmt(e.value)}.`,
      improve: e => `Yes: d(${e.v}) ← ${fmt(e.value)}, and ${e.v} moves up in Q.`,
      finish: () => 'Q is empty: d holds every distance, and the edges π(v) → v form a shortest-path tree.',
    },
    key: {
      init: () => 'd(s) = 0, every other d = ∞; all of V in Q.',
      settle: (e, c) =>
        `${e.u} removed; ` +
        (c.improved.length ? c.improved.map(([v, o, n]) => `d(${v}) ${fmt(o)} → ${n}`).join(', ') : 'no estimate changes') + '.',
      finish: e => `Distances ${example.nodes.map(v => `${v} ${fmt(e.value[v])}`).join(', ')}.`,
    },
  });
});
