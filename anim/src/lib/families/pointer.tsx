import {Circle, Node, Txt} from '@motion-canvas/2d';
import {Vector2, all, createSignal, tween} from '@motion-canvas/core';
import {Diagram, type DSpec, type DLink} from '../diagram';
import {roll} from '../fx';
import {type Box, SPACE, UNIT, centre, snap} from '../layouts.ts';
import {DUR, EASE} from '../motion.ts';
import {FONT, FS, type Theme} from '../theme';
import type {PtrShape} from './pointer-events.ts';

type Opts = {colW?: number; rowH?: number; radius?: number; keyW?: number; keyH?: number; fontSize?: number; tagX?: number; room?: {above?: number; below?: number}};

/**
 * The pointer view (meta/SPEC.md §18.4 item 5): a PtrShape (see the builders
 * in pointer-events.ts) drawn on a grid inside a stage box. `show` moves to
 * the shape after an insertion, a deletion, a union or a path compression;
 * a link whose end changes swings to its new target, nodes glide, and small
 * tags (a head, a size, a rank) roll to their new text.
 */
export class PointerView extends Diagram {
  constructor(T: Theme, box: Box, o: Opts = {}) {
    super(T, {keyW: 96, keyH: UNIT.row, ...o});
    // room kept free above and below the grid (the ways round of a circular list)
    const a = o.room?.above ?? 0, b = o.room?.below ?? 0;
    this.box = {...box, y: box.y + a, h: box.h - a - b};
    this.colW = o.colW;
    this.rowH = o.rowH;
    this.tagX = o.tagX ?? 0;
  }

  private readonly box: Box;
  private readonly colW?: number; // fixed px per grid column; default: spread to fill, at most 2 cells
  private readonly rowH?: number; // fixed px per grid row (a hash table: UNIT.cell, slots touching)
  private readonly tagX: number;
  private grid: {c0: number; c1: number; r0: number; r1: number} | null = null;
  private readonly tags = new Map<string, {down?: Txt; up?: Txt}>();

  /** Fix the grid's extent to that of these shapes, so the drawing never rescales or recentres between them. */
  pin(...shapes: PtrShape[]) {
    const ats = shapes.flatMap(s => Object.values(s.nodes).map(n => n.at));
    this.grid = {c0: Math.min(...ats.map(a => a[0])), c1: Math.max(...ats.map(a => a[0])), r0: Math.min(...ats.map(a => a[1])), r1: Math.max(...ats.map(a => a[1]))};
    return this;
  }

  /** Grid units to canvas: the shape spread to fill the stage box (or at the fixed pitch), centred. */
  spec(s: PtrShape): DSpec {
    const ats = Object.values(s.nodes).map(n => n.at);
    const g = this.grid ?? {c0: Math.min(...ats.map(a => a[0])), c1: Math.max(...ats.map(a => a[0])), r0: Math.min(...ats.map(a => a[1])), r1: Math.max(...ats.map(a => a[1]))};
    const {c0, c1, r0, r1} = g;
    const half = Math.max(this.r, this.kw / 2, UNIT.cell / 2);
    const fitW = c1 > c0 ? (this.box.w - 2 * (half + SPACE.l)) / (c1 - c0) : Infinity;
    const fitH = r1 > r0 ? (this.box.h - 2 * (half + SPACE.m)) / (r1 - r0) : Infinity;
    const colW = this.colW ?? Math.min(2 * UNIT.cell + SPACE.l, fitW);
    const rowH = this.rowH ?? Math.min(UNIT.level * 1.25, fitH);
    const [cx, cy] = centre(this.box);
    const at = ([c, r]: [number, number]): [number, number] =>
      [snap(cx + (c - (c0 + c1) / 2) * colW), snap(cy + (r - (r0 + r1) / 2) * (Number.isFinite(rowH) ? rowH : 0))];
    return {
      nodes: Object.entries(s.nodes).map(([id, n]) => ({id, at: at(n.at), keys: n.keys, shape: n.shape, label: n.label, state: n.state, dot: n.dot})),
      links: s.links,
    };
  }

