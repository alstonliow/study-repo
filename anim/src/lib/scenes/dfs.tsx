// The scene of a depth-first search on a small digraph: discovery and finishing times on the vertices, edge classes,
// and for topological sort the order strip. Variants (one visit, Full-DFS, topological sort, cycle detection)
// differ in the graph, the pseudocode lines and the sentences.
import type {View2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {collect, type Algorithm} from '../algo.ts';
import {useFrame} from '../frame';
import {CallStackView} from '../families/callstack';
import {EdgeLegend, type EdgeKind} from '../families/edge-legend';
import {GraphView, OrderStrip, type GraphSpec} from '../families/graph';
import type {GraphEvent, WeightedGraph} from '../families/graph-events.ts';
import {playGraph, type GraphCtx} from '../families/graph-play';
import type {Beats} from '../beats';
import {fitTier, stack} from '../layouts.ts';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';

export interface DfsScene {
  algorithm: Algorithm<WeightedGraph, GraphEvent, unknown>;
  example: WeightedGraph;
  /** Vertex coordinates in the figure's units (y up). */
  points: Record<string, [number, number]>;
  /** Vertices whose time tag sits below, and edges bent (key `uv`: [degrees, weight position]). */
  below?: string[];
  bend?: Record<string, number>;
  intro: string;
  /** Show the topological order strip under the graph. */
  order?: boolean;
  /** Show the call stack of visit(u) beside the graph (the pseudocode shows visit). */
  calls?: boolean;
  /** Which of d and f the vertices show (default both). */
  times?: 'df' | 'f';
  /** An undirected graph (edges without arrowheads, found from either end), the names of the two badges, the legend's entries. */
  undirected?: boolean;
  badges?: GraphSpec['badges'];
  legend?: [EdgeKind, string][];
  beats: Beats<GraphEvent, GraphCtx>;
}

export function* dfsScene(view: View2D, S: DfsScene) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const times = S.times ?? 'df';
  const F = useFrame(T, view, 'A', {aux: S.order ? 176 : 72, side: S.calls ? 264 : undefined});
  // a loop leans out to the right of its vertex: leave room for it
  const loops = S.example.edges.filter(e => e[0] === e[1]);
  const wide: Record<string, [number, number]> = {...S.points};
  if (loops.length) wide.__room = [Math.max(...Object.values(S.points).map(p => p[0])) + 0.6, S.points[loops[0][0]][1]];
  // the time badges stand out to both sides of a vertex: keep them inside the stage
  const {at, scale} = fitTier({...F.L.stage, x: F.L.stage.x + 16, w: F.L.stage.w - 32}, wide, S.badges?.clear ? {room: [32, 20]} : {});
  delete at.__room;
  const g = new GraphView(T, {nodes: at, scale, weights: false, tagBelow: S.below, times, directed: S.undirected ? false : undefined, badges: S.badges && {...S.badges, bounds: F.L.stage},
    edges: S.example.edges.map(([u, v, w]) => (S.bend?.[u + v] ? [u, v, w, S.bend[u + v]] : [u, v, w]))});
  const [stripBox, legendBox] = S.order ? stack(F.L.aux!, [80, 0]) : [undefined, F.L.aux!];
  const strip = S.order ? new OrderStrip(T, {box: stripBox!, label: 'order'}) : undefined;
  const legend = new EdgeLegend(T, legendBox, S.legend);
  const {events} = collect(S.algorithm.run(S.example));
  let depth = 0, most = 1;
  for (const e of events) {
    if (e.t === 'discover') most = Math.max(most, ++depth);
    if (e.t === 'close') depth--;
  }
  const calls = S.calls ? new CallStackView(T, F.L.stage2!, {depth: most, maxTier: 1}) : undefined;
  F.put('stage', g.root);
  if (strip) F.put('aux', strip.root);
  F.put('aux', legend.root);
  if (calls) F.put('stage2', calls.root);

  yield* F.enter(g.appear());
  yield* F.cap.say(S.intro);
  yield* all(F.show(legend.root), strip ? F.show(strip.root) : undefined, calls ? calls.appear() : undefined);
  yield* playGraph({T, g, code: F.code, strip, cap: F.cap, legend, calls, times, keepTree: true}, events, S.beats);
}
