// The scene of a depth-first search on a small digraph: discovery and finishing times on the vertices, edge classes,
// and for topological sort the order strip. Variants (one visit, Full-DFS, topological sort, cycle detection)
// differ in the graph, the pseudocode lines and the sentences.
import type {View2D} from '@motion-canvas/2d';
import {collect, type Algorithm} from '../algo.ts';
import {useFrame} from '../frame';
import {GraphView, OrderStrip} from '../families/graph';
import type {GraphEvent, WeightedGraph} from '../families/graph-events.ts';
import {playGraph, type GraphCtx} from '../families/graph-play';
import type {Beats} from '../beats';
import {fitTier} from '../layouts.ts';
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
  beats: Beats<GraphEvent, GraphCtx>;
}

export function* dfsScene(view: View2D, S: DfsScene) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: S.order ? 120 : false});
  // a loop leans out to the right of its vertex: leave room for it
  const loops = S.example.edges.filter(e => e[0] === e[1]);
  const wide: Record<string, [number, number]> = {...S.points};
  if (loops.length) wide.__room = [Math.max(...Object.values(S.points).map(p => p[0])) + 0.5, S.points[loops[0][0]][1]];
  const {at, scale} = fitTier(F.L.stage, wide);
  delete at.__room;
  const g = new GraphView(T, {nodes: at, scale, weights: false, tagBelow: S.below,
    edges: S.example.edges.map(([u, v, w]) => (S.bend?.[u + v] ? [u, v, w, S.bend[u + v]] : [u, v, w]))});
  const strip = S.order ? new OrderStrip(T, {box: F.L.aux!, label: 'order'}) : undefined;
  F.put('stage', g.root);
  if (strip) F.put('aux', strip.root);

  yield* F.enter(g.appear());
  yield* F.cap.say(S.intro);
  if (strip) yield* F.show(strip.root);
  const {events} = collect(S.algorithm.run(S.example));
  yield* playGraph({T, g, code: F.code, strip, cap: F.cap}, events, S.beats);
}
