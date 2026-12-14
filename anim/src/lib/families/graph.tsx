import {spot} from '../glow';
import {Circle, Curve, Line, Node, QuadBezier, Rect, Txt} from '@motion-canvas/2d';
import {
  Vector2,
  all,
  easeInOutCubic,
  easeOutBack,
  sequence,
  tween,
} from '@motion-canvas/core';
import {type Box, SPACE, UNIT} from '../layouts.ts';
import {DUR, EASE} from '../motion.ts';
import {DIM, linkLook, look, tint, type LinkState} from '../states.ts';
import {watchEmpty} from '../checks.ts';
import {FONT, Theme} from '../theme';
import {fly, ring, roll} from '../fx';
import {FS} from '../theme';

export type NodeState = 'idle' | 'frontier' | 'current' | 'update' | 'final' | 'path' | 'reject' | 'dim';
/** Edge states; `back`, `forward`, `cross` are DFS edge classes, `chosen` and `dropped` an MST's verdicts. */
export type EdgeState = LinkState;

/** An edge: tail, head, weight, optionally a bend in degrees (TikZ's `bend left`) and where its weight sits (0–1 along the edge, default 0.5). */
export type EdgeSpec = [string, string, number] | [string, string, number, number] | [string, string, number, number, number];

export interface GraphSpec {
  nodes: Record<string, [number, number]>;
  edges: EdgeSpec[];
  directed?: boolean;
  radius?: number;
  /** Draw the weights (default true). */
  weights?: boolean;
  /** Where each node's value tag sits. Default: above. */
  tagBelow?: string[];
  /** Size tier (layouts.ts TIERS), from fitTier(); default 1. */
  scale?: number;
  /** DFS time badges: `df` shows d and f side by side, `f` only f (default `df`). */
  times?: 'df' | 'f';
}

interface NodeRefs {
  c: Circle;
  name: Txt;
  tag: Txt;
  state: NodeState;
}
interface EdgeRefs {
  line: Curve;
  w: Txt;
  u: string;
  v: string;
  a: Vector2; // start, on the tail's rim
  ctrl: Vector2 | null; // control point of a bent edge
  b: Vector2; // end, before the head's rim
  mid: Vector2; // point halfway along
  nrm: Vector2; // unit normal on the weight's side
  state: EdgeState;
}

