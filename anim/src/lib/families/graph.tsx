import {Circle, Curve, Line, Node, QuadBezier, Txt} from '@motion-canvas/2d';
import {
  Vector2,
  all,
  easeInOutCubic,
  easeOutBack,
  sequence,
  tween,
} from '@motion-canvas/core';
import {FONT, Theme, alpha} from '../theme';
import {ring} from '../fx';

export type NodeState = 'idle' | 'frontier' | 'current' | 'final' | 'dim';
export type EdgeState = 'idle' | 'tree' | 'active' | 'path' | 'reject';

/** An edge: tail, head, weight, and optionally a bend in degrees (TikZ's `bend left`). */
export type EdgeSpec = [string, string, number] | [string, string, number, number];

export interface GraphSpec {
  nodes: Record<string, [number, number]>;
  edges: EdgeSpec[];
  directed?: boolean;
  radius?: number;
  /** Where each node's value tag sits. Default: above. */
  tagBelow?: string[];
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

  constructor(private readonly T: Theme, readonly spec: GraphSpec) {
    this.r = spec.radius ?? 44;
    this.root.add(this.edgeLayer);
    this.root.add(this.nodeLayer);
    this.root.add(this.fx);
    const r = this.r;
    for (const [u, v, w, bend = 0] of spec.edges) {
      const A = new Vector2(spec.nodes[u]);
      const B = new Vector2(spec.nodes[v]);
      const dir = B.sub(A).normalized;
      // TikZ's `bend left`: the control point sits left of the direction of travel
      const left = new Vector2(dir.y, -dir.x);
      const ctrl = bend ? A.add(B).scale(0.5).add(left.scale((B.sub(A).magnitude / 2) * Math.tan((bend * Math.PI) / 180))) : null;
      const a = A.add((ctrl ? ctrl.sub(A).normalized : dir).scale(r + 6));
      const b = B.sub((ctrl ? B.sub(ctrl).normalized : dir).scale(r + 8));
      const mid = ctrl ? a.scale(0.25).add(ctrl.scale(0.5)).add(b.scale(0.25)) : a.add(b).scale(0.5);
      const nrm = bend ? (bend > 0 ? left : left.scale(-1)) : new Vector2(-dir.y, dir.x);
      const line = this.shape({a, ctrl, b}, {stroke: T.faint, lineWidth: 4, end: 0, opacity: 0});
      const wt = (
        <Txt
          text={String(w)}
          position={mid.add(nrm.scale(30))}
          fontFamily={FONT.serif}
          fontSize={34}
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
          <Txt text={id} fontFamily={FONT.math} fontSize={44} fill={T.ink} y={-2} />
        </Circle>
      ) as Circle;
      const below = spec.tagBelow?.includes(id);
      const tag = (
        <Txt
          text=""
          position={pos.addY(below ? r + 40 : -(r + 38))}
          fontFamily={FONT.serif}
          fontSize={38}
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
    const common = {endArrow: this.spec.directed !== false, arrowSize: 18, lineCap: 'round' as const, ...props};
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
  edge(u: string, v: string) {
    return this.E.get(u + v)!;
  }
  out(u: string) {
    return [...this.E.values()].filter(e => e.u === u);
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
    return {idle: T.sub, dim: T.sub, frontier: T.frontier, current: T.current, final: T.final}[s];
  }

  *setNode(id: string, s: NodeState, dur = 0.4) {
    const T = this.T;
    const n = this.N.get(id)!;
    n.state = s;
    const style = {
      idle: {stroke: T.sub, fill: T.bg, lw: 4, glow: 0},
      dim: {stroke: T.faint, fill: T.bg, lw: 4, glow: 0},
      frontier: {stroke: T.frontier, fill: alpha(T.frontier, 0.16), lw: 5, glow: 0},
      current: {stroke: T.current, fill: alpha(T.current, 0.28), lw: 6, glow: T.glow},
      final: {stroke: T.final, fill: alpha(T.final, 0.2), lw: 5, glow: 0},
    }[s];
    yield* all(
      n.c.stroke(style.stroke, dur),
      n.c.fill(style.fill, dur),
      n.c.lineWidth(style.lw, dur),
      n.c.shadowColor(style.stroke, dur),
      n.c.shadowBlur(style.glow, dur),
      n.tag.fill(this.tagColor(s), dur),
    );
  }

  *setEdge(u: string, v: string, s: EdgeState, dur = 0.4) {
    const T = this.T;
    const e = this.edge(u, v);
    e.state = s;
    const style = {
      idle: {c: T.faint, lw: 4, glow: 0, w: T.sub},
      tree: {c: T.ink, lw: 6, glow: 0, w: T.sub},
      active: {c: T.frontier, lw: 7, glow: T.glow * 0.8, w: T.frontier},
      path: {c: T.current, lw: 9, glow: T.glow, w: T.current},
      reject: {c: T.reject, lw: 6, glow: 0, w: T.reject},
    }[s];
    yield* all(
      e.line.stroke(style.c, dur),
      e.line.lineWidth(style.lw, dur),
      e.line.shadowColor(style.c, dur),
      e.line.shadowBlur(style.glow, dur),
      e.w.fill(style.w, dur),
    );
  }

  edgeState(u: string, v: string) {
    return this.edge(u, v).state;
  }

  /** A bright pulse runs along the edge from tail to head. */
  *travel(u: string, v: string, color = this.T.frontier, dur = 0.7) {
    const e = this.edge(u, v);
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

  *pulse(id: string, color: string) {
    yield* ring(this.fx, this.pos(id), this.r, color);
  }

  /** Dim everything except u, its out-edges and their heads. */
  *focus(u: string, dur = 0.4) {
    const keepE = new Set(this.out(u).map(e => e.u + e.v));
    const keepN = new Set([u, ...this.out(u).map(e => e.v)]);
    yield* all(
      ...[...this.E.entries()].flatMap(([k, e]) => {
        const o = keepE.has(k) ? 1 : 0.22;
        return [e.line.opacity(o, dur), e.w.opacity(o, dur)];
      }),
      ...[...this.N.entries()].flatMap(([k, n]) => {
        const o = keepN.has(k) ? 1 : 0.35;
        return [n.c.opacity(o, dur), n.tag.opacity(o, dur)];
      }),
    );
  }

  /** Dim everything not in `keep` (node ids and edge keys "uv"). */
  *only(keep: Set<string>, dur = 0.5) {
    yield* all(
      ...[...this.E.entries()].flatMap(([k, e]) => {
        const o = keep.has(k) ? 1 : 0.15;
        return [e.line.opacity(o, dur), e.w.opacity(o, dur)];
      }),
      ...[...this.N.entries()].flatMap(([k, n]) => {
        const o = keep.has(k) ? 1 : 0.3;
        return [n.c.opacity(o, dur), n.tag.opacity(o, dur)];
      }),
    );
  }

  *unfocus(dur = 0.4) {
    yield* all(
      ...[...this.E.values()].flatMap(e => [e.line.opacity(1, dur), e.w.opacity(1, dur)]),
      ...[...this.N.values()].flatMap(n => [n.c.opacity(1, dur), n.tag.opacity(1, dur)]),
    );
  }
}
