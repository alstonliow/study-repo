// The scene body of binary trees and search trees without rebalancing (traversal, successor, insert and delete, find, select and rank):
// the tree view of the family plus what these scenes add to it, in this file only:
//   - an order rail under the tree: the output keys DROP straight down onto it, in the column of their node (a tree's x is its traversal rank)
//   - subtree sizes under the nodes (field 'size'), and one variable (i, r) in a pill at the top left of the stage that rolls to its new value
//   - a search for a missing key: the key flies into a dashed ghost node at the empty child
//   - marks that survive the walk (output keys stay final), and a reset between operations
import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInCubic, tween, waitFor} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import type {Beats} from '../beats';
import {TreeView} from '../families/tree';
import type {Key, TreeEvent} from '../families/tree-events.ts';
import {type TreeCtx, playTree} from '../families/tree-play';
import {fly, ring, roll} from '../fx';
import {useFrame} from '../frame';
import {type Box, SPACE} from '../layouts.ts';
import {DUR, EASE, arc} from '../motion.ts';
import {resetMarks} from '../marks';
import {FONT, FS, type Theme, useTheme} from '../theme';
import {CompareBadge, face} from '../widgets';
import {numbered} from './hash';

const RAIL = 112; // the height under the tree taken by the order rail

export class BstView extends TreeView {
  private readonly sizes = new Map<string, Rect>();
  private rail = 0; // y of the order rail's line, when there is one
  private ghosts: Node[] = [];

  constructor(T: Theme, private readonly area: Box, o: {radius?: number; levelH?: number} = {}) {
    super(T, area, o);
  }

  /** Fields: `size` is a small pill under the node; any other name is the one variable of the scene, a pill at the top left of the stage. */
  *field(id: string, name: string, value: Key) {
    if (name !== 'size') return yield* this.variable(name, value);
    const n = this.N.get(id)!, h = this.half(id);
    const text = `size ${value}`;
    let pill = this.sizes.get(id);
    if (!pill) {
      const t = (<Txt text={text} fontFamily={FONT.serif} fontSize={FS.min} fill={this.T.ink} />) as Txt;
      pill = (<Rect layout padding={[2, 12]} radius={20} fill={this.T.bg} stroke={this.T.sub} lineWidth={2} y={h.y + SPACE.xs + 22}
                    opacity={0}>{t}</Rect>) as Rect;
      n.g.add(pill);
      this.sizes.set(id, pill);
      yield* pill.opacity(1, DUR.quick);
      yield* ring(this.fx, this.pos(id).addY(h.y + SPACE.xs + 22), 26, this.T.update, DUR.move);
      return;
    }
    const t = pill.children()[0] as Txt;
    yield* all(roll(t, text, this.T.ink, DUR.move), pill.stroke(this.T.update, DUR.quick));
    yield* pill.stroke(this.T.sub, DUR.move);
  }

  private pillAt: {pill: Rect; text: Txt; name: string} | null = null;
  private *variable(name: string, value: Key) {
    const text = `${name} = ${value}`;
    const T = this.T;
    if (!this.pillAt) {
      const t = (<Txt text={text} fontFamily={FONT.serif} fontStyle="italic" fontSize={FS.label} fill={T.ink} />) as Txt;
      const pill = (<Rect layout padding={[4, 18]} radius={28} fill={T.bg} stroke={T.frontier} lineWidth={4}
                          position={[this.area.x + SPACE.m, this.area.y + 44]} offset={[-1, 0]} opacity={0}>{t}</Rect>) as Rect;
      this.fx.add(pill);
      this.pillAt = {pill, text: t, name};
      yield* pill.opacity(1, DUR.quick);
      return;
    }
    const p = this.pillAt;
    p.name = name;
    yield* all(roll(p.text, text, T.ink, DUR.move), p.pill.stroke(T.update, DUR.quick));
    yield* p.pill.stroke(T.frontier, DUR.move);
  }

  /** The order rail: a line with an arrow under the tree; keys land on it. */
  makeRail(y: number): Node {
    this.rail = y;
    const x0 = this.area.x + SPACE.l, x1 = this.area.x + this.area.w - SPACE.l;
    return (<Line points={[[x0, y], [x1, y]]} stroke={this.T.sub} lineWidth={4} endArrow arrowSize={16} />) as Line;
  }

  /** A copy of the node's key falls straight down onto the rail, in the node's column, and stays there. */
  *drop(id: string, color: string) {
    const from = this.keyPos(id), text = String(this.keys(id)[0]);
    const to = this.rail - 36;
    const t = (<Txt text={text} fontFamily={face(text)} fontSize={FS.body} fill={color} position={from} shadowColor={color} shadowBlur={16} />) as Txt;
    this.fx.add(t);
    yield* tween(DUR.travel * 1.3, v => t.y(from.y + (to - from.y) * easeInCubic(v)));
    yield* all(t.shadowBlur(0, DUR.quick), ring(this.fx, new Vector2(from.x, to), 30, color, DUR.move));
  }

