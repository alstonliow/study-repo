// Kahn's algorithm on the DAG of the note's figure (notes/cs/graph-algorithms/topological-sort): in-degrees, a queue, the order.
import {makeScene2D} from '@motion-canvas/2d';
import {collect, fmt} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView, OrderStrip} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier, stack} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {ArrayTable, QueueView} from '../src/lib/panels';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-topological-sort-3.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 304});
  const [tb, qb, sb] = stack(F.L.aux!, [112, 72, 0]);
  const {at, scale} = fitTier(F.L.stage, {a: [0, 0.8], b: [1.5, 0.8], c: [3, 0.8], d: [0, -0.8], e: [1.5, -0.8], f: [3, -0.8]});
  const g = new GraphView(T, {nodes: at, scale, weights: false, tagBelow: ['d', 'e', 'f'], edges: example.edges});
  const table = new ArrayTable(T, example.nodes, ['in'], {box: tb});
  const queue = new QueueView(T, {box: qb});
  const strip = new OrderStrip(T, {box: sb, label: 'L'});
  F.put('stage', g.root).put('aux', table.root, queue.root, strip.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('Repeatedly take a vertex with no incoming edge left, and delete its edges.');
  yield* F.show(table.root, queue.root, strip.root);

  const {events} = collect(algorithm.run(example));
  const keyed = new Set(['a', 'b', 'e']);
  yield* playGraph({T, g, code: F.code, table, queue, strip, cap: F.cap, rows: ['in', null], tag0: '',
    lit: (_v, val) => val === 0, after: (_v, val) => (val === 0 ? 'frontier' : 'idle'),
    sum: e => `${e.old} − 1 = ${e.via}`}, events, {
    lines: {
      init: 'queue of all',
      pick: 'remove $u$ from $Q$',
      order: 'append $u$ to $L$',
      consider: ['\\operatorname{Adj}', '\\gets\\deg^-(v)-1'],
      improve: ['\\gets\\deg^-(v)-1', 'add $v$ to $Q$'],
      finish: 'return $L$',
    } as never,
    say: {
      init: () => 'In-degrees: only a has no incoming edge, so it starts in Q.',
      pick: e => `Take ${e.u} from Q: nothing must come before it.`,
      consider: e => `Delete the edge ${e.u} → ${e.v}: in-degree of ${e.v} goes ${e.old} → ${e.via}.`,
      improve: e => (e.value === 0 ? `${e.v} has no incoming edge left: it joins Q.` : `${e.v} still waits for ${e.value} other vertex${e.value > 1 ? 'es' : ''}.`),
      settle: e => `${e.u} and its edges are removed.`,
      finish: () => 'Q is empty and L has every vertex: no cycle, and L is a topological order.',
    },
    key: {
      init: () => 'Only a has in-degree 0.',
      settle: (e, c) => (keyed.has(e.u) ? `${e.u} removed${c.improved.length ? `; in-degrees ${c.improved.map(([v, o, n]) => `${v} ${fmt(o)} → ${n}`).join(', ')}` : ''}.` : null),
      finish: () => 'L = a, b, d, c, e, f: every edge goes forward.',
    },
    slow: {settle: e => keyed.has(e.u)},
  });
});
