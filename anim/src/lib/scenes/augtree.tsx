// The scene body of the augmented trees (interval tree, range counting, tree DP): the frame, a tree view that the scene sets up
// (fields beside the nodes, extra panels), then the run of the algorithm through playTree with the scene's own motion in `after`.
import type {View2D} from '@motion-canvas/2d';
import type {ThreadGenerator} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import type {Beats} from '../beats';
import {useFrame, type Frame} from '../frame';
import type {TreeView} from '../families/tree';
import type {TreeEvent} from '../families/tree-events.ts';
import {type TreeCtx, playTree} from '../families/tree-play';
import {resetMarks} from '../marks';
import {type Theme, useTheme} from '../theme';
import {CompareBadge} from '../widgets';
import {numbered} from './hash';

export interface AugSetup {
  tree: TreeView;
  after?: (e: TreeEvent) => ThreadGenerator | undefined;
}
export interface AugOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  intro: string;
  aux?: number; // height of the band under the stage (default none)
  /** Build the views, add them to the frame regions (F.put) and return the tree view. */
  setup: (c: {T: Theme; F: Frame; events: TreeEvent[]}) => AugSetup;
  beats: (events: TreeEvent[]) => Beats<TreeEvent, TreeCtx>;
}

export function* augScene<I>(view: View2D, o: AugOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: o.aux ?? false, speed: 0.6});
  numbered(F.code);
  const S = o.setup({T, F, events});
  const badge = new CompareBadge(T);
  F.root.add(badge.root);
  yield* F.enter();
  yield* F.cap.say(o.intro);
  yield* playTree({tree: S.tree, code: F.code, cap: F.cap, badge, after: S.after}, events, o.beats(events));
}
