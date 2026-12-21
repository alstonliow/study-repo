// The scene body of the tree-with-an-array scenes (Euler tour, heavy-light decomposition): the tree on the upper stage with its variables
// dock, the array it is laid out in on the lower stage, then the run through playTree. The scene's `after` writes cells, sets
// variables and marks nodes; the array is not linked to the walk by a slot function, since the position of a vertex comes from the run.
import {Node, Rect, Txt} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import type {ThreadGenerator} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import type {Beats} from '../beats';
import {useFrame, type Frame} from '../frame';
import {ArrayView} from '../families/array';
import type {TreeEvent} from '../families/tree-events.ts';
import {type TreeCtx, playTree} from '../families/tree-play';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import type {Box} from '../layouts.ts';
import {FONT, FS, type Theme, useTheme} from '../theme';
import {roll} from '../fx';
import {CompareBadge} from '../widgets';
import {AugView} from './augview';
import {numbered, procedurePanels} from './hash';

export interface TourCtx {
  T: Theme;
  F: Frame;
  tree: AugView;
  arr: ArrayView;
  events: TreeEvent[];
}
export interface TourOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  intro: string;
  cells: (number | null)[];
  vars: string[];
  procedures?: [number, number][];
  radius?: number;
  levelH?: number;
  skip?: string[]; // field names the scene shows elsewhere
  room?: {above: number; below: number}; // free px above the cells and under the indices (default 24, 24)
  split?: number;
  after: (c: TourCtx) => (e: TreeEvent, i: number) => ThreadGenerator | undefined;
  beats: (events: TreeEvent[]) => Beats<TreeEvent, TreeCtx>;
}

export function* tourScene<I>(view: View2D, o: TourOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'C', {split: o.split ?? 0.7, vars: true, speed: 0.6, code: !o.procedures});
  numbered(F.code);
  const code = o.procedures ? procedurePanels(T, F.root, F.L.code, o.procedures) : F.code!;
  const tree = new AugView(T, F.L.stage, {radius: o.radius ?? 40, skip: o.skip, keyW: 76, levelH: o.levelH ?? 112, slotW: 120});
  const arr = new ArrayView(T, o.cells as number[], F.L.stage2!, {indices: 0, room: o.room ?? {above: 24, below: 24}});
  F.put('stage', tree.root).put('stage2', arr.root);
  F.vars!.declare(...o.vars);
  const badge = new CompareBadge(T);
  F.root.add(badge.root);
  const run = o.after({T, F, tree, arr, events});
  let i = 0;
  yield* F.enter(arr.appear(), o.procedures ? code.root.opacity(1, DUR.travel) : undefined);
  yield* F.cap.say(o.intro);
  yield* playTree({tree, code, cap: F.cap, badge, after: e => run(e, i++)}, events, o.beats(events));
}

/** The edges of a tree given by a parent array (0 for the root), as pairs of node ids. */
export const treeEdges = (parent: number[], id: (v: number) => string): [string, string][] =>
  parent.flatMap((p, k): [string, string][] => (p ? [[id(p), id(k + 1)]] : []));

/**
 * Small labels beside the nodes of a tree (s = 3, h = 1) for trees whose nodes are too small to hold a second line. Each label takes the
 * first side of its node, in the order right, left, lower left, upper right, lower right, upper left, where it crosses no edge and
 * meets no other node or label; if no side is clear it stays on the right, on a small plate in the page colour.
 */
export class Tags {
  readonly root = (<Node />) as Node;
  private readonly T = new Map<string, Txt>();
  private at?: Map<string, {x: number; y: number; plate: boolean}>;

  /** `chars`: the longest label, in characters (sets the room a label needs); `bounds`: the region labels must stay in. */
  constructor(private readonly theme: Theme, private readonly tree: AugView, private readonly edges: [string, string][], private readonly chars = 4, private readonly bounds?: Box) {}

  private place() {
    const tree = this.tree, r = tree.r, w = FS.min * 0.62 * this.chars, h = FS.min * 1.15, pad = 6;
    const ids = tree.ids(), P = new Map(ids.map(id => [id, tree.pos(id)]));
    const sides: [number, number][] = [[1, 0], [-1, 0], [-0.7, 0.7], [0.7, -0.7], [0.7, 0.7], [-0.7, -0.7]];
    type Box = {x0: number; y0: number; x1: number; y1: number};
    const placed: Box[] = [];
    const out = new Map<string, {x: number; y: number; plate: boolean}>();
    const inBox = (b: Box, x: number, y: number) => x >= b.x0 - pad && x <= b.x1 + pad && y >= b.y0 - pad && y <= b.y1 + pad;
    const hitsEdge = (b: Box) =>
      this.edges.some(([a, c]) => {
        const A = P.get(a), C = P.get(c);
        if (!A || !C) return false;
        for (let t = 0; t <= 1; t += 0.04) if (inBox(b, A.x + (C.x - A.x) * t, A.y + (C.y - A.y) * t)) return true;
        return false;
      });
    const hitsNode = (b: Box, self: string) =>
      ids.some(q => {
        if (q === self) return false;
        const c = P.get(q)!;
        const dx = Math.max(b.x0 - c.x, 0, c.x - b.x1), dy = Math.max(b.y0 - c.y, 0, c.y - b.y1);
        return Math.hypot(dx, dy) < r + 4;
      });
    for (const id of ids) {
      const p = P.get(id)!;
      let pick: {x: number; y: number; plate: boolean} | undefined;
      // first a side that crosses no edge; failing that, a side on a plate in the page colour
      for (const plate of [false, true]) {
        for (const [sx, sy] of sides) {
          if (pick) break;
          const cx = sy === 0 ? p.x + sx * (r + 6 + w / 2) : p.x + Math.sign(sx) * (r * 0.7 + 4 + w / 2);
          const cy = sy === 0 ? p.y : p.y + Math.sign(sy) * (r * 0.7 + 4 + h / 2);
          const b = {x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2};
          const bd = this.bounds;
          if (bd && (b.x0 < bd.x + 8 || b.x1 > bd.x + bd.w - 8 || b.y0 < bd.y + 8 || b.y1 > bd.y + bd.h - 8)) continue;
          if ((!plate && hitsEdge(b)) || hitsNode(b, id) || placed.some(o => o.x0 < b.x1 + pad && o.x1 > b.x0 - pad && o.y0 < b.y1 + pad && o.y1 > b.y0 - pad)) continue;
          pick = {x: cx, y: cy, plate};
          placed.push(b);
        }
      }
      if (!pick) {
        const cx = p.x + r + 6 + w / 2;
        pick = {x: cx, y: p.y, plate: true};
        placed.push({x0: cx - w / 2, y0: p.y - h / 2, x1: cx + w / 2, y1: p.y + h / 2});
      }
      out.set(id, pick);
    }
    return out;
  }

  *set(id: string, text: string) {
    this.at ??= this.place();
    let t = this.T.get(id);
    if (!t) {
      const a = this.at.get(id)!;
      t = (<Txt text={text} fontFamily={FONT.serif} fontSize={FS.min} fill={this.theme.sub} position={[a.x, a.y]} opacity={0} />) as Txt;
      this.T.set(id, t);
      if (a.plate) this.root.add(<Rect width={FS.min * 0.62 * this.chars + 12} height={FS.min * 1.15} radius={6} fill={this.theme.bg} position={[a.x, a.y]} />);
      this.root.add(t);
      yield* t.opacity(1, DUR.quick);
    } else yield* roll(t, text, undefined, DUR.move);
  }
}
