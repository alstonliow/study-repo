import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, easeInOutCubic, sequence, tween} from '@motion-canvas/core';
import {fly, ring, roll} from './fx';
import {DUR, EASE} from './motion.ts';
import {FONT, FS, Theme, alpha} from './theme';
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
export type DState = 'idle' | 'frontier' | 'current' | 'final' | 'dim' | 'red' | 'black';
export type LState = 'idle' | 'active' | 'path' | 'tree' | 'reject';

export interface DNode {
  id: string;
  at: [number, number];
  keys: Key[]; // one label, or several (a B-tree node, a list cell)
  shape?: 'circle' | 'box'; // default: circle for one key, box for more
  state?: DState;
}
export interface DLink {
  from: string;
  to: string;
  arrow?: boolean; // default true
  port?: number; // leave a multi-key node at the gap before key `port` (a B-tree child)
  dashed?: boolean;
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
  state: DState;
  base: DState; // idle, or a node's own colour (red, black) that highlights return to
}
interface LinkRefs {
  line: Line;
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
    this.r = o.radius ?? 36;
    this.kw = o.keyW ?? 64;
    this.kh = o.keyH ?? 60;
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
  /** Centre of key k of a node, in canvas coordinates. */
  keyPos(id: string, k = 0) {
    const n = this.N.get(id)!;
    return n.g.position().add(n.keys[k].position());
  }
  keys(id: string) {
    return this.N.get(id)!.spec.keys;
  }
  private isBox(s: DNode) {
    return s.shape ? s.shape === 'box' : s.keys.length !== 1;
  }
  /** Half width and height of a node. */
  half(id: string) {
    const s = this.N.get(id)!.spec;
    return this.isBox(s) ? new Vector2((Math.max(1, s.keys.length) * this.kw) / 2, this.kh / 2) : new Vector2(this.r, this.r);
  }

  /** Where a link from `a` towards point `p` leaves a's rim. */
  private rim(id: string, toward: Vector2, port?: number) {
    const n = this.N.get(id)!;
    const c = n.g.position(), h = this.half(id);
    if (port !== undefined && this.isBox(n.spec)) return c.add(new Vector2(-h.x + port * this.kw, h.y));
    const d = toward.sub(c);
    if (d.magnitude < 1e-6) return c;
    const u = d.normalized;
    if (!this.isBox(n.spec)) return c.add(u.scale(this.r + 4));
    const t = Math.min(Math.abs(u.x) > 1e-6 ? h.x / Math.abs(u.x) : Infinity, Math.abs(u.y) > 1e-6 ? h.y / Math.abs(u.y) : Infinity);
    return c.add(u.scale(t + 4));
  }

  private makeNode(s: DNode): NodeRefs {
    const T = this.T, box = this.isBox(s);
    const w = Math.max(1, s.keys.length) * this.kw;
    const body = box
      ? ((<Rect width={w} height={this.kh} radius={10} fill={T.bg} stroke={T.sub} lineWidth={4} />) as Rect)
      : ((<Circle size={2 * this.r} fill={T.bg} stroke={T.sub} lineWidth={4} />) as Circle);
    const keys = s.keys.map((k, i) => (
      <Txt text={String(k)} x={box ? -w / 2 + this.kw * (i + 0.5) : 0} y={-1} fontFamily={face(String(k))} fontSize={this.fs} fill={T.ink} />
    ) as Txt);
    const dividers = box
      ? s.keys.slice(1).map((_, i) => (
          <Line points={[[-w / 2 + this.kw * (i + 1), -this.kh / 2 + 6], [-w / 2 + this.kw * (i + 1), this.kh / 2 - 6]]} stroke={T.faint} lineWidth={2} />
        ) as Line)
      : [];
    const g = (<Node position={s.at} scale={0}>{body}{...dividers}{...keys}</Node>) as Node;
    this.nodeLayer.add(g);
    return {g, body, keys, dividers, fields: new Map(), spec: {...s}, state: 'idle', base: 'idle'};
  }