/** A weighted graph drawn in scene coordinates, with named visual states. */
export class GraphView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly edgeLayer = (<Node />) as Node;
  private readonly nodeLayer = (<Node />) as Node;
  private readonly N = new Map<string, NodeRefs>();
  private readonly E = new Map<string, EdgeRefs>();
  readonly r: number;
  /** The size tier: radius, text and arrows are multiplied by it. */
  readonly k: number;

  constructor(private readonly T: Theme, readonly spec: GraphSpec) {
    this.k = spec.scale ?? 1;
    this.r = spec.radius ?? UNIT.node * this.k;
    const k = this.k;
    this.root.add(this.edgeLayer);
    this.root.add(this.nodeLayer);
    this.root.add(this.fx);
    const r = this.r;
    for (const [u, v, w, bend = 0, pos = 0.5] of spec.edges) {
      const A = new Vector2(spec.nodes[u]);
      const B = new Vector2(spec.nodes[v]);
      if (u === v) {
        // a loop: a large teardrop outside the vertex, to its right
        const up = new Vector2(Math.cos(0.84), -Math.sin(0.84)), down = new Vector2(Math.cos(0.84), Math.sin(0.84));
        const a = A.add(up.scale(r + 6)), b = A.add(down.scale(r + 8)), ctrl = A.add(new Vector2(r * 4.4, 0));
        const mid = a.scale(0.25).add(ctrl.scale(0.5)).add(b.scale(0.25));
        const line = this.shape({a, ctrl, b}, {stroke: T.faint, lineWidth: 4, end: 0, opacity: 0});
        const wt = (<Txt text="" position={mid} fontSize={34 * k} fill={T.sub} opacity={0} />) as Txt;
        this.edgeLayer.add(line);
        this.edgeLayer.add(wt);
        this.E.set(u + v, {line, w: wt, u, v, a, ctrl, b, mid, nrm: new Vector2(1, 0), state: 'idle'});
        continue;
      }
      const dir = B.sub(A).normalized;
      // TikZ's `bend left`: the control point sits left of the direction of travel
      const left = new Vector2(dir.y, -dir.x);
      const ctrl = bend ? A.add(B).scale(0.5).add(left.scale((B.sub(A).magnitude / 2) * Math.tan((bend * Math.PI) / 180))) : null;
      const a = A.add((ctrl ? ctrl.sub(A).normalized : dir).scale(r + 6));
      const b = B.sub((ctrl ? B.sub(ctrl).normalized : dir).scale(r + 8));
      const mid = ctrl ? a.scale((1 - pos) ** 2).add(ctrl.scale(2 * (1 - pos) * pos)).add(b.scale(pos * pos)) : a.add(b.sub(a).scale(pos));
      const nrm = bend ? (bend > 0 ? left : left.scale(-1)) : new Vector2(-dir.y, dir.x);
      const line = this.shape({a, ctrl, b}, {stroke: T.faint, lineWidth: 4, end: 0, opacity: 0});
      const wt = (
        <Txt
          text={spec.weights === false ? '' : String(w)}
          position={mid.add(nrm.scale(30 * k))}
          fontFamily={FONT.serif}
          fontSize={34 * k}
          fill={T.sub}
          opacity={0}
        />
      ) as Txt;
      this.edgeLayer.add(line);
      this.edgeLayer.add(wt);
      this.E.set(u + v, {line, w: wt, u, v, a, ctrl, b, mid, nrm, state: 'idle'});
    }
    for (const [id, p] of Object.entries(spec.nodes)) {
      const pos = new Vector2(p);
      const c = (
        <Circle
          position={pos}
          size={2 * r}
          fill={T.bg}
          stroke={T.sub}
          lineWidth={4}
          scale={0}
        >
          <Txt text={id} fontFamily={FONT.math} fontSize={44 * k} fill={T.ink} y={-2} />
        </Circle>
      ) as Circle;
      const below = spec.tagBelow?.includes(id);
      const tag = (
        <Txt
          text=""
          position={pos.addY(below ? r + 40 * k : -(r + 38 * k))}
          fontFamily={FONT.serif}
          fontSize={38 * k}
          fill={T.sub}
          opacity={0}
        />
      ) as Txt;
      this.nodeLayer.add(c);
      this.nodeLayer.add(tag);
      this.N.set(id, {c, name: c.childAs<Txt>(0)!, tag, state: 'idle'});
    }
  }

  /** The drawing of an edge: a straight line or a quadratic curve. */
  private shape(e: {a: Vector2; ctrl: Vector2 | null; b: Vector2}, props: Record<string, unknown>): Curve {
    const common = {endArrow: this.spec.directed !== false, arrowSize: 18 * this.k, lineCap: 'round' as const, ...props};
    return (e.ctrl
      ? <QuadBezier p0={e.a} p1={e.ctrl} p2={e.b} {...common} />
      : <Line points={[e.a, e.b]} {...common} />) as Curve;
  }

  ids() {
    return [...this.N.keys()];
  }
  node(id: string) {
    return this.N.get(id)!.c;
  }
  tag(id: string) {
    return this.N.get(id)!.tag;
  }
  pos(id: string) {
    return this.N.get(id)!.c.position();
  }
  /** The edge u→v; in an undirected graph also the edge given as v–u. */
  edge(u: string, v: string) {
    const e = this.E.get(u + v) ?? (this.spec.directed === false ? this.E.get(v + u) : undefined);
    if (!e) throw new Error(`no edge ${u}${v}`);
    return e;
  }
  out(u: string) {
    return [...this.E.values()].filter(e => e.u === u);
  }
  /** Edges at u as [key, other end]: out-edges, and in an undirected graph all of them. */
  adj(u: string): [string, string][] {
    const und = this.spec.directed === false;
    return [...this.E.entries()].flatMap(([key, e]): [string, string][] =>
      e.u === u ? [[key, e.v]] : und && e.v === u ? [[key, e.u]] : []);
  }
  /** Midpoint of an edge, pushed to the weight's side by `off`. */
  edgeMid(u: string, v: string, off = 0) {
    const e = this.edge(u, v);
    return e.mid.add(e.nrm.scale(off));
  }

  /** Nodes pop in, then edges draw themselves, then weights fade in. */
  *appear() {
    yield* sequence(
      0.07,
      ...[...this.N.values()].map(n => n.c.scale(1, 0.55, easeOutBack)),
    );
    yield* sequence(
      0.06,
      ...[...this.E.values()].map(e =>
        all(e.line.opacity(1, 0.05), e.line.end(1, 0.55, easeInOutCubic)),
      ),
    );
    yield* all(...[...this.E.values()].map(e => e.w.opacity(1, 0.4)));
  }

  *showTags(text: string) {
    yield* sequence(
      0.05,
      ...[...this.N.values()].map(n => {
        n.tag.text(text);
        return n.tag.opacity(1, 0.35);
      }),
    );
  }

  tagColor(s: NodeState) {
    const T = this.T;
    return {idle: T.sub, dim: T.sub, frontier: T.frontier, current: T.current, update: T.update, final: T.final, path: T.current,
            reject: T.reject}[s];
  }

  *setNode(id: string, s: NodeState, dur: number = DUR.move) {
    const n = this.N.get(id)!;
    n.state = s;
    const L = look(this.T, s);
    n.c.lineDash(L.dash);
    yield* all(
      n.c.stroke(L.stroke, dur),
      n.c.fill(L.fill, dur),
      n.c.lineWidth(L.width + 1, dur),
      spot(n.c, L.glow, L.stroke, this.T, dur),
      n.tag.fill(this.tagColor(s), dur),
    );
  }

  *setEdge(u: string, v: string, s: EdgeState, dur: number = DUR.move) {
    const e = this.edge(u, v);
    const was = e.state;
    e.state = s;
    const K = linkLook(this.T, s);
    e.line.lineDash(K.dash);
    // opacity is the focus's, except for a dropped edge (and one leaving that state)
    const fade = s === 'dropped' || was === 'dropped';
    yield* all(
      fade ? e.line.opacity(K.opacity, dur) : undefined,
      e.line.stroke(K.stroke, dur),
      e.line.lineWidth(K.width, dur),
      e.line.shadowColor(K.stroke, dur),
      e.w.fill(K.label, dur),
    );
  }

  edgeState(u: string, v: string) {
    return this.edge(u, v).state;
  }

  /** A bright pulse runs along the edge from tail to head. */
  *travel(u: string, v: string, color = this.T.frontier, dur = 0.7) {
    const e0 = this.edge(u, v);
    const e = e0.u === u ? e0 : {...e0, a: e0.b, b: e0.a}; // an undirected edge walked from its head
    const sweep = this.shape(e, {stroke: color, lineWidth: 9, end: 0, endArrow: false, shadowColor: color, shadowBlur: this.T.glow});
    const dot = (
      <Circle size={20} fill={color} position={e.a} shadowColor={color} shadowBlur={24} />
    ) as Circle;
    this.fx.add(sweep);
    this.fx.add(dot);
    yield* all(
      sweep.end(1, dur, easeInOutCubic),
      tween(dur, x => dot.position(sweep.getPointAtPercentage(easeInOutCubic(x)).position)),
    );
    yield* all(sweep.start(1, 0.3), dot.opacity(0, 0.3), dot.scale(2, 0.3));
    sweep.remove();
    dot.remove();
  }

  private readonly badges = new Map<string, {n: Node; text: string}>();

  /** The text of a node's time badge (`d` or `f`), if it is shown. */
  badgeText(id: string, kind: 'd' | 'f') {
    return this.badges.get(id + kind)?.text;
  }

  /**
   * A DFS time badge on a vertex: a small pill `d 3` (discovery time) or `f 8` (finishing time) that pops in at the
   * moment it happens, above the vertex (below for `tagBelow`). With `times: 'df'` d is on the left and f on the right;
   * with `'f'` the f badge sits to the right of the centre line (a component label may use the centre).
   */
  *badge(id: string, kind: 'd' | 'f', text: string, color: string, dur: number = DUR.move) {
    const n = this.N.get(id)!;
    const k = this.k, fs = 32 * k, w = Math.round(fs * 0.58 * 4 + 14 * k), h = Math.round(fs * 1.5);
    const both = this.spec.times !== 'f';
    const off = both ? (w / 2 + 3) * (kind === 'd' ? -1 : 1) : 30 * k + w / 2;
    const below = this.spec.tagBelow?.includes(id);
    const p = n.c.position().add(new Vector2(off, below ? this.r + 6 * k + h / 2 : -(this.r + 6 * k + h / 2)));
    const b = (
      <Node position={p} scale={dur ? 0.5 : 1} opacity={dur ? 0 : 1}>
        <Rect width={w} height={h} radius={h / 2} fill={this.T.bg} stroke={color} lineWidth={3} />
        <Txt text={`${kind} ${text}`} fontFamily={FONT.serif} fontSize={fs} fill={color} />
      </Node>
    ) as Node;
    this.nodeLayer.add(b);
    this.badges.set(id + kind, {n: b, text});
    if (dur) yield* all(b.opacity(1, dur), b.scale(1, dur, easeOutBack));
  }

  /** Show a node's tag: a DFS time pair `d/f`, a BFS layer, any short label. */
  *label(id: string, text: string, color?: string) {
    const t = this.tag(id);
    if (t.opacity() === 0 || !t.text()) {
      t.text(text);
      if (color) t.fill(color);
      yield* t.opacity(1, 0.35);
    } else yield* roll(t, text, color);
  }

  *pulse(id: string, color: string) {
    yield* ring(this.fx, this.pos(id), this.r, color);
  }

  /** Dim everything except u, its out-edges and their heads. */
  *focus(u: string, dur = 0.4) {
    const keepE = new Set(this.adj(u).map(a => a[0]));
    const keepN = new Set([u, ...this.adj(u).map(a => a[1])]);
    yield* all(
      ...[...this.E.entries()].flatMap(([k, e]) => {
        const o = keepE.has(k) ? 1 : DIM;
        return [e.line.opacity(e.state === 'dropped' ? Math.min(o, 0.5) : o, dur), e.w.opacity(o, dur)];
      }),
      ...[...this.N.entries()].flatMap(([k, n]) => {
        const o = keepN.has(k) ? 1 : DIM;
        return [n.c.opacity(o, dur), n.tag.opacity(o, dur)];
      }),
    );
  }

  /** Dim everything not in `keep` (node ids and edge keys "uv"). */
  *only(keep: Set<string>, dur = 0.5) {
    yield* all(
      ...[...this.E.entries()].flatMap(([k, e]) => {
        const o = keep.has(k) ? 1 : DIM;
        return [e.line.opacity(e.state === 'dropped' ? Math.min(o, 0.5) : o, dur), e.w.opacity(o, dur)];
      }),
      ...[...this.N.entries()].flatMap(([k, n]) => {
        const o = keep.has(k) ? 1 : DIM;
        return [n.c.opacity(o, dur), n.tag.opacity(o, dur)];
      }),
    );
  }

  *unfocus(dur = 0.4) {
    yield* all(
      ...[...this.E.values()].flatMap(e => [e.line.opacity(e.state === 'dropped' ? 0.5 : 1, dur), e.w.opacity(1, dur)]),
      ...[...this.N.values()].flatMap(n => [n.c.opacity(1, dur), n.tag.opacity(1, dur)]),
    );
  }
}

