// The scene body of the AVL insertion: the frame, a binary tree with heights on its nodes, a key chip that walks down and becomes a
// leaf, then the climb of the repair loop (names X, heights rolling in, rotations that swing) through playTree. Like treeScene, and the
// node the walk ended at is released as soon as the leaf is attached, so the loop's own marker is the only one left.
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

export interface AvlSceneOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  intro: string;
  beats: (events: TreeEvent[]) => Beats<TreeEvent, TreeCtx>;
  radius?: number;
}

export function* avlScene<I>(view: View2D, o: AvlSceneOptions<I>) {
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
  let last: string | null = null;
  yield* playTree({
    tree, code: F.code, cap: F.cap, badge, carry: true,
    after: e => {
      if (e.t === 'op') last = null;
      if (e.t === 'visit') last = e.id;
      return e.t === 'shape' && e.how === 'insert' && last ? tree.setNode(last, 'idle') : undefined;
    },
  }, events, o.beats(events));
}