  private makeLink(l: DLink): LinkRefs {
    const T = this.T;
    const refs = {spec: l, state: 'idle'} as LinkRefs;
    // the ends follow both nodes, and the spec of the moment (a port can change in a sync)
    const ends = () => {
      const s = refs.spec, a = this.N.get(s.from)!, b = this.N.get(s.to)!;
      const pa = this.rim(s.from, b.g.position(), s.port);
      const pb = this.rim(s.to, s.port !== undefined ? pa : a.g.position());
      return [pa, pb];
    };
    refs.line = (
      <Line points={ends} stroke={T.sub} lineWidth={3.5} endArrow={l.arrow !== false} arrowSize={14} lineCap="round" end={0}
            lineDash={l.dashed ? [10, 10] : []} />
    ) as Line;
    this.linkLayer.add(refs.line);
    return refs;
  }

  /** Draw a structure from nothing: nodes pop in, then links draw. */
  *appear(spec: DSpec) {
    for (const s of spec.nodes) this.N.set(s.id, this.makeNode(s));
    for (const l of spec.links) this.L.set(linkKey(l), this.makeLink(l));
    yield* sequence(0.05, ...[...this.N.values()].map(n => n.g.scale(1, DUR.move, EASE.pop)));
    yield* all(...[...this.L.values()].map(l => l.line.end(1, DUR.move, easeInOutCubic)));
    yield* all(...spec.nodes.filter(s => s.state).map(s => this.setNode(s.id, s.state!, 0)));
  }

