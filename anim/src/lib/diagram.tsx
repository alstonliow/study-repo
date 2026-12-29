import {regroup} from './fx';
import {spot} from './glow';
import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic, sequence, tween} from '@motion-canvas/core';
import {fly, ring, roll} from './fx';
import {DUR, EASE, arc} from './motion.ts';
import {LABEL_R, SPACE, UNIT} from './layouts.ts';
import {DIM, linkLook, look, type LinkState} from './states.ts';
import {FONT, FS, Theme} from './theme';
import {face} from './widgets';

/**
 * Keyed nodes and the links between them, shared by the tree and pointer
 * families (meta/SPEC.md §18.4 item 5). A family computes where every node
 * sits; `sync` moves the drawing to a new state: nodes that stay glide, new
 * ones pop in, gone ones fade, and links follow their ends as they move, so
 * an insertion, a deletion, a rotation, a split or a path compression is one
 * call with the structure after it.
 */
export type Key = string | number;
export type DState = 'idle' | 'frontier' | 'current' | 'update' | 'final' | 'path' | 'reject' | 'dim' | 'red' | 'black';
export type LState = LinkState;

export interface DNode {
  id: string;
  at: [number, number];
  keys: Key[]; // one label, or several (a B-tree node, a list cell)
  shape?: 'circle' | 'box' | 'slot'; // default: circle for one key, box for more; slot: a cell of a contiguous array (a hash table's buckets)
  label?: string; // a slot's index, left of it
  state?: DState;
  dot?: boolean; // a small mark on the rim, top right (a Fibonacci heap's marked node)
}
export interface DLink {
  from: string;
  to: string;
  arrow?: boolean; // default true
  port?: number; // leave a multi-key node at the gap before key `port` (a B-tree child)
  dashed?: boolean;
  offset?: number; // px to the left of the direction of travel: two links between one pair (a doubly linked list's next and prev)
  bend?: number; // px: the link leaves and enters at right angles and runs this far to the left of the straight line (a circular list's way back)
  label?: string; // a letter on the link, beside its middle (a trie's edges)
}
export interface DSpec {
  nodes: DNode[];
  links: DLink[];
}

interface NodeRefs {
  g: Node;
  body: Circle | Rect;
  keys: Txt[];
  dividers: Line[];
  fields: Map<string, Txt>;
  spec: DNode;
  dot: Circle;
  state: DState;
  base: DState; // idle, or a node's own colour (red, black) that highlights return to
}
interface LinkRefs {
  line: Line;
  label?: Txt;
  spec: DLink;
  state: LState;
}

const linkKey = (l: DLink) => `${l.from}>${l.to}`;

export class Diagram {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly linkLayer = (<Node />) as Node;
  private readonly nodeLayer = (<Node />) as Node;
  readonly N = new Map<string, NodeRefs>();
  readonly L = new Map<string, LinkRefs>();
  /** Circle radius; a box key's width and the box height. */
  readonly r: number;
  readonly kw: number;
  readonly kh: number;

  constructor(readonly T: Theme, o: {radius?: number; keyW?: number; keyH?: number; fontSize?: number} = {}) {
    this.r = o.radius ?? UNIT.node;
    this.kw = o.keyW ?? UNIT.keyW;
    this.kh = o.keyH ?? UNIT.keyW;
    this.fs = o.fontSize ?? FS.body;
    this.root.add(this.linkLayer);
    this.root.add(this.nodeLayer);
    this.root.add(this.fx);
  }
  private readonly fs: number;

  ids() {
    return [...this.N.keys()];
  }
  has(id: string) {
    return this.N.has(id);
  }
  pos(id: string) {
    return this.N.get(id)!.g.position();
  }
  /** The point on a node's left rim, level with its centre. */
  west(id: string) {
    return this.pos(id).addX(-this.half(id).x - 4);
  }

  /** Centre of key k of a node, in canvas coordinates. */
  keyPos(id: string, k = 0) {
    const n = this.N.get(id)!;
    return n.g.position().add(n.keys[k].position());
  }
  keys(id: string) {
    return this.N.get(id)!.spec.keys;
  }
  private isBox(s: DNode) {
    return s.shape ? s.shape !== 'circle' : s.keys.length !== 1;
  }
  private isSlot(s: DNode) {
    return s.shape === 'slot';
  }
  /** Half width and height of a node. */
  half(id: string) {
    const s = this.N.get(id)!.spec;
    if (this.isSlot(s)) return new Vector2(UNIT.cell / 2, UNIT.cell / 2);
    return this.isBox(s) ? new Vector2((Math.max(1, s.keys.length) * this.kw) / 2, this.kh / 2) : new Vector2(this.r, this.r);
  }