  *build(s: PtrShape) {
    yield* this.appear(this.spec(s));
    this.fixSlots();
    yield* all(this.setTags(s), this.setSlots(s));
  }

  *show(s: PtrShape, dur: number = DUR.travel) {
    const spec = this.spec(s);
    const swings = this.swings(spec);
    this.fixSlots();
    yield* all(this.sync(spec, dur), ...swings);
    this.fixSlots();
    yield* all(this.setTags(s), this.setSlots(s));
  }

  /** The diagram reads a node's key labels when it syncs; a bucket has none, so it gets a stand-in that is never drawn. */
  private fixSlots() {
    for (const n of this.N.values()) if (n.spec.shape === 'slot' && !n.keys.length) n.keys.push((<Txt text={String(n.spec.keys[0] ?? '')} />) as Txt);
  }

  private readonly slots = new Map<string, {empty: Txt; dot: Circle}>();

  /** A bucket shows ∅ when its chain is empty and a dot when a chain hangs from it: the dot pops in, the ∅ goes. */
  private *setSlots(s: PtrShape) {
    const T = this.T, jobs = [];
    for (const [id, n] of Object.entries(s.nodes)) {
      const refs = this.N.get(id);
      if (!refs || n.shape !== 'slot') continue;
      let o = this.slots.get(id);
      if (!o) {
        const own = refs.g.children()[1];
        own?.opacity(0);
        const empty = (<Txt text="∅" fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} />) as Txt;
        const dot = (<Circle size={14} fill={T.ink} scale={0} />) as Circle;
        refs.g.add([empty, dot]);
        o = {empty, dot};
        this.slots.set(id, o);
        const e = n.keys[0] === '∅';
        empty.opacity(e ? 1 : 0);
        dot.scale(e ? 0 : 1);
        continue;
      }
      const e = n.keys[0] === '∅';
      jobs.push(o.empty.opacity(e ? 1 : 0, DUR.quick), o.dot.scale(e ? 0 : 1, DUR.move, EASE.pop));
    }
    yield* all(...jobs);
  }

  /** The rim point of a box (or circle) centred at c, towards a point. */
  private rimAt(c: Vector2, id: string, toward: Vector2) {
    const sp = this.N.get(id)!.spec, h = this.half(id);
    const d = toward.sub(c);
    if (d.magnitude < 1e-6) return c;
    const u = d.normalized;
    const box = sp.shape ? sp.shape !== 'circle' : sp.keys.length !== 1;
    if (!box) return c.add(u.scale(this.r + 4));
    const t = Math.min(Math.abs(u.x) > 1e-6 ? h.x / Math.abs(u.x) : Infinity, Math.abs(u.y) > 1e-6 ? h.y / Math.abs(u.y) : Infinity);
    return c.add(u.scale(t + 4));
  }

  /**
   * Links that keep their start but change their end, between nodes that exist: the arrow's tip is carried from
   * the old target to the new one (a little overshoot), while the rest of the move goes on. The link is re-keyed
   * to its new end first, so the sync that follows keeps it.
   */
  private swings(spec: DSpec) {
    const key = (l: DLink) => `${l.from}>${l.to}`;
    const wantK = new Set(spec.links.map(key));
    const gone = [...this.L].filter(([k]) => !wantK.has(k));
    const fresh = spec.links.filter(l => !this.L.has(key(l)));
    const out = [];
    for (const [k, refs] of gone) {
      const i = fresh.findIndex(l => l.from === refs.spec.from && (l.offset ?? 0) === (refs.spec.offset ?? 0) && !l.bend && !refs.spec.bend && l.port === undefined);
      if (i < 0) continue;
      const nl = fresh[i], from = this.N.get(nl.from), old = this.N.get(refs.spec.to), to = this.N.get(nl.to);
      if (!from || !old || !to) continue;
      fresh.splice(i, 1);
      this.L.delete(k);
      this.L.set(key(nl), refs);
      refs.spec = nl;
      const p = createSignal(0);
      const [gf, go, gt] = [from.g, old.g, to.g];
      refs.line.points(() => {
        const ca = gf.position();
        const cb = Vector2.lerp(go.position(), gt.position(), p());
        const d = cb.sub(ca);
        const n = d.magnitude > 1e-6 ? new Vector2(d.y, -d.x).normalized : new Vector2(0, -1);
        const o = n.scale(nl.offset ?? 0);
        const pa = this.rimAt(ca, nl.from, cb.add(o));
        const pb = this.rimAt(cb, nl.to, ca.add(o));
        return nl.offset ? [pa.add(o), pb.add(o)] : [pa, pb];
      });
      out.push(tween(DUR.travel, v => p(EASE.pop(v))));
    }
    return out;
  }

  /** Tags under and over the nodes: new ones fade in, changed ones roll and flash, old ones go. */
  private *setTags(s: PtrShape) {
    const T = this.T, jobs = [];
    for (const [id, n] of Object.entries(s.nodes)) {
      const refs = this.N.get(id);
      if (!refs) continue;
      const have = this.tags.get(id) ?? {};
      this.tags.set(id, have);
      for (const kind of ['down', 'up'] as const) {
        const text = kind === 'down' ? n.tag : n.tagUp, t = have[kind];
        if (text === undefined && !t) continue;
        if (text === undefined && t) {
          delete have[kind];
          jobs.push((function* () {
            yield* t.opacity(0, DUR.quick);
            t.remove();
          })());
        } else if (!t) {
          const h = this.half(id);
          const x = kind === 'up' ? this.tagX : 0;
          const made = (<Txt text={text!} x={x} y={kind === 'down' ? h.y + 28 : -(h.y + 28)} fontFamily={FONT.serif} fontSize={FS.min} fill={T.sub} opacity={0} />) as Txt;
          refs.g.add(made);
          have[kind] = made;
          jobs.push(made.opacity(1, DUR.move));
        } else if (t.text() !== text) {
          jobs.push((function* () {
            yield* roll(t, text!, T.update, DUR.move);
            yield* t.fill(T.sub, DUR.read);
          })());
        }
      }
    }
    yield* all(...jobs);
  }
}

