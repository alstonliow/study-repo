// Bellman–Ford on the digraph of the note's example (notes/cs/graph-algorithms/bellman-ford-in-place): pass after pass.
import {makeScene2D} from '@motion-canvas/2d';
import {collect, fmt} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {ArrayTable} from '../src/lib/panels';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-bellman-ford-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 176});
  const {at, scale} = fitTier(F.L.stage, {s: [0, 1.7], t: [2.4, 1.7], x: [4.8, 1.7], y: [2.4, 0], z: [4.8, 0]});
  const bend: Record<string, [number, number]> = {tx: [18, 0.5], xt: [18, 0.5], tz: [0, 0.8], yx: [0, 0.2]};
  const g = new GraphView(T, {nodes: at, scale, tagBelow: ['y', 'z'],
    edges: example.edges.map(([u, v, w]) => (bend[u + v] ? [u, v, w, ...bend[u + v]] : [u, v, w]))});
  const table = new ArrayTable(T, example.nodes, ['d', 'π'], {box: F.L.aux!});
  F.put('stage', g.root).put('aux', table.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('Relax every edge, in the same order, |V| − 1 times.');
  yield* F.show(table.root);

  const {events} = collect(algorithm.run(example));
  const passes = events.filter(e => e.t === 'round').length;
  yield* playGraph({T, g, code: F.code, table, cap: F.cap}, events, {
    lines: {
      init: 'd(s)\\gets0',
      consider: ['i=1', 'relax'],
      improve: 'relax',
      round: 'i=1',
      finish: 'return $d$',
    },
    say: {
      consider: e => `Relax ${e.u} → ${e.v}: is ${fmt(e.via)} below d(${e.v}) = ${fmt(e.old)}?`,
      finish: () => `No edge relaxes after pass ${passes}: d holds the distances.`,
    },
    key: {
      init: () => 'd(s) = 0, every other d = ∞.',
      round: (e, c) => `Pass ${e.i} done: ${[...Object.keys(c.value)].map(v => `${v} ${fmt(c.value[v])}`).join(', ')}.`,
      finish: e => `Distances ${example.nodes.map(v => `${v} ${fmt(e.value[v])}`).join(', ')}.`,
    },
    slow: {round: () => true},
  });
});