  /** Move to a new structure (see the class comment). */
  *sync(spec: DSpec, dur = DUR.travel) {
    const anims: ThreadGenerator[] = [];
    const want = new Map(spec.nodes.map(s => [s.id, s]));
    const wantL = new Map(spec.links.map(l => [linkKey(l), l]));
    // links that go: fade first, so nothing points at a node that leaves
    for (const [k, l] of [...this.L]) {
      if (!wantL.has(k) || !want.has(l.spec.from) || !want.has(l.spec.to)) {
        this.L.delete(k);
        anims.push((function* () {
          yield* l.line.opacity(0, dur * 0.5);
          l.line.remove();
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
    for (const s of spec.nodes) {
      const n = this.N.get(s.id);
      if (!n) {
        const m = this.makeNode(s);
        this.N.set(s.id, m);
        born.push(m);
        continue;
      }
      anims.push(n.g.position(s.at, dur, EASE.move));
      if (n.spec.keys.length !== s.keys.length || this.isBox(n.spec) !== this.isBox(s)) anims.push(this.rebuild(s.id, s, dur));
      else anims.push(all(...s.keys.map((k, i) => (n.keys[i].text() === String(k) ? undefined : roll(n.keys[i], String(k), undefined, dur)))));
      n.spec = {...s};
    }
    yield* all(...anims);
    for (const l of spec.links) {
      const m = this.L.get(linkKey(l));
      if (m) m.spec = l;
    }
    const newLinks = spec.links.filter(l => !this.L.has(linkKey(l))).map(l => {
      const m = this.makeLink(l);
      this.L.set(linkKey(l), m);
      return m;
    });
    yield* all(
      ...born.map(n => n.g.scale(1, DUR.move, EASE.pop)),
      ...newLinks.map(l => l.line.end(1, DUR.move, easeInOutCubic)),
      ...spec.nodes.filter(s => s.state && s.state !== this.N.get(s.id)!.state).map(s => this.setNode(s.id, s.state!)),
    );
  }

  /** A node whose number of keys changed: the old drawing fades into the new. */
  private *rebuild(id: string, s: DNode, dur: number) {
    const old = this.N.get(id)!;
    const m = this.makeNode({...s, at: [old.g.position().x, old.g.position().y]});
    m.g.scale(1).opacity(0);
    m.fields = old.fields;
    m.base = old.base;
    for (const f of old.fields.values()) m.g.add(f);
    this.N.set(id, m);
    yield* all(old.g.opacity(0, dur * 0.6), m.g.opacity(1, dur), m.g.position(s.at, dur, EASE.move), old.g.position(s.at, dur, EASE.move));
    old.g.remove();
    yield* this.setNode(id, old.state, 0);
  }

  style(s: DState) {
    const T = this.T, dark = T.name === 'dark';
    return {
      idle: {stroke: T.sub, fill: T.bg, ink: T.ink, lw: 4, glow: 0},
      dim: {stroke: T.faint, fill: T.bg, ink: T.sub, lw: 4, glow: 0},
      frontier: {stroke: T.frontier, fill: alpha(T.frontier, 0.16), ink: T.ink, lw: 5, glow: 0},
      current: {stroke: T.current, fill: alpha(T.current, 0.28), ink: T.ink, lw: 6, glow: T.glow},
      final: {stroke: T.final, fill: alpha(T.final, 0.2), ink: T.ink, lw: 5, glow: 0},
      red: {stroke: T.reject, fill: T.reject, ink: T.bg, lw: 4, glow: 0},
      black: {stroke: T.sub, fill: dark ? T.faint : T.ink, ink: dark ? T.ink : T.bg, lw: 4, glow: 0},
    }[s];
  }

  /** Set a node's state; red and black are its own colour, which `idle` returns to. */
  *setNode(id: string, s: DState, dur: number = DUR.move) {
    const n = this.N.get(id)!;
    if (s === 'red' || s === 'black') n.base = s;
    n.state = s;
    const st = this.style(s === 'idle' ? n.base : s);
    yield* all(
      n.body.stroke(st.stroke, dur),
      n.body.fill(st.fill, dur),
      n.body.lineWidth(st.lw, dur),
      n.body.shadowColor(st.stroke, dur),
      n.body.shadowBlur(st.glow, dur),
      ...n.keys.map(k => k.fill(st.ink, dur)),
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
    const T = this.T;
    const st = {
      idle: {c: T.sub, lw: 3.5, glow: 0},
      active: {c: T.frontier, lw: 6, glow: T.glow * 0.8},
      path: {c: T.current, lw: 7, glow: T.glow},
      tree: {c: T.ink, lw: 5, glow: 0},
      reject: {c: T.reject, lw: 5, glow: 0},
    }[s];
    yield* all(l.line.stroke(st.c, dur), l.line.lineWidth(st.lw, dur), l.line.shadowColor(st.c, dur), l.line.shadowBlur(st.glow, dur));
  }

  /** A small labelled value beside a node (height, size, rank): `h 2`. */
  *field(id: string, name: string, value: Key, side: 'right' | 'left' | 'below' = 'right') {
    const n = this.N.get(id)!, h = this.half(id);
    const text = `${name} ${value}`;
    let f = n.fields.get(name);
    if (!f) {
      const k = n.fields.size;
      const at = side === 'below' ? [0, h.y + 26 + k * 34] : [(side === 'right' ? 1 : -1) * (h.x + 12), -10 + k * 34];
      f = (<Txt text={text} position={at as [number, number]} offset={[side === 'right' ? -1 : side === 'left' ? 1 : 0, 0]}
                fontFamily={FONT.serif} fontSize={FS.min} fill={this.T.sub} opacity={0} />) as Txt;
      n.g.add(f);
      n.fields.set(name, f);
      yield* f.opacity(1, DUR.quick);
    } else yield* roll(f, text, this.T.update, DUR.move);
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
    yield* all(...[...this.N].map(([k, n]) => n.g.opacity(keep.has(k) ? 1 : 0.3, dur)),
      ...[...this.L].map(([k, l]) => l.line.opacity(keep.has(k) || (keep.has(l.spec.from) && keep.has(l.spec.to)) ? 1 : 0.2, dur)));
  }
}
