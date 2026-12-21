import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {type Box, SPACE, centre, column} from '../layouts.ts';
import {DUR} from '../motion.ts';
import {linkLook, tint, type LinkState} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';

/** The kinds of edge a depth-first search finds, in the order the legend lists them. */
export const EDGE_KINDS = ['tree', 'back', 'forward', 'cross', 'path'] as const;
export type EdgeKind = (typeof EDGE_KINDS)[number];

/**
 * The edge-type legend of a depth-first search, fixed in a region of the layout (aux): one entry per kind, a short
 * sample drawn in the kind's own style and its name. The entry of the kind just found lights up (a tinted pill) and
 * stays lit until the next kind is found.
 */
export class EdgeLegend {
  readonly root = (<Node />) as Node;
  private readonly entry = new Map<EdgeKind, {pill: Rect; txt: Txt}>();
  private lit: EdgeKind | null = null;

  /** `kinds`: the entries as [link state, name]; default the four kinds of a DFS (an undirected search: tree, back, and a bridge as `path`). */
  constructor(private readonly T: Theme, box: Box, kinds?: [EdgeKind, string][]) {
    this.root.position(centre(box)).opacity(0);
    const list = kinds ?? EDGE_KINDS.slice(0, 4).map(k => [k, k] as [EdgeKind, string]);
    list.forEach(([kind, name], i) => {
      const c = column(box, i, list.length, SPACE.s);
      const x = c.x + c.w / 2 - centre(box)[0];
      const K = linkLook(T, kind as LinkState);
      const pill = (<Rect x={x} width={c.w - SPACE.xs} height={Math.min(box.h, 64)} radius={14} fill={T.bg} stroke={T.bg} lineWidth={3} />) as Rect;
      const sample = (
        <Line points={[[x - c.w / 2 + SPACE.m, 0], [x - c.w / 2 + SPACE.m + 64, 0]]} stroke={K.stroke} lineWidth={K.width} lineDash={K.dash}
              endArrow arrowSize={16} lineCap="round" />
      ) as Line;
      const txt = (<Txt text={name} x={x - c.w / 2 + SPACE.m + 64 + SPACE.s} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} />) as Txt;
      this.root.add([pill, sample, txt]);
      this.entry.set(kind, {pill, txt});
    });
  }

  *appear() {
    yield* this.root.opacity(1, DUR.travel);
  }

  /** The entry of `kind` lights up; the one lit before goes back to rest. */
  *light(kind: EdgeKind) {
    const T = this.T;
    const was = this.lit && this.lit !== kind ? this.entry.get(this.lit) : undefined;
    this.lit = kind;
    const now = this.entry.get(kind)!;
    const K = linkLook(T, kind as LinkState);
    yield* all(
      was ? was.pill.stroke(T.bg, DUR.quick) : undefined,
      was ? was.pill.fill(T.bg, DUR.quick) : undefined,
      was ? was.txt.fill(T.sub, DUR.quick) : undefined,
      now.pill.stroke(K.stroke, DUR.quick),
      now.pill.fill(tint(K.stroke, 0.14), DUR.quick),
      now.txt.fill(T.ink, DUR.quick),
    );
  }
}
