// Strongly connected components, two passes, on the graph of the note's figure (notes/cs/graph-algorithms/strongly-connected-components).
import {makeScene2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView, OrderStrip} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier} from '../src/lib/layouts.ts';
import {mark, resetMarks} from '../src/lib/marks';
import {useTheme} from '../src/lib/theme';
import algorithm, {example, transposed} from './fig-strongly-connected-components-2.algo.ts';
import {dfsBeats} from '../src/lib/scenes/dfs-beats';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 120});
  const {at, scale} = fitTier(F.L.stage, {a: [0, 0.9], b: [1.5, 0.9], c: [0.75, -0.4], d: [3, 0.9], e: [4.5, 0.9], f: [2.25, -0.9], g: [3.75, -0.9], h: [5.55, -0.9]});
  const bend = (es: typeof example.edges) => es.map(([u, v, w]) => ('deefgf'.includes(u + v) && u + v !== 'ee' && ['de', 'ed', 'fg', 'gf'].includes(u + v) ? [u, v, w, 20] : [u, v, w]));
  const spec = (es: typeof example.edges) => ({nodes: at, scale, weights: false, tagBelow: ['c', 'f', 'g', 'h'], edges: bend(es) as never});
  const g = new GraphView(T, spec(example.edges));
  const gt = new GraphView(T, spec(transposed(example).edges));
  const strip = new OrderStrip(T, {box: F.L.aux!, label: 'S'});
  F.put('stage', g.root, gt.root).put('aux', strip.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('Pass 1 finds an order; pass 2, on the reversed graph, peels off one component at a time.');
  yield* F.show(strip.root);
  gt.root.opacity(0);
  yield* gt.appear();

  const {events} = collect(algorithm.run(example));
  const cut = events.findIndex(e => e.t === 'transpose');
  const pass1 = events.slice(0, cut), pass2 = events.slice(cut + 1);
  const last1 = pass1.filter(e => e.t === 'order').pop();
  yield* playGraph({T, g, code: F.code, strip, cap: F.cap}, pass1, {
    ...dfsBeats({'close:d': 'Pass 1 so far: d is finished.'}),
    key: {order: e => (e === last1 ? 'Pass 1 done: S holds the vertices, last finished on top.' : null)},
    slow: {order: e => e === last1},
    lines: {discover: 'run Full-DFS', 'discover:from': 'run Full-DFS', classify: 'run Full-DFS', close: 'run Full-DFS', order: 'push each'} as never,
  });

  yield* all(F.code!.focus('build $G^{\\mathsf T}$'), F.cap.say('Build the transpose: every edge is reversed.'));
  for (const v of g.ids()) gt.tag(v).text(g.tag(v).text()).opacity(1);
  yield* all(g.root.opacity(0, 0.8), gt.root.opacity(1, 0.8));
  mark('Transpose', {of: events[cut], key: true, caption: 'G transposed: every edge reversed; the times stay on the vertices.'});
  yield* waitFor(0.6);

  const names = ['', 'first', 'second', 'third', 'fourth'];
  yield* playGraph({T, g: gt, code: F.code, cap: F.cap}, pass2, {
    lines: {discover: ['u\\gets$ pop', 'run DFS from'], 'discover:from': 'run DFS from', component: 'run DFS from'} as never,
    say: {
      discover: e => (e.from ? `${e.u} is reached from ${e.from} in the transpose.` : `Pop ${e.u} from S: unvisited, so a new search starts.`),
      component: e => `Nothing more is reachable: ${e.nodes.join(', ')} is the ${names[e.index] ?? e.index} component.`,
    },
    key: {component: e => `Component ${e.index}: ${e.nodes.join(', ')}.`},
    slow: {component: () => true},
  });
});