/** A coin that is tossed: it flips a few times and lands showing H or T. */
export class CoinView {
  readonly root: Node;
  private readonly face: Txt;
  private readonly disc: Circle;
  constructor(private readonly T: Theme, at: Vector2) {
    this.face = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.big} fill={T.ink} />) as Txt;
    this.disc = (<Circle size={88} fill={T.bg} stroke={T.sub} lineWidth={4} />) as Circle;
    this.root = (<Node position={at} opacity={0}>{this.disc}{this.face}</Node>) as Node;
  }
  *flip(heads: boolean) {
    const T = this.T, r = this.root, y = r.y();
    this.face.text('').fill(T.ink);
    this.disc.stroke(T.sub);
    yield* r.opacity(1, DUR.quick);
    let shown = false;
    yield* tween(DUR.travel * 1.8, v => {
      const a = v * Math.PI * 6;
      r.scale([Math.max(0.06, Math.abs(Math.cos(a))), 1]);
      r.y(y - Math.sin(Math.PI * v) * 70);
      if (v > 0.9 && !shown) {
        shown = true;
        this.face.text(heads ? 'H' : 'T');
      }
    });
    r.y(y);
    r.scale(1);
    this.face.text(heads ? 'H' : 'T');
    yield* all(this.disc.stroke(heads ? T.final : T.reject, DUR.quick), this.face.fill(heads ? T.final : T.reject, DUR.quick));
  }
}
