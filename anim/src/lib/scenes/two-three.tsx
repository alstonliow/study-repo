// The scene body of the 2-3 tree: the frame, a tree of boxes with one or two keys each (three for a moment, before a split), a key
// chip that walks down a search path, then the run through playTree. Like treeScene; the carried key fades when a search ends,
// so the next search starts with a fresh chip.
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

export interface TwoThreeSceneOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  intro: string;
  beats: (events: TreeEvent[]) => Beats<TreeEvent, TreeCtx>;
}

export function* twoThreeScene<I>(view: View2D, o: TwoThreeSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6});
  numbered(F.code);
  const tree = new TreeView(T, F.L.stage, {radius: 44, keyW: 112});
  const badge = new CompareBadge(T);
  F.put('stage', tree.root);
  F.root.add(badge.root);
  yield* F.enter();
  yield* F.cap.say(o.intro);
  yield* playTree({
    tree, code: F.code, cap: F.cap, badge, carry: true,
    after: e => (e.t === 'found' ? tree.carry(null) : undefined),
  }, events, o.beats(events));
}
