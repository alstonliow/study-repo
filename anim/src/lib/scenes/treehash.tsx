// The scene of tree hashing: two rooted trees side by side, bottom-up values on their vertices, and for the canonical ids the dictionary
// strip under them. The two scenes (ids, hash) differ in their algorithm, lines and sentences.
import type {View2D} from '@motion-canvas/2d';
import {collect, type Algorithm} from '../algo.ts';
import {useFrame} from '../frame';
import {GraphView} from '../families/graph';
import type {GraphEvent} from '../families/graph-events.ts';
import {playGraph} from '../families/graph-play';
import type {HashInput} from '../families/treehash-events.ts';
import {fitTier} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DictStrip} from '../panels';
import {useTheme} from '../theme';
import type {Beats} from '../beats';
import type {GraphCtx} from '../families/graph-play';

export interface TreeHashScene {
  algorithm: Algorithm<HashInput, GraphEvent, unknown>;
  example: HashInput;
  /** Show the dictionary of ids under the trees. */
  dict: boolean;
  intro: string;
  beats: Beats<GraphEvent, GraphCtx>;
}

// T1 on the left, T2 on the right; y up
const POINTS: Record<string, [number, number]> = {
  a: [1.7, 3], b: [0.5, 2], c: [2.4, 2], d: [3.7, 2], e: [0, 1], f: [1, 1], g: [2.4, 1],
  h: [7.2, 3], i: [5.9, 2], j: [7.2, 2], k: [8.6, 2], l: [5.9, 1], m: [8.1, 1], n: [9.1, 1],
};

export function* treeHashScene(view: View2D, S: TreeHashScene) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const {events} = collect(S.algorithm.run(S.example));
  const F = useFrame(T, view, 'A', {aux: S.dict ? 120 : false});
  const {at, scale} = fitTier(F.L.stage, POINTS, {room: [56, 24]});
  const edges = S.example.trees.flatMap(t => Object.entries(t.children).flatMap(([u, cs]) => cs.map(c => [u, c, 1] as [string, string, number])));
  const g = new GraphView(T, {nodes: at, scale, weights: false, directed: false, tagSides: true, tagBelow: Object.keys(POINTS).filter(v => !edges.some(e => e[0] === v)), edges});
  F.put('stage', g.root);
  const dict = S.dict ? new DictStrip(T, {box: F.L.aux!, max: 4}) : undefined;
  if (dict) F.put('aux', dict.root);

  yield* F.enter(g.appear());
  yield* F.cap.say(S.intro);
  if (dict) yield* F.show(dict.root);
  yield* playGraph({T, g, code: F.code, cap: F.cap, dict, keepTree: true}, events, S.beats);
}
