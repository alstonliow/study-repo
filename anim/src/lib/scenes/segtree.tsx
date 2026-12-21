// The scene body of the segment-tree scenes (segment tree, lazy propagation, mex): the frame with its variables dock, the tree of
// intervals with the stored value in each node and the position of every leaf under it, then the run through playTree. A scene
// gives the variables it shows, what each event does to them and to the nodes' marks (`after`), and the beats.
import {Node, Txt} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import {all, type ThreadGenerator} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import type {Beats} from '../beats';
import {useFrame, type Frame} from '../frame';
import type {TreeEvent} from '../families/tree-events.ts';
import {type TreeCtx, playTree} from '../families/tree-play';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {FONT, FS, type Theme, useTheme} from '../theme';
import {CompareBadge} from '../widgets';
import {AugView} from './augview';
import {numbered, procedurePanels} from './hash';

export interface SegCtx {
  T: Theme;
  F: Frame;
  tree: AugView;
  events: TreeEvent[];
}
export interface SegOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  intro: string;
  procedures?: [number, number][]; // the pseudocode one procedure at a time (hash.tsx procedurePanels)
  vars: string[];
  leaf?: (id: string) => string | null; // the label under a leaf (its position), null for an inner node
  radius?: number;
  after: (c: SegCtx) => (e: TreeEvent, i: number) => ThreadGenerator | undefined;
  beats: (events: TreeEvent[]) => Beats<TreeEvent, TreeCtx>;
}

export function* segScene<I>(view: View2D, o: SegOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, speed: 0.6, code: !o.procedures});
  numbered(F.code);
  const code = o.procedures ? procedurePanels(T, F.root, F.L.code, o.procedures) : F.code!;
  const st = F.L.stage;
  const tree = new AugView(T, {...st, y: st.y, h: st.h - 56}, {radius: o.radius ?? 40, keyW: 76, levelH: 128, slotW: 96});
  F.put('stage', tree.root);
  F.vars!.declare(...o.vars);
  const badge = new CompareBadge(T);
  F.root.add(badge.root);
  const labels = (<Node />) as Node;
  tree.root.add(labels);
  const run = o.after({T, F, tree, events});
  let i = 0;
  yield* F.enter(o.procedures ? code.root.opacity(1, DUR.travel) : undefined);
  yield* F.cap.say(o.intro);
  yield* playTree({tree, code, cap: F.cap, badge, after: e => {
    const k = i++;
    const own = run(e, k);
    if (e.t !== 'build' || !o.leaf) return own;
    return (function* () {
      const shape = e.tree;
      const added = Object.keys(shape.nodes).filter(id => o.leaf!(id) !== null).map(id => {
        const [x, y] = tree.pos(id).toArray();
        return (<Txt text={o.leaf!(id)!} fontFamily={FONT.serif} fontSize={FS.min} fill={T.sub} position={[x, y + tree.r + 28]} opacity={0} />) as Txt;
      });
      labels.add(added);
      yield* all(...added.map(t => t.opacity(1, DUR.move)), own ?? undefined);
    })();
  }}, events, o.beats(events));
}
