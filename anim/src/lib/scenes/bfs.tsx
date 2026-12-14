// Breadth-first search with a queue, on the graph of fig-breadth-first-search-1 (notes/cs/graph-algorithms/breadth-first-search).
import type {View2D} from '@motion-canvas/2d';
import {collect, fmt} from '../algo.ts';
import {useFrame} from '../frame';
import {GraphView} from '../families/graph';
import {playGraph} from '../families/graph-play';
import {fitTier, stack} from '../layouts.ts';
import {resetMarks} from '../marks';
import {ArrayTable, QueueView} from '../panels';
import {useTheme} from '../theme';
import algorithm, {example} from '../../../scenes/fig-breadth-first-search-2.algo.ts';

/** The BFS scene; the variants (levels, queue) differ in the pseudocode lines each event runs. */
export function* bfsScene(view: View2D, lines: {init: [string, string]; pick: string | [string, string]; consider: [string, string]; improve: string; name?: string}) {
  const Q = lines.name ?? 'Q';
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 232});
  const [tb, qb] = stack(F.L.aux!, [168, 0]);

  // the figure's coordinates (TikZ units): the levels are its columns
  const {at, scale} = fitTier(F.L.stage, {s: [0, 0], a: [1.6, 0.8], b: [1.6, -0.8], c: [3.2, 0.8], d: [3.2, -0.8], e: [4.8, 0.8], f: [4.8, -0.8]});
  const g = new GraphView(T, {nodes: at, scale, directed: false, weights: false, tagBelow: ['b', 'd', 'f'],
    edges: example.edges});
  const table = new ArrayTable(T, example.nodes, ['d', 'π'], {box: tb});
  const queue = new QueueView(T, {box: qb, label: Q});
  F.put('stage', g.root).put('aux', table.root, queue.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('Distances from s in a graph without weights: the nearest first.');
  yield* F.show(table.root, queue.root);

  const {events} = collect(algorithm.run(example));
  // the last vertex of each layer closes it: the moments that tell the run
  const layerEnd = new Set<string>();
  const order = events.flatMap(e => (e.t === 'pick' ? [e.u] : []));
  const depth: Record<string, number> = {s: 0};
  for (const e of events) if (e.t === 'improve') depth[e.v] = e.value;
  order.forEach((u, i) => { if (i === order.length - 1 || depth[order[i + 1]] > depth[u]) layerEnd.add(u); });

  yield* playGraph({T, g, code: F.code, table, queue, cap: F.cap,
    sum: e => `d(${e.v}) = ${fmt(e.old)}`}, events, {
    lines: {init: lines.init, pick: lines.pick, consider: lines.consider, improve: lines.improve, finish: 'return'},
    say: {
      pick: e => `Remove ${e.u} from the front of ${Q}; d(${e.u}) = ${fmt(e.value)}.`,
      consider: e => `Edge ${e.u}–${e.v}: is d(${e.v}) still ∞?`,
      improve: e => `Yes: d(${e.v}) = ${fmt(e.value)}, parent ${e.u}, and ${e.v} joins the back of ${Q}.`,
      settle: (e, c) => (layerEnd.has(e.u) ? `${e.u} is the last of layer ${fmt(c.value[e.u])}: the next layer is complete in ${Q}.` : `${e.u} is done: d(${e.u}) = ${fmt(c.value[e.u])}.`),
      keep: e => `No: ${e.v} was reached already, d(${e.v}) = ${fmt(e.value)}.`,
      finish: () => `${Q} is empty: d holds the distances, and the parent edges form a shortest-path tree.`,
    },
    key: {
      init: () => `d(s) = 0, every other d = ∞; ${Q} holds s.`,
      settle: (e, c) =>
        layerEnd.has(e.u)
          ? `Layer ${fmt(c.value[e.u])} done: ${[...Object.keys(depth)].filter(v => depth[v] === c.value[e.u] + 1).join(', ') || 'no'} newly reached, at distance ${c.value[e.u] + 1}.`
          : null,
      finish: e => `Distances ${example.nodes.map(v => `${v} ${fmt(e.value[v])}`).join(', ')}.`,
    },
    slow: {settle: e => layerEnd.has(e.u)},
  });
}