/**
 * A topological order strip, in a region of the layout (aux): vertices fly
 * from the graph into a row of chips, at the back (Kahn's algorithm) or the
 * front (DFS finishing order); the others slide to make room. An empty
 * strip shows ∅.
 */
export class OrderStrip {
  readonly root = (<Node />) as Node;
  private readonly chips: {id: string; n: Node}[] = [];
  private readonly label?: Txt;
  private readonly empty: Txt;
  private readonly x0: number;

  constructor(private readonly T: Theme, private readonly o: {box: Box; label?: string; pitch?: number}) {
    const {box} = o;
    this.root.position([box.x, box.y + box.h / 2]);
    if (o.label) {
      this.label = (<Txt text={o.label} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.label} fill={T.sub} />) as Txt;
      this.root.add(this.label);
    }
    this.x0 = o.label ? o.label.length * FS.label * 0.5 + SPACE.l : 0;
    // an empty strip says so
    this.empty = (<Txt text="∅" x={this.x0} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.label} fill={T.sub} />) as Txt;
    this.root.add(this.empty);
    watchEmpty(this.root, 'the order strip', () => !this.chips.length && this.empty.opacity() < 0.5);
  }

  private slot(k: number) {
    return new Vector2(this.x0 + (this.o.pitch ?? UNIT.cell + SPACE.s) * (k + 0.5), 0);
  }

  /** v flies from `from` (canvas coordinates) into the strip. */
  *put(v: string, from: Vector2, at: 'front' | 'back' = 'back') {
    const L = look(this.T, 'final');
    const n = (
      <Node opacity={0}>
        <Circle size={UNIT.cell - SPACE.xs} stroke={L.stroke} lineWidth={L.width - 3} fill={L.fill} />
        <Txt text={v} fontFamily={FONT.math} fontSize={FS.label} fill={this.T.ink} />
      </Node>
    ) as Node;
    this.root.add(n);
    const k = at === 'front' ? 0 : this.chips.length;
    this.chips.splice(k, 0, {id: v, n});
    const here = this.root.position();
    yield* all(
      this.empty.opacity(0, DUR.quick),
      fly(this.root, v, from.sub(here), this.slot(k), {font: FONT.math, size: FS.big, color: this.T.final, toSize: FS.label}),
      ...this.chips.filter(c => c.n !== n).map(c => c.n.position(this.slot(this.chips.indexOf(c)), DUR.move, EASE.move)),
    );
    n.position(this.slot(k));
    yield* n.opacity(1, DUR.quick);
  }

  /** The chip at an end leaves (it fades upward, the others close ranks); a stack pops from the back. */
  *take(at: 'front' | 'back' = 'back') {
    const c = at === 'front' ? this.chips.shift() : this.chips.pop();
    if (!c) throw new Error('take from an empty strip');
    yield* all(
      c.n.opacity(0, DUR.move),
      c.n.position(c.n.position().addY(-UNIT.cell), DUR.move),
      ...this.chips.map((x, k) => x.n.position(this.slot(k), DUR.move, EASE.move)),
    );
    c.n.remove();
    if (!this.chips.length) yield* this.empty.opacity(1, DUR.quick);
    return c.id;
  }
}
