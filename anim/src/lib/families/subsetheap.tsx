import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all} from '@motion-canvas/core';
import {fly, ring} from '../fx';
import type {Box} from '../layouts.ts';
import {DUR, EASE} from '../motion.ts';
import {look, tint, type State} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';
import type {Entry} from './subsetheap-events.ts';

/**
 * The subsetheap view (round 8, `k-smallest-subset-sums`): a min-heap drawn as a tree whose nodes are subsets (the sum large, the indices of
 * the subset under it; the border says how the entry was made: start, extend or shift), and under the stage two rows: the array a with the
 * subset being handled lit, and the output of popped sums growing one chip at a time. A heap snapshot (the array of ids) moves every node
 * to the place of its index, so a sift is the nodes gliding.
 */
interface HNode {
  e: Entry;
  g: Node;
  rect: Rect;
  kind: 'start' | 'extend' | 'shift';
}

export class SubsetHeap {
  readonly root = (<Node />) as Node; // the stage: the heap
  readonly aux = (<Node />) as Node; // the array and the output
  readonly fx = (<Node />) as Node;
  private readonly links = (<Node />) as Node;
  private readonly nodes = new Map<number, HNode>();
  private readonly chips: {bg: Rect; tx: Txt}[] = [];
  private readonly outs: Rect[] = [];
  private readonly nw = 150;
  private readonly nh = 96;
  private readonly cw: number;
  private readonly rowX: number;
  private readonly rowY: number;
  private readonly outY: number;
  private outN = 0;

