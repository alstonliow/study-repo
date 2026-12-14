// DAG relaxation on the DAG of the note's figure (notes/cs/graph-algorithms/dag-shortest-paths).
import {makeScene2D} from '@motion-canvas/2d';
import {collect, fmt} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView} from '../src/lib/families/graph';
import {OrderStrip} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier, stack} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {ArrayTable} from '../src/lib/panels';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-dag-shortest-paths-1.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 280});
  const [tb, sb] = stack(F.L.aux!, [168, 0]);
  const {at, scale} = fitTier(F.L.stage, {s: [0, 0], a: [1.5, 0.7], b: [3, 0.7], c: [1.5, -0.7], d: [3, -0.7], t: [4.5, 0]});
  const g = new GraphView(T, {nodes: at, scale, tagBelow: ['c', 'd'], edges: example.edges});
  const table = new ArrayTable(T, example.nodes, ['d', 'π'], {box: tb});
  const strip = new OrderStrip(T, {box: sb, label: 'order'});
  F.put('stage', g.root).put('aux', table.root, strip.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('Shortest paths in a DAG: relax each vertex\u2019s out-edges once, in topological order.');
  yield* F.show(table.root, strip.root);

  const {events} = collect(algorithm.run(example));
  const KEY = new Set(['c', 'a', 'd']);
  const last = events.filter(e => e.t === 'order').pop();
  yield* playGraph({T, g, code: F.code, table, strip, cap: F.cap}, events, {
    lines: {
      init: 'd(s)\\gets0',
      order: 'in topological order',
      pick: 'in topological order',
      consider: ['\\operatorname{Adj}', 'relax'],
      improve: 'relax',
      finish: 'return',
    },
    say: {
      order: e => `${e.u} takes its place in a topological order.`,
      pick: e => `Next in the order: ${e.u}, with d(${e.u}) = ${fmt(e.value)}.`,
      settle: e => `${e.u}: all its out-edges are relaxed; d(${e.u}) is final.`,
    },
    key: {
      init: () => 'd(s) = 0, every other d = ∞.',
      order: e => (e === last ? `Topological order: ${events.filter(x => x.t === 'order').map(x => (x as {u: string}).u).join(', ')}.` : null),
      settle: (e, c) => (KEY.has(e.u) ? `${e.u} done${c.improved.length ? `: ${c.improved.map(([v, o, n]) => `d(${v}) ${fmt(o)} → ${n}`).join(', ')}` : ''}.` : null),
      finish: e => `Distances ${example.nodes.map(v => `${v} ${fmt(e.value[v])}`).join(', ')}.`,
    },
    slow: {settle: e => KEY.has(e.u), order: e => e === last},
  });
});