  /** Where a link from `a` towards point `p` leaves a's rim. */
  private rim(id: string, toward: Vector2, port?: number) {
    const n = this.N.get(id)!;
    const c = n.g.position(), h = this.half(id);
    if (port !== undefined && this.isBox(n.spec)) return c.add(new Vector2(-h.x + port * this.kw, h.y));
    if (this.isSlot(n.spec)) return c; // a bucket's pointer starts at its dot
    const d = toward.sub(c);
    if (d.magnitude < 1e-6) return c;
    const u = d.normalized;
    if (!this.isBox(n.spec)) return c.add(u.scale(this.r + 4));
    const t = Math.min(Math.abs(u.x) > 1e-6 ? h.x / Math.abs(u.x) : Infinity, Math.abs(u.y) > 1e-6 ? h.y / Math.abs(u.y) : Infinity);
    return c.add(u.scale(t + 4));
  }

  private makeNode(s: DNode): NodeRefs {
    const T = this.T, box = this.isBox(s), slot = this.isSlot(s);
    const L = look(T, 'idle');
    const w = slot ? UNIT.cell : Math.max(1, s.keys.length) * this.kw;
    const body = box
      ? ((<Rect width={w} height={slot ? UNIT.cell : this.kh} radius={slot ? 0 : 10} fill={L.fill} stroke={L.stroke} lineWidth={L.width} />) as Rect)
      : ((<Circle size={2 * this.r} fill={L.fill} stroke={L.stroke} lineWidth={L.width} />) as Circle);
    const g = (<Node position={s.at} scale={0} />) as Node;
    g.add(body);
    // a multi-key node: one compartment per key, separated by full-height rules in the border's colour
    const dividers: Line[] = [];
    if (box && !slot)
      for (let i = 1; i < s.keys.length; i++) {
        const x = -w / 2 + this.kw * i;
        const d = (<Line points={[[x, -this.kh / 2], [x, this.kh / 2]]} stroke={L.stroke} lineWidth={2.5} />) as Line;
        dividers.push(d);
        g.add(d);
      }
    const keys: Txt[] = [];
    if (slot) {
      // a bucket: a dot when a chain hangs from it, ∅ when it is empty
      const empty = !s.keys.length || s.keys[0] === '∅';
      g.add(empty
        ? <Txt text="∅" fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} />
        : <Circle size={14} fill={T.ink} />);
      if (s.label !== undefined)
        g.add(<Txt text={s.label} x={-w / 2 - SPACE.s} offset={[1, 0]} fontFamily={face(s.label)} fontSize={FS.min} fill={T.sub} />);
    } else
      s.keys.forEach((k, i) => {
        const t = (<Txt text={String(k)} x={box ? -w / 2 + this.kw * (i + 0.5) : 0} y={-1} fontFamily={face(String(k))} fontSize={this.fs}
                        fill={L.ink} />) as Txt;
        keys.push(t);
        g.add(t);
      });
    const h = slot ? UNIT.cell / 2 : box ? this.kh / 2 : this.r * 0.72;
    const dot = (<Circle size={18} fill={T.ink} x={box ? w / 2 : h} y={-h} scale={s.dot ? 1 : 0} />) as Circle;
    g.add(dot);
    this.nodeLayer.add(g);
    return {g, body, keys, dividers, dot, fields: new Map(), spec: {...s}, state: 'idle', base: 'idle'};
  }

  private makeLink(l: DLink): LinkRefs {
    const T = this.T;
    const refs = {spec: l, state: 'idle'} as LinkRefs;
    // the ends follow both nodes, and the spec of the moment (a port can change in a sync)
    const ends = (): Vector2[] => {
      const s = refs.spec, a = this.N.get(s.from)!, b = this.N.get(s.to)!;
      const ca = a.g.position(), cb = b.g.position();
      const d = cb.sub(ca), n = d.magnitude > 1e-6 ? new Vector2(d.y, -d.x).normalized : new Vector2(0, -1); // left of travel (y down)
      if (s.bend) {
        // out at right angles, along, and back in: a U-shaped way round
        const pa = this.rim(s.from, ca.add(n.scale(s.bend)));
        const pb = this.rim(s.to, cb.add(n.scale(s.bend)));
        const k = n.scale(s.bend - n.dot(pa.sub(ca)));
        return [pa, pa.add(k), pb.add(n.scale(s.bend - n.dot(pb.sub(cb)))), pb];
      }
      const o = n.scale(s.offset ?? 0);
      const pa = this.rim(s.from, cb.add(o), s.port);
      const pb = this.rim(s.to, s.port !== undefined ? pa : ca.add(o));
      return s.offset ? [pa.add(o), pb.add(o)] : [pa, pb];
    };
    refs.line = (
      <Line points={ends} stroke={T.sub} lineWidth={3.5} endArrow={l.arrow !== false} arrowSize={14} lineCap="round" end={0}
            radius={l.bend ? 28 : 0} lineDash={l.dashed ? [10, 10] : []} />
    ) as Line;
    this.linkLayer.add(refs.line);
    if (l.label !== undefined) {
      // beside the middle, on the side away from the parent's other children: left of travel for a link going left, else right
      const at = () => {
        const [p, q] = ends();
        const d = q.sub(p), n = new Vector2(-d.y, d.x).normalized.scale(d.x < 0 ? -1 : 1);
        return Vector2.lerp(p, q, 0.5).add(n.scale(-30));
      };
      refs.label = (<Txt text={l.label} position={at} fontFamily={face(l.label)} fontSize={FS.label} fill={T.ink} opacity={0} />) as Txt;
      this.linkLayer.add(refs.label);
    }
    return refs;
  }

  /** A link draws from its start; its letter fades in after it. */
  private *draw(l: LinkRefs) {
    yield* l.line.end(1, DUR.move, easeInOutCubic);
    if (l.label) yield* l.label.opacity(1, DUR.quick);
  }

  /** Draw a structure from nothing: nodes pop in, then links draw. */
  *appear(spec: DSpec) {
    for (const s of spec.nodes) this.N.set(s.id, this.makeNode(s));
    for (const l of spec.links) this.L.set(linkKey(l), this.makeLink(l));
    yield* sequence(0.05, ...[...this.N.values()].map(n => n.g.scale(1, DUR.move, EASE.pop)));
    yield* all(...[...this.L.values()].map(l => this.draw(l)));
    yield* all(...spec.nodes.filter(s => s.state).map(s => this.setNode(s.id, s.state!, 0, true)));
  }

  /**
   * A structure morph in: the nodes start at given canvas points (the cells
   * of an array, say) and travel along arcs to their places, one after
   * another; then the links draw.
   */
  *gather(spec: DSpec, start: (id: string) => Vector2, dur: number = DUR.travel) {
    for (const s of spec.nodes) {
      const n = this.makeNode(s);
      n.g.position(start(s.id)).scale(1);
      this.N.set(s.id, n);
    }
    for (const l of spec.links) this.L.set(linkKey(l), this.makeLink(l));
    yield* regroup(spec.nodes.map(s => this.N.get(s.id)!.g), spec.nodes.map(s => new Vector2(s.at)), dur);
    yield* all(...[...this.L.values()].map(l => this.draw(l)));
    yield* all(...spec.nodes.filter(s => s.state).map(s => this.setNode(s.id, s.state!, 0, true)));
  }

  /** A structure morph out: the links retract, the nodes travel to given points and go. */
  *scatter(to: (id: string) => Vector2, dur: number = DUR.travel) {
    yield* all(...[...this.L.values()].map(l => all(l.line.end(0, DUR.move, easeInOutCubic), l.label?.opacity(0, DUR.quick))));
    const ids = this.ids();
    yield* regroup(ids.map(id => this.N.get(id)!.g), ids.map(to), dur);
    yield* all(...ids.map(id => this.N.get(id)!.g.opacity(0, DUR.quick)));
    for (const id of ids) this.N.get(id)!.g.remove();
    for (const l of this.L.values()) (l.line.remove(), l.label?.remove());
    this.N.clear();
    this.L.clear();
  }

  /**
   * Move to a new structure (see the class comment). `orbit`: two nodes that swing round the middle of their old places (a
   * rotation's pair), instead of gliding straight; `start`: where a new node comes from before it glides to its place.
   */
  *sync(spec: DSpec, dur = DUR.travel, o: {orbit?: [string, string]; start?: Map<string, Vector2>} = {}) {
    const anims: ThreadGenerator[] = [];
    const want = new Map(spec.nodes.map(s => [s.id, s]));
    const wantL = new Map(spec.links.map(l => [linkKey(l), l]));
    // links that go: fade first, so nothing points at a node that leaves
    for (const [k, l] of [...this.L]) {
      if (!wantL.has(k) || !want.has(l.spec.from) || !want.has(l.spec.to)) {
        this.L.delete(k);
        anims.push((function* () {
          yield* all(l.line.opacity(0, dur * 0.5), l.label?.opacity(0, dur * 0.5));
          l.line.remove();
          l.label?.remove();
        })());
      }
    }
    for (const [id, n] of [...this.N]) {
      if (!want.has(id)) {
        this.N.delete(id);
        anims.push((function* () {
          yield* all(n.g.scale(0, dur * 0.6, easeInOutCubic), n.g.opacity(0, dur * 0.6));
          n.g.remove();
        })());
      }
    }
    const born: NodeRefs[] = [];
    const slide: ThreadGenerator[] = [];
    for (const s of spec.nodes) {
      const n = this.N.get(s.id);
      if (!n) {
        const from = o.start?.get(s.id);
        const m = this.makeNode(from ? {...s, at: [from.x, from.y]} : s);
        this.N.set(s.id, m);
        born.push(m);
        if (from) slide.push(m.g.position(s.at, dur, EASE.move));
        continue;
      }
      if (o.orbit?.includes(s.id)) {
        // a quarter turn about the middle of the pair's old places: the swing of a rotation
        const [a, b] = o.orbit.map(i => this.N.get(i)!.g.position());
        const c = a.add(b).scale(0.5), p0 = n.g.position().sub(c), p1 = new Vector2(s.at).sub(c);
        const a0 = Math.atan2(p0.y, p0.x);
        let da = Math.atan2(p1.y, p1.x) - a0;
        da -= Math.round(da / (2 * Math.PI)) * 2 * Math.PI;
        anims.push(tween(dur, v => {
          const e = EASE.move(v), r = p0.magnitude + (p1.magnitude - p0.magnitude) * e;
          n.g.position(c.add(new Vector2(Math.cos(a0 + da * e) * r, Math.sin(a0 + da * e) * r)));
        }));
      } else anims.push(n.g.position(s.at, dur, EASE.move));
      if (!!s.dot !== !!n.spec.dot) anims.push(n.dot.scale(s.dot ? 1 : 0, DUR.move, EASE.pop));
      if (n.spec.keys.length !== s.keys.length || this.isBox(n.spec) !== this.isBox(s)) anims.push(this.rebuild(s.id, s, dur));
      else anims.push(all(...s.keys.map((k, i) => (n.keys[i].text() === String(k) ? undefined : roll(n.keys[i], String(k), undefined, dur)))));
      n.spec = {...s};
    }
    yield* all(...anims);
    for (const l of spec.links) {
      const m = this.L.get(linkKey(l));
      if (!m) continue;
      // a link that stays may change its kind (a root-list link becoming a child link): arrow, dash, corners
      m.spec = l;
      m.line.endArrow(l.arrow !== false).radius(l.bend ? 28 : 0);
      if (m.state === 'idle') m.line.lineDash(l.dashed ? [10, 10] : []);
    }
    const newLinks = spec.links.filter(l => !this.L.has(linkKey(l))).map(l => {
      const m = this.makeLink(l);
      this.L.set(linkKey(l), m);
      return m;
    });
    yield* all(
      ...born.map(n => n.g.scale(1, DUR.move, EASE.pop)),
      ...slide,
      ...newLinks.map(l => this.draw(l)),
      ...spec.nodes.filter(s => s.state && s.state !== this.N.get(s.id)!.base).map(s => this.setNode(s.id, s.state!, DUR.move, true)),
    );
  }

  /** A node whose number of keys changed: the old drawing fades into the new. */
  private *rebuild(id: string, s: DNode, dur: number) {
    const old = this.N.get(id)!;
    const m = this.makeNode({...s, at: [old.g.position().x, old.g.position().y]});
    m.g.scale(1).opacity(0);
    m.fields = old.fields;
    m.base = old.base;
    for (const f of old.fields.values()) m.g.add(f.parent()!);
    this.N.set(id, m);
    yield* all(old.g.opacity(0, dur * 0.6), m.g.opacity(1, dur), m.g.position(s.at, dur, EASE.move), old.g.position(s.at, dur, EASE.move));
    old.g.remove();
    yield* this.setNode(id, old.state, 0);
  }

  /** A node's look: the state table (states.ts); `idle` is the node's own colour (red, black) when it has one. */
  style(s: DState) {
    return look(this.T, s);
  }

  /**
   * Set a node's state; red and black are its own colour, which `idle`
   * returns to, and so is a state the structure gives the node (`own`: a
   * trie's word end, a list's sentinel).
   */
  *setNode(id: string, s: DState, dur: number = DUR.move, own = false) {
    const n = this.N.get(id)!;
    if (s === 'red' || s === 'black' || own) n.base = s;
    n.state = s;
    const L = this.style(s === 'idle' ? n.base : s);
    n.body.lineDash(L.dash);
    yield* all(
      n.body.stroke(L.stroke, dur),
      n.body.fill(L.fill, dur),
      n.body.lineWidth(L.width, dur),
      spot(n.g, L.glow, L.stroke, this.T, dur),
      ...n.dividers.map(d => d.stroke(L.stroke, dur)),
      ...n.keys.map(k => k.fill(L.ink, dur)),
    );
  }
  state(id: string) {
    return this.N.get(id)!.state;
  }

  link(from: string, to: string) {
    return this.L.get(`${from}>${to}`) ?? this.L.get(`${to}>${from}`);
  }

  *setLink(from: string, to: string, s: LState, dur: number = DUR.move) {
    const l = this.link(from, to);
    if (!l) return;
    l.state = s;
    const K = linkLook(this.T, s === 'idle' ? 'tree' : s);
    const w = s === 'idle' ? 3.5 : K.width * 0.75, c = s === 'idle' ? this.T.sub : K.stroke;
    l.line.lineDash(l.spec.dashed && s === 'idle' ? [10, 10] : K.dash);
    yield* all(l.line.stroke(c, dur), l.line.lineWidth(w, dur));
  }

  /**
   * A stored field of a node (height, size, rank) as a small badge on the
   * node's right, level with its centre, where links never run: `h 3`.
   * Several fields stack downwards. A new value rolls in and flashes.
   */
  *field(id: string, name: string, value: Key) {
    const n = this.N.get(id)!, h = this.half(id);
    const text = `${name} ${value}`;
    let f = n.fields.get(name);
    if (!f) {
      const k = n.fields.size;
      const t = (<Txt text={text} fontFamily={FONT.serif} fontSize={FS.min} fill={this.T.ink} />) as Txt;
      const pill = (<Rect layout padding={[2, 12]} radius={20} fill={this.T.bg} stroke={this.T.sub} lineWidth={2}
                          x={h.x + SPACE.xs} y={k * 44} offset={[-1, 0]} opacity={0}>{t}</Rect>) as Rect;
      n.g.add(pill);
      n.fields.set(name, t);
      yield* pill.opacity(1, DUR.quick);
      yield* ring(this.fx, this.pos(id).add(new Vector2(h.x + SPACE.xs + pill.width() / 2, k * 44)), 26, this.T.update, DUR.move);
    } else {
      const pill = f.parent() as Rect;
      yield* all(roll(f, text, this.T.ink, DUR.move), pill.stroke(this.T.update, DUR.quick));
      yield* pill.stroke(this.T.sub, DUR.move);
    }
  }

  private readonly names = new Map<string, {pill: Rect; on: string}>();
  private chip: Rect | null = null;

  /**
   * A name (z, p, g, u) on a node's left, level with its centre; it rides with the node. Giving it a new node moves it
   * there; null takes it away.
   */
  *name(label: string, id: string | null) {
    const old = this.names.get(label);
    if (old && old.on === id) return;
    if (old) {
      this.names.delete(label);
      yield* old.pill.opacity(0, DUR.quick);
      old.pill.remove();
    }
    if (!id || !this.N.has(id)) return;
    const n = this.N.get(id)!, h = this.half(id);
    const stack = [...this.names.values()].filter(x => x.on === id).length;
    const t = (<Txt text={label} fontFamily={FONT.serif} fontStyle="italic" fontSize={FS.label} fill={this.T.update} />) as Txt;
    const pill = (<Rect layout padding={[0, 12]} radius={20} fill={this.T.bg} stroke={this.T.update} lineWidth={3} x={-h.x - SPACE.xs}
                        y={stack * 52} offset={[1, 0]} opacity={0}>{t}</Rect>) as Rect;
    n.g.add(pill);
    this.names.set(label, {pill, on: id});
    yield* pill.opacity(1, DUR.quick);
  }

  /** Take every name away. */
  *unname() {
    yield* all(...[...this.names.keys()].map(k => this.name(k, null)));
  }

  /**
   * The key being inserted or searched for, a chip beside a node (its right, where no link runs; under it where the
   * pseudocode is too near); it moves along an arc to the next node.
   */
  *carry(text: string | null, id?: string) {
    if (text === null) {
      const c = this.chip;
      this.chip = null;
      if (c) {
        yield* c.opacity(0, DUR.quick);
        c.remove();
      }
      return;
    }
    const beside = (i: string, c: Rect) => {
      const p = this.pos(i), h = this.half(i), at = p.addX(h.x + SPACE.xs + 40);
      return at.x + c.width() <= LABEL_R ? at : p.add([-c.width() / 2, h.y + SPACE.xs + c.height() / 2]);
    };
    if (!this.chip) {
      const t = (<Txt text={text} fontFamily={face(text)} fontSize={FS.label} fill={this.T.ink} />) as Txt;
      const c = (<Rect layout padding={[2, 14]} radius={20} fill={this.T.bg} stroke={this.T.frontier} lineWidth={4} offset={[-1, 0]}
                       opacity={0}>{t}</Rect>) as Rect;
      this.fx.add(c);
      c.position(beside(id!, c));
      this.chip = c;
      yield* c.opacity(1, DUR.quick);
      return;
    }
    const c = this.chip, from = c.position(), to = beside(id!, c);
    yield* arc(from, to, p => c.position(p), DUR.travel, -Math.min(60, from.sub(to).magnitude * 0.2));
  }

  /** Where the carried key is, canvas coordinates (a new node comes out of it). */
  chipAt() {
    return this.chip ? this.chip.position().addX(this.chip.width() / 2) : null;
  }

  /** Two nodes' keys trade places along arcs (a heap's sift). */
  *swapKeys(a: string, b: string, ka = 0, kb = 0) {
    const A = this.N.get(a)!, B = this.N.get(b)!;
    const ta = String(A.spec.keys[ka]), tb = String(B.spec.keys[kb]);
    const pa = this.keyPos(a, ka), pb = this.keyPos(b, kb);
    A.keys[ka].opacity(0);
    B.keys[kb].opacity(0);
    const st = {font: face(ta), size: this.fs, color: this.T.current};
    yield* all(fly(this.fx, ta, pa, pb, st, DUR.travel), fly(this.fx, tb, pb, pa, {...st, font: face(tb)}, DUR.travel));
    A.keys[ka].text(tb).opacity(1);
    B.keys[kb].text(ta).opacity(1);
    A.spec.keys[ka] = B.spec.keys[kb];
    B.spec.keys[kb] = ta;
  }

  /** A path lights up node by node, link by link. */
  *path(ids: string[], s: DState = 'current', ls: LState = 'path') {
    for (let i = 0; i < ids.length; i++) {
      if (i) yield* this.setLink(ids[i - 1], ids[i], ls, DUR.quick);
      yield* all(this.setNode(ids[i], s, DUR.quick), ring(this.fx, this.pos(ids[i]), this.r, this.style(s).stroke, DUR.move));
    }
  }

  /** A dot runs along the link from `from` to `to`. */
  *travel(from: string, to: string, color = this.T.frontier, dur: number = DUR.travel) {
    const l = this.link(from, to);
    if (!l) return;
    const [a, b] = l.line.parsedPoints();
    const [p, q] = l.spec.from === from ? [a, b] : [b, a];
    const dot = (<Circle size={18} fill={color} position={p} shadowColor={color} shadowBlur={20} />) as Circle;
    this.fx.add(dot);
    yield* tween(dur, x => dot.position(Vector2.lerp(p, q, easeInOutCubic(x))));
    yield* dot.opacity(0, DUR.quick);
    dot.remove();
  }

  *fade(keep: Set<string>, dur: number = DUR.move) {
    yield* all(...[...this.N].map(([k, n]) => n.g.opacity(keep.has(k) ? 1 : DIM, dur)),
      ...[...this.L].map(([k, l]) => l.line.opacity(keep.has(k) || (keep.has(l.spec.from) && keep.has(l.spec.to)) ? 1 : DIM, dur)));
  }
  *unfade(dur: number = DUR.move) {
    yield* all(...[...this.N.values()].map(n => n.g.opacity(1, dur)), ...[...this.L.values()].map(l => l.line.opacity(1, dur)));
  }
}
