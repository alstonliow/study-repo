// Dominators by iteration on the graph of exm-dominator-iterative: reverse postorder numbers, three passes, the dominator tree below.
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
import algorithm, {example} from './fig-dominator-trees-1.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const {events, result} = collect(algorithm.run(example));
  const F = useFrame(T, view, 'C', {split: 0.56});
  const pts = {r: [0, 1], a: [1.6, 2], b: [1.6, 0], c: [3.4, 0], e: [3.4, 2], d: [5, 2], f: [6.4, 2]} as Record<string, [number, number]>;
  const a = fitTier(F.L.stage, pts, {room: [48, 40]});
  const bend: Record<string, number> = {ce: 22, ec: 22};
  const g = new GraphView(T, {nodes: a.at, scale: a.scale, weights: false, tagSides: true,
    edges: example.edges.map(([u, v, w]) => (bend[u + v] ? [u, v, w, bend[u + v]] : [u, v, w]))});
  // the dominator tree grows below, one edge idom(v) → v per vertex; c's first edge b → c is replaced by r → c
  const tp = {r: [1.8, 1], a: [0, 0], b: [1.2, 0], c: [2.4, 0], e: [3.6, 0], d: [4.8, 0], f: [6, 0]} as Record<string, [number, number]>;
  const b = fitTier(F.L.stage2!, tp, {room: [30, 24]});
  const treeEdges = new Set<string>();
  for (const e of events) if (e.t === 'setidom' && e.u !== example.source) (treeEdges.add(e.value + '>' + e.u), e.old && treeEdges.add(e.old + '>' + e.u));
  const tree = new GraphView(T, {nodes: b.at, scale: b.scale, weights: false, edges: [...treeEdges].map(s => [s[0], s[2], 0])});
  F.put('stage', g.root).put('stage2', tree.root);

  const shown = new Set<string>();
  let rank = 0;
  const extra = (e: GraphEvent) => {
    if (e.t === 'order') return g.label(e.u, String(rank++), T.sub);
    if (e.t !== 'setidom') return undefined;
    return (function* () {
      if (!shown.has(e.u)) {
        shown.add(e.u);
        yield* tree.showNode(e.u);
      }
      if (e.u === example.source) return;
      if (e.old === e.value) {
        yield* tree.pulse(e.u, T.final);
        return;
      }
      if (e.old) yield* tree.hideEdge(e.old, e.u);
      yield* tree.showEdge(e.value, e.u);
      yield* tree.setEdge(e.value, e.u, 'tree', 0.2);
    })();
  };

  yield* F.enter(g.appear());
  yield* F.cap.say('Number the vertices in reverse postorder, then sweep over them again and again: each takes the common ancestor of its predecessors’ idom chains.');
  const rounds = events.filter(e => e.t === 'round').length;
  yield* playGraph({T, g, code: F.code, cap: F.cap, extra, keepTree: true}, events, {
    lines: {
      order: 'Input:',
      setidom: (e: {u: string}) => (e.u === 'r' ? '$\\mathrm{idom}(r)\\gets r$' : 'if $\\mathrm{idom}(v)\\ne q$'),
      process: '$q\\gets$ the first predecessor',
      meet: 'Intersect}(p,q)',
      round: 'until not',
      finish: 'until not',
    } as never,
    say: {
      order: e => `${e.u} is number ${rank} in reverse postorder.`,
      setidom: e => (e.u === 'r' ? 'The root is its own immediate dominator.' : e.old === e.value ? `idom(${e.u}) stays ${e.value}.` : e.old ? `idom(${e.u}) changes from ${e.old} to ${e.value}.` : `idom(${e.u}) = ${e.value}.`),
      round: e => (e.changed ? `Pass ${e.i} is over: ${e.changed} value${e.changed > 1 ? 's' : ''} set or changed, so another pass is needed.` : `Pass ${e.i} changed nothing: the iteration stops.`),
      finish: () => `The dominator tree: r over a, b, c, e; e over d; d over f. Every route from r to f passes e and d. (${result.passes} passes)`,
    },
    key: {
      order: e => (e.u === 'f' ? 'Reverse postorder r, a, b, c, e, d, f, numbered 0 to 6.' : null),
      setidom: e => (e.u === 'c' && e.old === null ? 'Pass 1: e has no value yet, so c gets b as its idom, which is wrong.' : e.u === 'c' && e.old === 'b' ? 'Pass 2: the fingers from e and b meet at r, so idom(c) changes from b to r.' : null),
      round: e => (e.i === 1 ? 'Pass 1 done: six values set, one of them wrong.' : e.i === rounds ? 'Pass 3 changes nothing: the dominator tree is final.' : null),
    },
    slow: {setidom: e => e.u === 'c' && e.old !== e.value, round: () => true},
  });
});
