// Centroid decomposition of the 7-vertex tree of the note's figure: sizes, the walk to a centroid, its removal, and the centroid tree.
import {makeScene2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView} from '../src/lib/families/graph';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-centroid-decomposition-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const {events} = collect(algorithm.run(example));
  const F = useFrame(T, view, 'C', {split: 0.56});
  const pts = {1: [0, 1], 2: [1.2, 1], 3: [2.4, 1], 4: [3.6, 1], 5: [4.8, 1], 6: [2.4, -0.3], 7: [2.4, -1.6]} as Record<string, [number, number]>;
  const a = fitTier(F.L.stage, pts, {room: [30, 24]});
  const g = new GraphView(T, {nodes: a.at, scale: a.scale, weights: false, directed: false, tagSides: true,
    edges: example.edges.map(([u, v, w]) => [u, v, w])});
  // the centroid tree: one row per level, filled in as centroids are removed
  const cp = {3: [2.4, 2], 1: [0.6, 1], 4: [2.4, 1], 6: [4.2, 1], 2: [0.6, 0], 5: [2.4, 0], 7: [4.2, 0]} as Record<string, [number, number]>;
  const b = fitTier(F.L.stage2!, cp, {room: [30, 24]});
  const parents = events.flatMap(e => (e.t === 'centroid' && e.parent ? [[e.parent, e.u] as [string, string]] : []));
  const tree = new GraphView(T, {nodes: b.at, scale: b.scale, weights: false, directed: false, edges: parents.map(([p, c]) => [p, c, 0])});
  F.put('stage', g.root).put('stage2', tree.root);

  const extra = (e: GraphEvent) => {
    if (e.t === 'finish') return all(g.unfocus(), ...g.ids().map(v => g.setNode(v, 'final')));
    if (e.t !== 'centroid') return undefined;
    return (function* () {
      yield* tree.showNode(e.u);
      yield* tree.setNode(e.u, 'final');
      if (e.parent) yield* tree.showEdge(e.parent, e.u);
    })();
  };

  yield* F.enter(g.appear());
  yield* F.cap.say('Find a centroid, remove it, and repeat on the pieces: the centroids form a tree of height O(log n).');
  const total = events.filter(e => e.t === 'centroid').length;
  let seen = 0;
  yield* playGraph({T, g, code: F.code, cap: F.cap, extra, keepTree: true}, events, {
    lines: {
      piece: '$n\\gets',
      size: '1+\\sum',
      move: '$c\\gets u$',
      centroid: 'remove $c$',
      finish: 'Decompose$(r',
    } as never,
    say: {
      piece: e => (e.nodes.length === 7 ? `The whole tree is the first piece: sizes are counted from ${e.root}.` : `A new piece: ${e.nodes.join(', ')}, counted from ${e.root}.`),
      size: e => `size(${e.u}) = ${e.value}.`,
      centroid: e => `No child of ${e.u} has more than half the piece: ${e.u} is the centroid${e.parent ? `, under ${e.parent} in the centroid tree` : ', the root of the centroid tree'}.`,
      finish: () => 'Every vertex has been a centroid once: the centroid tree has height 3 = ⌊log₂ 7⌋ + 1.',
    },
    key: {
      move: e => (e.v === '3' && e.u === '2' ? 'Walk down from 1: size(2) = 6 and size(3) = 5 exceed 3.5, so the walk reaches 3.' : null),
      centroid: e => (++seen === 1 ? '3 is the centroid: every component of the tree without it has 2 vertices.' : seen === total ? 'The last piece is a single vertex.' : null),
      finish: () => 'The centroid tree: 3 over 1, 4, 6, and below them 2, 5, 7.',
    },
    slow: {centroid: e => e.level === 0, finish: () => true},
  });
});
