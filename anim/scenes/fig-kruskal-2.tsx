// Kruskal's algorithm on the graph of fig-minimum-spanning-trees-1 (notes/cs/graph-algorithms/kruskal).
import {makeScene2D} from '@motion-canvas/2d';
import {collect} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView} from '../src/lib/families/graph';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier} from '../src/lib/layouts.ts';
import {mark, resetMarks} from '../src/lib/marks';
import {ArrayTable} from '../src/lib/panels';
import {useTheme} from '../src/lib/theme';
import algorithm, {example, sorted} from './fig-kruskal-2.algo.ts';

const sets = (c?: string[][]) => (c?.length ? c.map(s => `{${s.join(',')}}`).join(' ') : 'none yet');

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 176});
  const {at, scale} = fitTier(F.L.stage, {a: [0, 1], b: [2, 1.6], c: [4, 1], d: [0.6, -0.6], e: [2.4, -0.2], f: [4, -0.8]});
  const g = new GraphView(T, {nodes: at, scale, directed: false, tagBelow: ['d', 'e', 'f'], edges: example.edges});
  const order = sorted(example);
  const names = order.map(([u, v]) => u + v);
  const table = new ArrayTable(T, names, ['w', 'T'], {box: F.L.aux!});
  names.forEach((c, i) => table.cell('w', c).text(String(order[i][2])));
  F.put('stage', g.root).put('aux', table.root);

  yield* F.enter(g.appear());
  yield* F.cap.say('Edges by weight, lightest first; an edge is taken unless its ends are already joined.');
  yield* F.show(table.root);
  mark('Sort', {key: true, caption: `Edges sorted by weight: ${names.join(' ')}; every vertex alone.`});
  yield* F.code!.focus('sort $E$', 'T\\gets\\emptyset');

  const {events} = collect(algorithm.run(example));
  const keys = new Set(['ad', 'ab', 'ce', 'de']);
  const keyed = (e: {u: string; v: string}) => keys.has(e.u + e.v);
  yield* playGraph({T, g, code: F.code, cap: F.cap,
    verdict: e => (e.t === 'accept' ? table.set('T', e.u + e.v, '✓', T.final) : table.set('T', e.u + e.v, '✗', T.reject))}, events, {
    lines: {accept: ['find}(u)\\ne', '\\mathrm{union}'], reject: 'find}(u)\\ne', finish: 'return'},
    say: {
      accept: e => `Take ${e.u}${e.v}: its ends were in different sets. Sets: ${sets(e.comps)}.`,
      reject: e => `Skip ${e.u}${e.v}: ${e.u} and ${e.v} are already in one set, so it would close a cycle.`,
      finish: () => 'The taken edges are a minimum spanning tree.',
    },
    key: {
      accept: (e, _c) => (keyed(e) ? `${e.u}${e.v} taken. Sets: ${sets(e.comps)}.` : null),
      reject: e => (keyed(e) ? `${e.u}${e.v} skipped: it would close a cycle.` : null),
      finish: () => 'Five edges, weight 2 + 3 + 3 + 4 + 4 = 16.',
    },
    slow: {accept: keyed, reject: keyed},
  });
});
