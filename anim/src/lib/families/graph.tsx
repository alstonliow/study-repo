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
import {type Box, LABEL_R, SPACE, UNIT} from '../layouts.ts';
import {DUR, EASE} from '../motion.ts';
import {DIM, linkLook, look, tint, type LinkState} from '../states.ts';
import {watchEmpty} from '../checks.ts';
import {FONT, Theme} from '../theme';
import {fly, ring, roll} from '../fx';
import {FS} from '../theme';
import {placeLabels} from '../sidelabels.ts';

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
  /**
   * What the two badges are called (default `d` and `f`; bridges: `tin` and `low`). `stacked` puts the `d` badge above the vertex and
   * the `f` badge below it, centred, instead of side by side. `clear`: each badge takes the first side of its vertex where it covers no edge,
   * vertex or other badge (sidelabels.ts), `d` before `f`.
   */
  /** Value tags (`label`) take the first side of their vertex that covers no edge or vertex, instead of above or below (sidelabels.ts). */
  tagSides?: boolean;
  /** Edges (`uv`) whose weight is not written (a family of edges whose weight the scene says once). */
  quiet?: string[];
  /** Vertices drawn as rounded squares (cut vertices of a block-cut tree). */
  square?: string[];
  badges?: {d: string; f: string; stacked?: boolean; clear?: boolean; bounds?: Box};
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
          text={spec.weights === false || spec.quiet?.includes(u + v) ? '' : String(w)}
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
      const c = (spec.square?.includes(id) ? (
        <Rect position={pos} size={2 * r} radius={r / 3} fill={T.bg} stroke={T.sub} lineWidth={4} scale={0}>
          <Txt text={id} fontFamily={FONT.math} fontSize={44 * k} fill={T.ink} y={-2} />
        </Rect>
      ) : (
        <Circle position={pos} size={2 * r} fill={T.bg} stroke={T.sub} lineWidth={4} scale={0}>
          <Txt text={id} fontFamily={FONT.math} fontSize={44 * k} fill={T.ink} y={-2} />
        </Circle>
      )) as unknown as Circle;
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
    if (spec.tagSides) {
      // vertices listed in `tagBelow` keep their tag below (leaves of a tree); the others take the first clear side
      const ids = [...this.N.keys()].filter(id => !spec.tagBelow?.includes(id));
      const picks = placeLabels({
        nodes: new Map([...this.N.keys()].map(id => [id, {x: spec.nodes[id][0], y: spec.nodes[id][1]}])), r, edges: spec.edges.map(e => [e[0], e[1]] as [string, string]),
        labels: ids.map(node => ({node, w: 60 * k, h: 46 * k})),
      });
      ids.forEach((id, i) => this.N.get(id)!.tag.position([picks[i].x, picks[i].y]));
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

  /**
   * Where a sum of w × h stands beside an edge: past the weight; on a steep edge in the weight's place (`over`: side by
   * side they would read as one number); on the edge's other side where it would run into the pseudocode.
   */
  besideEdge(u: string, v: string, w: number, h: number): {at: Vector2; over: boolean} {
    const n = this.edge(u, v).nrm, half = (Math.abs(n.x) * w + Math.abs(n.y) * h) / 2; // the text's extent across the edge
    const over = Math.abs(n.x) > 0.75;
    const at = this.edgeMid(u, v, over ? half + SPACE.s : 66 * this.k);
    return at.x + w / 2 <= LABEL_R ? {at, over} : {at: this.edgeMid(u, v, -(half + SPACE.xs)), over: false};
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

  /** All vertices pop in, no edge yet (a drawing whose edges are added one by one). */
  *appearNodes() {
    yield* sequence(0.07, ...[...this.N.values()].map(n => n.c.scale(1, 0.55, easeOutBack)));
  }

  /** One vertex pops in (for a drawing that grows: the block-cut tree). */
  *showNode(id: string) {
    yield* this.N.get(id)!.c.scale(1, 0.55, easeOutBack);
  }

  /** One edge draws itself. */
  *showEdge(u: string, v: string) {
    const e = this.edge(u, v);
    yield* all(e.line.opacity(1, 0.05), e.line.end(1, 0.55, easeInOutCubic), e.w.opacity(1, 0.4));
  }

  /** One edge goes away. */
  *hideEdge(u: string, v: string) {
    const e = this.edge(u, v);
    yield* all(e.line.opacity(0, DUR.move), e.w.opacity(0, DUR.move));
    e.line.end(0);
  }

  /** One vertex and its edges leave. */
  *hideNode(id: string) {
    const n = this.N.get(id)!;
    yield* all(
      n.c.opacity(0, DUR.move), n.tag.opacity(0, DUR.move),
      ...[...this.E.values()].filter(e => e.u === id || e.v === id).map(e => all(e.line.opacity(0, DUR.move), e.w.opacity(0, DUR.move))),
    );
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

  private readonly badges = new Map<string, {n: Node; text: string; txt: Txt; name: string}>();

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
    const k = this.k, fs = 32 * k, name = this.spec.badges?.[kind] ?? kind;
    if (this.spec.badges?.clear) return yield* this.pillRow(id, kind, text, color, dur);
    const w = Math.round(fs * 0.58 * (name.length + 3) + 14 * k), h = Math.round(fs * 1.5);
    const stacked = this.spec.badges?.stacked;
    const both = this.spec.times !== 'f';
    const off = stacked ? 0 : both ? (w / 2 + 3) * (kind === 'd' ? -1 : 1) : 30 * k + w / 2;
    const below = stacked ? kind === 'f' : this.spec.tagBelow?.includes(id);
    const p = n.c.position().add(new Vector2(off, below ? this.r + 6 * k + h / 2 : -(this.r + 6 * k + h / 2)));
    const txt = (<Txt text={`${name} ${text}`} fontFamily={FONT.serif} fontSize={fs} fill={color} />) as Txt;
    const b = (
      <Node position={p} scale={dur ? 0.5 : 1} opacity={dur ? 0 : 1}>
        <Rect width={w} height={h} radius={h / 2} fill={this.T.bg} stroke={color} lineWidth={3} />
        {txt}
      </Node>
    ) as Node;
    this.nodeLayer.add(b);
    this.badges.set(id + kind, {n: b, text, txt, name});
    if (dur) yield* all(b.opacity(1, dur), b.scale(1, dur, easeOutBack));
  }

  /**
   * `badges.clear`: both badges of a vertex are the two rows of one plate (`tin 3` over `low 1`) at the first side of the vertex that
   * covers no edge, vertex or other plate (sidelabels.ts). The plate appears with its first row; the second row fades in.
   */
  private readonly plates = new Map<string, Node>();
  private *pillRow(id: string, kind: 'd' | 'f', text: string, color: string, dur: number) {
    const k = this.k, fs = 32 * k, name = this.spec.badges![kind] ?? kind;
    const {x, y, w, h} = this.plateSpot(id);
    const row = (<Txt text={`${name} ${text}`} fontFamily={FONT.serif} fontSize={fs} fill={color} y={(kind === 'd' ? -1 : 1) * 0.7 * fs} opacity={kind === 'd' && dur ? 0 : kind === 'f' && dur ? 0 : 1} />) as Txt;
    let plate = this.plates.get(id);
    if (!plate) {
      plate = (
        <Node position={[x, y]} scale={dur ? 0.5 : 1} opacity={dur ? 0 : 1}>
          <Rect width={w} height={h} radius={h / 5} fill={this.T.bg} stroke={this.T.sub} lineWidth={3} />
        </Node>
      ) as Node;
      this.nodeLayer.add(plate);
      this.plates.set(id, plate);
      plate.add(row);
      this.badges.set(id + kind, {n: plate, text, txt: row, name});
      row.opacity(1);
      if (dur) yield* all(plate.opacity(1, dur), plate.scale(1, dur, easeOutBack));
    } else {
      plate.add(row);
      this.badges.set(id + kind, {n: plate, text, txt: row, name});
      if (dur) yield* row.opacity(1, DUR.move);
      else row.opacity(1);
    }
  }

  private spots?: Map<string, {x: number; y: number; w: number; h: number}>;
  /** The place and size of every vertex's plate, found once (all plates at the same time, in vertex order). */
  private plateSpot(id: string) {
    if (!this.spots) {
      const k = this.k, fs = 32 * k;
      const names = this.spec.badges!;
      const w = Math.round(fs * 0.58 * (Math.max(names.d.length, names.f.length) + 3) + 14 * k), h = Math.round(fs * 2.8);
      const ids = this.ids();
      const picks = placeLabels({
        nodes: new Map(ids.map(i => [i, {x: this.pos(i).x, y: this.pos(i).y}])), r: this.r,
        edges: this.spec.edges.map(e => [e[0], e[1]] as [string, string]),
        labels: ids.map(node => ({node, w, h})),
        sides: [[1, 0], [-1, 0], [0, -1], [0, 1], [0.7, -0.7], [-0.7, -0.7], [0.7, 0.7], [-0.7, 0.7]],
        bounds: names.bounds,
      });
      this.spots = new Map(ids.map((i, j) => [i, {x: picks[j].x, y: picks[j].y, w, h}]));
    }
    return this.spots.get(id)!;
  }

  /** A badge that is shown takes a new value: the number rolls (or only the colour changes when it stays). */
  *rollBadge(id: string, kind: 'd' | 'f', text: string, color: string) {
    const b = this.badges.get(id + kind)!;
    const was = b.text;
    b.text = text;
    if (was === text) yield* b.txt.fill(color, DUR.quick);
    else yield* roll(b.txt, `${b.name} ${text}`, color);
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
