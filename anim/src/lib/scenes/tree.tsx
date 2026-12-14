// The scene body of the search-tree family: the frame, a binary tree drawn by the tree view (a key chip walking down, names z p g u
// on the nodes, rotations that swing), then the run of the algorithm through playTree.
import type {View2D} from '@motion-canvas/2d';
import {type Algorithm, collect} from '../algo.ts';
import type {Beats} from '../beats';
import {useFrame} from '../frame';
import {TreeView} from '../families/tree';
import type {TreeEvent} from '../families/tree-events.ts';
import {type TreeCtx, playTree} from '../families/tree-play';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';
import {CompareBadge} from '../widgets';
import {numbered} from './hash';

export interface TreeSceneOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  intro: string;
  beats: (events: TreeEvent[]) => Beats<TreeEvent, TreeCtx>;
  radius?: number;
  carry?: boolean;
}

export function* treeScene<I>(view: View2D, o: TreeSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6});
  numbered(F.code);
  const tree = new TreeView(T, F.L.stage, {radius: o.radius ?? 44});
  const badge = new CompareBadge(T);
  F.put('stage', tree.root);
  F.root.add(badge.root);
  yield* F.enter();
  yield* F.cap.say(o.intro);
  yield* playTree({tree, code: F.code, cap: F.cap, badge, carry: o.carry}, events, o.beats(events));
}
