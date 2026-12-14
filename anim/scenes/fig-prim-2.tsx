// Prim's algorithm on the graph of fig-minimum-spanning-trees-1 (notes/cs/graph-algorithms/prim).
import {makeScene2D} from '@motion-canvas/2d';
import {collect, fmt} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier, stack} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {ArrayTable, QueueView} from '../src/lib/panels';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-prim-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 232});
  const [tb, qb] = stack(F.L.aux!, [168, 0]);
  const {at, scale} = fitTier(F.L.stage, {a: [0, 1], b: [2, 1.6], c: [4, 1], d: [0.6, -0.6], e: [2.4, -0.2], f: [4, -0.8]});
  const g = new GraphView(T, {nodes: at, scale, directed: false, tagBelow: ['d', 'e', 'f'], edges: example.edges});
  const table = new ArrayTable(T, example.nodes, ['d', 'π'], {box: tb});
  const queue = new QueueView(T, {box: qb});
  F.put('stage', g.root).put('aux', table.root, queue.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('A minimum spanning tree grows from a: always the cheapest edge leaving it.');
  yield* F.show(table.root, queue.root);

  const {events} = collect(algorithm.run(example));
  const grown = (u: string) => events.filter(e => e.t === 'settle').findIndex(e => e.u === u) + 1;
  yield* playGraph({T, g, code: F.code, table, queue, cap: F.cap, mst: true, sum: e => `${e.w} < ${fmt(e.old)}?`}, events, {
    lines: {
      init: ['d(s)\\gets0', 'changeable priority'],
      pick: 'delete\\_min',
      consider: ['\\operatorname{Adj}', 'w(u,v)<d(v)'],
      improve: ['d(v)\\gets w(u,v)', 'decrease\\_key'],
      finish: 'return',
    },
    say: {
      pick: e => `delete_min removes ${e.u}, key ${fmt(e.value)}: the cheapest edge leaving the tree joins it.`,
      consider: e => `Edge ${e.u}–${e.v}: is its weight ${e.w} below the key ${fmt(e.old)} of ${e.v}?`,
      improve: e => `Yes: the key of ${e.v} drops to ${fmt(e.value)}, parent ${e.u}.`,
      keep: e => `No: ${e.v} stays on key ${fmt(e.value)}.`,
      settle: e => `${e.u} is in the tree.`,
      finish: () => 'Q is empty: the parent edges are a minimum spanning tree.',
    },
    key: {
      init: () => 'd(a) = 0, every other key = ∞.',
      settle: (e, c) => (['d', 'e', 'c'].includes(e.u)
        ? `${e.u} joins as tree vertex ${grown(e.u)}${c.improved.length ? `; keys ${c.improved.map(([v, o, n]) => `${v} ${fmt(o)} → ${n}`).join(', ')}` : ''}.`
        : null),
      finish: e => `Minimum spanning tree of weight ${Object.values(e.value).reduce((a, b) => a + b, 0)}.`,
    },
    slow: {settle: e => ['d', 'e', 'c'].includes(e.u)},
  });
});