  constructor(private readonly T: Theme, private readonly stage: Box, aux: Box, readonly a: number[], readonly k: number, readonly slots: number) {
    // the slots of the heap, dashed and empty, with the links between them: the tree the entries move through
    for (let i = 0; i < slots; i++) {
      const c = this.pos(i);
      this.root.add(<Rect width={this.nw} height={this.nh} radius={14} position={c} stroke={tint(T.sub, 0.5)} lineWidth={2} lineDash={[8, 8]} />);
      if (i > 0) {
        const p = this.pos((i - 1) >> 1);
        this.root.add(<Line points={[p.addY(this.nh / 2), c.addY(-this.nh / 2)]} stroke={tint(T.sub, 0.35)} lineWidth={2} />);
      }
    }
    this.root.add(this.links);
    this.root.add(this.fx);
    this.cw = Math.min(88, Math.floor((aux.w - 140) / Math.max(a.length, k)));
    this.rowX = aux.x + 130;
    this.rowY = aux.y + 84;
    this.outY = aux.y + 186;
    this.aux.add(<Txt text="a" fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} position={[aux.x + 60, this.rowY]} />);
    this.aux.add(<Txt text="out" fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} position={[aux.x + 60, this.outY]} />);
    a.forEach((v, i) => {
      const p = new Vector2(this.rowX + i * (this.cw + 10) + this.cw / 2, this.rowY);
      const bg = (<Rect width={this.cw} height={this.cw * 0.8} radius={10} position={p} fill={tint(T.bg, 0)} stroke={T.sub} lineWidth={3} />) as Rect;
      const tx = (<Txt text={String(v)} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} position={p} />) as Txt;
      this.aux.add([bg, tx, <Txt text={String(i + 1)} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} position={p.add(new Vector2(0, -this.cw * 0.4 - 18))} />]);
      this.chips.push({bg, tx});
    });
    for (let i = 0; i < k; i++) {
      const p = new Vector2(this.rowX + i * (this.cw + 10) + this.cw / 2, this.outY);
      const r = (<Rect width={this.cw} height={this.cw * 0.8} radius={10} position={p} fill={tint(T.bg, 0)} stroke={T.sub} lineWidth={2} opacity={0.35} lineDash={[8, 8]} />) as Rect;
      this.aux.add(r);
      this.outs.push(r);
    }
    this.root.opacity(0);
    this.aux.opacity(0);
  }

  *appear() {
    yield* all(this.root.opacity(1, DUR.travel), this.aux.opacity(1, DUR.travel));
  }

  private pos(i: number): Vector2 {
    const level = Math.floor(Math.log2(i + 1)), width = 1 << level, within = i + 1 - width;
    const levels = 3;
    const lh = Math.min(150, (this.stage.h - 120) / (levels - 1));
    return new Vector2(this.stage.x + ((within + 0.5) / width) * this.stage.w, this.stage.y + 70 + level * lh);
  }

  private chipsFor(subset: number[], s: State | 'idle') {
    const T = this.T;
    return all(...this.chips.map((c, i) => {
      const on = subset.includes(i + 1);
      const L = look(T, on ? (s === 'idle' ? 'idle' : s) : 'idle');
      return all(c.bg.stroke(on ? L.stroke : T.sub, DUR.quick), c.bg.fill(on ? L.fill : tint(T.bg, 0), DUR.quick), c.bg.lineWidth(on ? Math.round(L.width * 0.6) : 3, DUR.quick));
    }));
  }

  private make(e: Entry, kind: 'start' | 'extend' | 'shift', at: Vector2): HNode {
    const T = this.T;
    const s: State = kind === 'extend' ? 'frontier' : kind === 'shift' ? 'update' : 'idle';
    const L = look(T, s);
    const rect = (<Rect width={this.nw} height={this.nh} radius={14} fill={L.fill} stroke={L.stroke} lineWidth={Math.round(L.width * 0.7)} />) as Rect;
    const g = (<Node position={at} opacity={0}>
      {rect}
      <Txt text={String(e.sum)} fontFamily={FONT.serif} fontSize={FS.body + 4} fill={T.ink} y={-20} />
      <Txt text={`{${e.subset.join(',')}}`} fontFamily={FONT.serif} fontSize={FS.small} fill={T.ink} y={26} />
    </Node>) as Node;
    this.root.add(g);
    return {e, g, rect, kind};
  }

  private *relink(heap: number[]) {
    const old = [...this.links.children()];
    yield* all(...old.map(l => (l as Line).opacity(0, DUR.quick)));
    for (const l of old) l.remove();
    heap.forEach((id, i) => {
      if (i === 0) return;
      const a = this.pos((i - 1) >> 1), b = this.pos(i);
      this.links.add(<Line points={[a.addY(this.nh / 2), b.addY(-this.nh / 2)]} stroke={this.T.sub} lineWidth={3} />);
    });
  }

  private *settle(heap: number[]) {
    yield* all(...heap.map((id, i) => this.nodes.get(id)!.g.position(this.pos(i), DUR.move, EASE.move)));
    yield* this.relink(heap);
  }

  /** A new entry: it appears under its parent's place (or at the root), the heap then moves every node to its slot. */
  *push(e: Entry, kind: 'start' | 'extend' | 'shift', heap: number[]) {
    const T = this.T;
    const n = this.make(e, kind, kind === 'start' ? this.pos(0) : this.pos(0).addY(-40));
    this.nodes.set(e.id, n);
    yield* all(n.g.opacity(1, DUR.move), this.chipsFor(e.subset, kind === 'shift' ? 'update' : 'frontier'));
    yield* this.settle(heap);
    yield* ring(this.fx, n.g.position(), 40, kind === 'shift' ? T.update : T.frontier, DUR.move);
  }

  /** The least entry leaves the heap: its sum flies to the output row, the last node takes the root and sifts down (the nodes glide). */
  *pop(e: Entry, rank: number, heap: number[]) {
    const T = this.T, n = this.nodes.get(e.id)!;
    this.nodes.delete(e.id);
    const slot = new Vector2(this.rowX + (rank - 1) * (this.cw + 10) + this.cw / 2, this.outY);
    const L = look(T, 'final');
    yield* all(n.rect.stroke(L.stroke, DUR.quick), this.chipsFor(e.subset, 'final'));
    yield* fly(this.fx, String(e.sum), n.g.position(), slot, {font: FONT.serif, size: FS.body, color: T.final}, DUR.travel);
    const o = this.outs[rank - 1];
    this.aux.add(<Txt text={String(e.sum)} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} position={slot} />);
    yield* all(n.g.opacity(0, DUR.quick), o.opacity(1, DUR.quick), o.stroke(L.stroke, DUR.quick), o.fill(L.fill, DUR.quick), o.lineDash([], DUR.quick));
    n.g.remove();
    yield* this.settle(heap);
  }
}