  /** Every node back to idle (the marks of the last operation). */
  *clear() {
    yield* all(...this.ids().filter(id => this.state(id) !== 'idle').map(id => this.setNode(id, 'idle')));
    yield* all(...this.ghosts.map(g => g.opacity(0, DUR.quick)));
    this.ghosts.forEach(g => g.remove());
    this.ghosts = [];
  }

  /** A search that fell off the tree: the key flies into a dashed ghost node at the empty child of `id`, on `side`. */
  *ghost(id: string, side: 'l' | 'r', text: string) {
    const T = this.T;
    const link = [...this.L.values()][0];
    const dy = link ? Math.abs(this.pos(link.spec.to).y - this.pos(link.spec.from).y) : 120;
    const xs = [...new Set(this.ids().map(i => Math.round(this.pos(i).x)))].sort((a, b) => a - b);
    const dx = xs.length > 1 ? Math.min(...xs.slice(1).map((x, k) => x - xs[k])) : 80;
    const at = this.pos(id).add(new Vector2((side === 'l' ? -0.5 : 0.5) * dx, dy));
    const c = (<Circle size={2 * this.r} stroke={T.reject} lineWidth={5} lineDash={[12, 10]} position={at} opacity={0} />) as Circle;
    const dir = at.sub(this.pos(id)).normalized;
    const l = (<Line points={[this.pos(id).add(dir.scale(this.r + 4)), at.sub(dir.scale(this.r + 4))]} stroke={T.reject} lineWidth={4} lineDash={[12, 10]} opacity={0} />) as Line;
    this.fx.add([l, c]);
    this.ghosts.push(c, l);
    const from = this.chipAt() ?? this.pos(id);
    yield* all(c.opacity(1, DUR.move), l.opacity(1, DUR.move), this.carry(null));
    yield* fly(this.fx, text, from, at, {font: face(text), size: FS.body, color: T.reject}, DUR.travel);
    const k = (<Txt text={text} fontFamily={face(text)} fontSize={FS.body} fill={T.reject} position={at} />) as Txt;
    this.fx.add(k);
    this.ghosts.push(k);
    yield* ring(this.fx, at, this.r, T.reject, DUR.move);
  }
}

export interface BstSceneOptions<I> {
  algorithm: Algorithm<I, TreeEvent, unknown>;
  input: I;
  intro: string;
  beats: (events: TreeEvent[]) => Beats<TreeEvent, TreeCtx>;
  radius?: number;
  levelH?: number;
  carry?: boolean; // the searched key is a chip along the path
  badgeSide?: 'left' | 'right';
  rail?: boolean; // found events drop their key on an order rail
}

export function* bstScene<I>(view: View2D, o: BstSceneOptions<I>) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6});
  numbered(F.code);
  const B = F.L.stage;
  const tree = new BstView(T, o.rail ? {...B, h: B.h - RAIL} : B, {radius: o.radius, levelH: o.levelH});
  const badge = new CompareBadge(T);
  F.put('stage', tree.root);
  if (o.rail) F.put('stage', tree.makeRail(B.y + B.h - 40));
  F.root.add(badge.root);

  // what the scene tracks around the default choreography
  const out = new Set<string>(); // output keys keep their mark
  let ops = 0;
  let last = '', side: 'l' | 'r' = 'l', carried = '';
  const after = (e: TreeEvent): ThreadGenerator | undefined => {
    if (e.t === 'op') {
      carried = String(e.op.args[0] ?? '');
      if (ops++ > 0 && !o.rail) return tree.clear();
    }
    if (e.t === 'visit') last = e.id;
    if (e.t === 'compare') side = e.result === '<' ? 'l' : 'r';
    if (e.t === 'found' && o.rail && e.id) {
      out.add(e.id);
      return tree.drop(e.id, T.final);
    }
    if (e.t === 'found' && o.carry)
      return (function* () {
        if (e.id) yield* tree.carry(null);
        else yield* tree.ghost(last, side, carried);
      })();
    return undefined;
  };

  yield* F.enter();
  yield* F.cap.say(o.intro);
  yield* playTree({tree, code: F.code, cap: F.cap, badge, carry: o.carry, badgeSide: o.badgeSide, after, rest: o.rail ? id => (out.has(id) ? 'final' : 'idle') : undefined},
                  events, o.beats(events));
}

/** Key frames and slow motion for the events a scene gives a caption: `key` and `slow` entries of its Beats. */
export function keyFrames(keys: Map<TreeEvent, string>): Pick<Beats<TreeEvent, TreeCtx>, 'key' | 'slow'> {
  const key = (e: TreeEvent) => keys.get(e) ?? null;
  const slow = (e: TreeEvent) => keys.has(e);
  const types = ['op', 'build', 'visit', 'compare', 'shape', 'swap', 'recolor', 'field', 'found', 'name', 'done'] as const;
  return {
    key: Object.fromEntries(types.map(t => [t, key])) as Beats<TreeEvent, TreeCtx>['key'],
    slow: Object.fromEntries(types.map(t => [t, slow])) as Beats<TreeEvent, TreeCtx>['slow'],
  };
}

/** The key of a node id of these scenes (`n15`). */
export const keyOf = (id: string | null) => (id ? id.slice(1) : 'none');
