// A tree view for augmented trees: the stored field of a node (size, max) is written inside the node under its key, so it never
// meets a neighbour; boxed nodes (an interval [lo,hi]) are an option; `mark` gives nodes a state that `idle` returns to.
import {Txt} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {type DState} from '../diagram';
import {roll, ring} from '../fx';
import {TreeView} from '../families/tree';
import type {TreeShape} from '../families/tree-events.ts';
import {DUR} from '../motion.ts';
import {FONT, FS, type Theme} from '../theme';
import type {Box} from '../layouts.ts';

export class AugView extends TreeView {
  private readonly marks = new Map<string, DState>();
  private readonly inner = new Map<string, Txt>();

  constructor(T: Theme, box: Box, private readonly o: {skip?: string[]; boxed?: boolean; radius?: number; keyW?: number; keyH?: number; levelH?: number; slotW?: number} = {}) {
    super(T, box, {radius: o.radius ?? 48, keyW: o.keyW, levelH: o.levelH, slotW: o.slotW});
    if (o.keyH) (this as {kh: number}).kh = o.keyH;
  }

  override spec(s: TreeShape) {
    const sp = super.spec(s);
    if (this.o.boxed) for (const n of sp.nodes) n.shape = 'box';
    return sp;
  }

  /** Nodes keep `state` as their resting look until `unmark`. */
  *mark(ids: string[], state: DState) {
    for (const id of ids) this.marks.set(id, state);
    yield* all(...ids.map(id => this.setNode(id, this.state(id) === 'current' ? 'current' : 'idle')));
  }
  *unmark(ids: string[] = [...this.marks.keys()]) {
    for (const id of ids) this.marks.delete(id);
    yield* all(...ids.filter(id => this.has(id)).map(id => this.setNode(id, this.state(id) === 'current' ? 'current' : 'idle')));
  }

  /** Every node back to its resting look (marks and a settled `final` too). */
  *reset() {
    this.marks.clear();
    yield* all(...this.ids().map(id => this.setNode(id, 'idle')));
  }

  override *setNode(id: string, s: DState, dur: number = DUR.move, own = false) {
    const m = this.marks.get(id);
    const t = s === 'idle' && m ? m : s;
    yield* all(super.setNode(id, t, dur, own), this.ink(id, t, dur));
  }

  private *ink(id: string, s: DState, dur: number) {
    const t = this.inner.get(id);
    if (!t) return;
    const n = this.N.get(id)!;
    yield* t.fill(this.style(s === 'idle' ? n.base : s).ink, dur);
  }

  /** The field's value in the node, under the key; a new value rolls in. */
  override *field(id: string, name: string, value: string | number) {
    if (this.o.skip?.includes(name)) return; // a value the scene shows elsewhere
    const n = this.N.get(id)!;
    let t = this.inner.get(id + name);
    const text = String(value);
    if (!t) {
      const dy = this.o.boxed ? 28 : 25;
      n.keys.forEach(k => k.y(k.y() - dy * 0.85));
      t = (<Txt text={text} y={dy} fontFamily={FONT.serif} fontSize={FS.min} fill={this.style(n.state === 'idle' ? n.base : n.state).ink} />) as Txt;
      n.g.add(t);
      this.inner.set(id + name, t);
      this.inner.set(id, t);
      t.opacity(0);
      yield* t.opacity(1, DUR.quick);
    } else yield* roll(t, text, undefined, DUR.move);
    yield* ring(this.fx, this.pos(id), this.r, this.T.update, DUR.move);
  }
}
