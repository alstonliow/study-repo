// The block search on the graph of exm-bct-1: the vertex stack S, the blocks cut off it, and the block-cut tree growing beside the graph.
import {makeScene2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {useFrame} from '../src/lib/frame';
import {GraphView, OrderStrip} from '../src/lib/families/graph';
import type {GraphEvent} from '../src/lib/families/graph-events.ts';
import {playGraph} from '../src/lib/families/graph-play';
import {fitTier} from '../src/lib/layouts.ts';
import {resetMarks} from '../src/lib/marks';
import {useTheme} from '../src/lib/theme';
import {dfsBeats} from '../src/lib/scenes/dfs-beats';
import algorithm, {example} from './fig-block-cut-trees-1.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const {events, result} = collect(algorithm.run(example));
  const F = useFrame(T, view, 'A', {aux: 96, side: 340});

  // the blocks, named A, B, ... by their smallest vertex
  const blocks = events.flatMap(e => (e.t === 'block' ? [[e.top, ...e.nodes].sort()] : []));
  const names = [...blocks].sort((a, b) => a.join('').localeCompare(b.join(''))).map(b => b.join(''));
  const letter = (b: string[]) => 'AB'[names.indexOf([...b].sort().join(''))];
  const cuts = new Set(result.cuts);

  const pts = {1: [0, -1], 2: [1, 1.2], 3: [2.4, 0.2], 4: [3.9, 1.2], 5: [3.9, -1]} as Record<string, [number, number]>;
  const {at, scale} = fitTier({...F.L.stage, x: F.L.stage.x + 16, w: F.L.stage.w - 32}, pts, {room: [32, 20]});
  const g = new GraphView(T, {nodes: at, scale, weights: false, directed: false, times: 'df', badges: {d: 'tin', f: 'low', clear: true, bounds: F.L.stage},
    edges: example.edges.map(([u, v, w]) => [u, v, w])});

  // the tree: blocks A (top) and B (bottom) around the vertex 3; the leaves are dropped at the end
  const tp = {A: [0, 3], 1: [-0.8, 3], 2: [0.8, 3], 3: [0, 1.5], B: [0, 0], 4: [-0.8, 0], 5: [0.8, 0]} as Record<string, [number, number]>;
  const fit2 = fitTier({...F.L.stage2!, x: F.L.stage2!.x + 8, w: F.L.stage2!.w - 16}, tp, {room: [20, 20]});
  const tree = new GraphView(T, {nodes: fit2.at, scale: fit2.scale, weights: false, directed: false, square: [...cuts],
    edges: [['A', '1', 0], ['A', '2', 0], ['A', '3', 0], ['B', '3', 0], ['B', '4', 0], ['B', '5', 0]]});
  const strip = new OrderStrip(T, {box: F.L.aux!, label: 'S'});
  F.put('stage', g.root).put('stage2', tree.root).put('aux', strip.root);

  const shown = new Set<string>();
  const extra = (e: GraphEvent) => {
    if (e.t === 'block') {
      const X = letter([e.top, ...e.nodes]);
      return (function* () {
        yield* tree.showNode(X);
        yield* tree.setNode(X, 'update');
        for (const v of [e.top, ...e.nodes].sort()) {
          if (!shown.has(v)) {
            shown.add(v);
            yield* tree.showNode(v);
          }
          yield* tree.showEdge(X, v);
        }
      })();
    }
    if (e.t === 'prune')
      return all(...e.nodes.map(v => tree.hideNode(v)));
    return undefined;
  };

  yield* F.enter(g.appear());
  yield* F.cap.say('Run the low-link search with a stack: when a child passes the test, the vertices above it on S form a block.');
  yield* all(F.show(strip.root));
  const base = dfsBeats({}, 'The block-cut tree is complete.', 'df');
  yield* playGraph({T, g, code: F.code, strip, cap: F.cap, extra, times: 'df'}, events, {
    ...base,
    say: {
      ...base.say,
      discover: e => (e.from ? `Visit ${e.u} from ${e.from}: tin(${e.u}) = ${e.time}.` : `Start at ${e.u}: tin(${e.u}) = ${e.time}.`),
      close: e => `${e.u} has no edge left: the search returns to its parent.`,
      classify: e => `${e.u}–${e.v} is a back edge to ${e.v}.`,
      block: e => `low(${[...e.nodes].pop()}) ≥ tin(${e.top}): pop S down to ${[...e.nodes].pop()}; with ${e.top} that is block ${letter([e.top, ...e.nodes])} = {${[e.top, ...e.nodes].sort().join(', ')}}.`,
      prune: () => `Vertices in one block only (${events.flatMap(e => (e.t === 'prune' ? e.nodes : [])).join(', ')}) are leaves of the tree and are dropped: block A, cut vertex 3, block B remain.`,
      finish: () => 'The block-cut tree: A – 3 – B.',
    },
    key: {
      block: e => `Block ${letter([e.top, ...e.nodes])} = {${[e.top, ...e.nodes].sort().join(', ')}} is cut off S.`,
      prune: () => 'Leaves dropped: the block-cut tree A – 3 – B.',
    },
    slow: {block: () => true, prune: () => true},
    lines: {
      discover: 't+1',
      'discover:from': ['(w,e)', 't+1'],
      push: 'push',
      low: (e: {via: string}) => (e.via === 'start' ? 't+1' : e.via === 'back' ? 'tin}(w))' : 'low}(v),\\mathrm{low}(w))'),
      classify: ['^else', 'tin}(w))'],
      block: ['add a block node', 'join every'],
      close: 'end procedure',
      prune: 'delete every vertex',
      finish: 'delete every vertex',
    } as never,
  });
});
