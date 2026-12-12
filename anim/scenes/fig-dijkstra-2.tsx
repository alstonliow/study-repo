// Dijkstra's algorithm on the graph of fig-dijkstra-1 (notes/cs/graph-algorithms/dijkstra).
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {collect, fmt} from '../src/lib/algo.ts';
import {useData} from '../src/lib/data.ts';
import {GraphView} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {resetMarks} from '../src/lib/marks';
import {DUR} from '../src/lib/motion.ts';
import {ArrayTable, Caption, QueueView} from '../src/lib/panels';
import {Pseudocode} from '../src/lib/pseudo';
import {FONT, useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-dijkstra-2.algo.ts';

// the figure's coordinates (TikZ units), scaled onto the left half of the canvas
const U = 235;
const at = (x: number, y: number): [number, number] => [-830 + x * U, -130 - y * U];

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);

  const g = new GraphView(T, {
    nodes: {s: at(0, 0), a: at(1.6, 0.8), b: at(3.2, 0.8), c: at(1.6, -0.8), d: at(3.2, -0.8)},
    edges: example.edges.map(([u, v, w]) => (u + v === 'bd' || u + v === 'db' ? [u, v, w, 25] : [u, v, w])),
    tagBelow: ['c', 'd'],
  });
  const code = new Pseudocode(T, {position: [80, -440], width: 820, fontSize: 29});
  const table = new ArrayTable(T, example.nodes, ['d', 'π'], {position: [-540, 270], cellW: 96});
  const queue = new QueueView(T, {position: [-830, 395]});
  const cap = new Caption(T, {position: [0, 480]});
  const title = (
    <Txt text={useData().algorithm.caption} position={[-900, -470]} offset={[-1, 0]}
         fontFamily={FONT.serif} fontSize={50} fill={T.ink} opacity={0} />
  ) as Txt;
  view.add([title, g.root, code.root, table.root, queue.root, cap.root]);

  yield* all(title.opacity(1, DUR.travel), g.appear());
  yield* cap.say('Shortest paths from s, with non-negative weights.');
  yield* all(code.root.opacity(1, DUR.travel), table.root.opacity(1, DUR.travel), queue.root.opacity(1, DUR.travel));

  const {events} = collect(algorithm.run(example));
  yield* playGraph({T, g, code, table, queue, cap}, events, {
    lines: {
      init: ['d(s)\\gets0', 'Q\\gets'],
      pick: 'delete\\_min',
      consider: ['\\operatorname{Adj}', 'd(v)>d(u)'],
      improve: ['d(v)\\gets d(u)', 'decrease\\_key'],
      finish: 'return',
    },
    say: {
      init: () => 'Every estimate starts at ∞; only the source is known, d(s) = 0.',
      pick: e => `delete_min removes ${e.u}, the smallest key in Q: d(${e.u}) = ${fmt(e.value)}.`,
      consider: e => `Relax ${e.u} → ${e.v}: is d(${e.u}) + w(${e.u}, ${e.v}) = ${fmt(e.via)} below d(${e.v}) = ${fmt(e.old)}?`,
      improve: e => `Yes: d(${e.v}) ← ${fmt(e.value)}, and ${e.v} moves up in Q.`,
      keep: e => `No: d(${e.v}) stays ${fmt(e.value)}.`,
      settle: (e, c) => `${e.u} is done: d(${e.u}) = ${fmt(c.value[e.u])} is final.`,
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
