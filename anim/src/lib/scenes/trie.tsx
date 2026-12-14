// The scene body of tries: the frame, a trie drawn by the tree view (letters on the links, thick nodes where a word ends),
// then the run of the algorithm through playTree.
import {Node, Rect, Txt} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import {Vector2, all} from '@motion-canvas/core';
import {fly} from '../fx';
import {DUR} from '../motion.ts';
import {look} from '../states.ts';
import {FONT, FS} from '../theme';
import {type Algorithm, collect} from '../algo.ts';
import {useFrame} from '../frame';
import {TreeView} from '../families/tree';
import type {TreeEvent} from '../families/tree-events.ts';
import {type TreeCtx, playTree} from '../families/tree-play';
import type {Beats} from '../beats';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';
import {numbered} from './hash';

export interface TrieSceneOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  intro: string;
  beats: (events: TreeEvent[]) => Beats<TreeEvent, TreeCtx>;
}

export function* trieScene<I>(view: View2D, o: TrieSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6});
  numbered(F.code);
  const B = F.L.stage;
  const trie = new TreeView(T, {...B, h: B.h - 112}, {radius: 36});
  // the stored words S: a pill flies from the node where a word ends into this strip
  const strip = (<Node />) as Node;
  const y = B.y + B.h - 48, x0 = B.x + 190, pitch = 128;
  strip.add(<Txt text="S =" fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} position={[B.x + 60, y]} />);
  F.put('stage', trie.root, strip);
  const L = look(T, 'final');
  let n = 0;
  yield* F.enter();
  yield* F.cap.say(o.intro);
  yield* playTree({
    tree: trie, code: F.code, cap: F.cap,
    after: e => {
      if (e.t !== 'shape' || e.how !== 'replace' || !e.at) return undefined;
      const w = e.at, to = new Vector2([x0 + n++ * pitch, y]);
      const pill = (<Node position={to} opacity={0}><Rect width={104} height={56} radius={10} fill={L.fill} stroke={L.stroke} lineWidth={L.width} /><Txt text={w} fontFamily={FONT.serif} fontSize={FS.body} fill={L.ink} /></Node>) as Node;
      strip.add(pill);
      return (function* () {
        yield* all(fly(trie.fx, w, trie.pos(w), to, {font: FONT.serif, size: FS.body, color: T.final}, DUR.travel));
        yield* pill.opacity(1, DUR.quick);
      })();
    },
  }, events, o.beats(events));
}
