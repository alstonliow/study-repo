import {noteLines} from './marks';
import {Node, Txt, type View2D} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all} from '@motion-canvas/core';
import {useData} from './data.ts';
import {type Box, type LayoutOptions, type StageLayout, centre, layout} from './layouts.ts';
import {DUR, EASE, setSpeed} from './motion.ts';
import {Caption} from './panels';
import {Pseudocode} from './pseudo';
import {FONT, FS, type Theme} from './theme';
import {VarsPanel} from './widgets';

/**
 * The skeleton every scene is built on (meta/SPEC.md §18.4 item 6): the title,
 * the pseudocode column, the stage regions of a layout, the variables dock and
 * the narration dock. A scene calls `useFrame`, builds its views in the boxes
 * of `F.L` (`stage`, `aux`, `stage2`) and adds them with `F.put(region, ...)`;
 * it never positions a panel by hand.
 *
 * The frame tells the key-frame checks (src/player/layout.ts) where its
 * regions are and what was put in them: the content of a region must stay in
 * it and fill enough of it.
 */
export interface Region {
  name: string;
  box: Box;
  nodes: () => Node[];
  fill: boolean; // checked for the fill ratio (stage regions; not the docks)
  mayEmpty?: boolean; // the region may end empty or nearly so (a tree whose nodes have left for the array): no fill check
}

export type Place = 'stage' | 'stage2' | 'aux';

export interface FrameOptions extends LayoutOptions {
  title?: string; // default: the algorithm's caption
  code?: boolean; // show the pseudocode (default true)
  vars?: boolean; // the variables dock (default false); its names come with `F.vars.declare`
  speed?: number; // the pace of routine motion (default 1; array scenes use 0.6); pauses on key frames are not scaled
  codeSize?: number; // the pseudocode's font size (default 30; the minimum for a long algorithm)
  codeSlack?: number; // px kept free at the right of the pseudocode rows (a line whose maths is wider than estimated)
  minLine?: number; // the least line height of the pseudocode (default 40; 36 for 21 numbered lines at 28 px)
  history?: boolean; // the variables dock keeps the replaced value, struck through
}

export class Frame {
  readonly root = (<Node />) as Node;
  readonly title: Txt;
  readonly code?: Pseudocode;
  readonly cap: Caption;
  readonly vars?: VarsPanel;
  /** The camera: every view placed in a region is in here; zoom, pan and home move it. */
  readonly stage = (<Node />) as Node;
  private readonly placed: Partial<Record<Place, Node[]>> = {};

  constructor(readonly T: Theme, readonly L: StageLayout, o: FrameOptions = {}) {
    setSpeed(o.speed ?? 1);
    this.title = (<Txt text={o.title ?? useData().algorithm.caption.replace(/\\mathrm\{([^}]*)\}/g, '$1').replace(/\$/g, '').replace(/\\_/g, '_')} position={L.title} offset={[-1, 0]}
                       fontFamily={FONT.serif} fontSize={FS.title} fill={T.ink} opacity={0} />) as Txt;
    this.cap = new Caption(T, {position: centre(L.caption), width: L.caption.w});
    this.root.add([this.stage, this.title, this.cap.root]);
    if (o.code !== false) {
      const n = useData().algorithm.lines.length + 2; // the lines, the caption and the rules
      const fontSize = o.codeSize ?? (n <= 16 ? 30 : FS.min);
      const lineHeight = Math.max(o.minLine ?? 40, Math.min(56, Math.floor(L.code.h / n / 8) * 8));
      this.code = new Pseudocode(T, {position: [L.code.x, L.code.y], width: L.code.w, fontSize, lineHeight, height: L.code.h, minLineHeight: o.minLine, slack: o.codeSlack});
      this.root.add(this.code.root);
    }
    noteLines([]); // a new frame's pseudocode starts with nothing lit
    if (L.vars) {
      this.vars = new VarsPanel(T, L.vars, {history: o.history});
      this.root.add(this.vars.root);
    }
  }

  private readonly emptyOk = new Set<string>();
  /** Declare that a stage region ends nearly empty on purpose (heap sort's tree): the fill check skips it. */
  mayEmpty(region: Place) {
    this.emptyOk.add(region);
    return this;
  }

  /** Add views to the stage, in a region of the layout (for the fill and bounds checks). */
  put(region: Place, ...nodes: Node[]) {
    if (!this.L[region]) throw new Error(`layout ${this.L.name} has no ${region} region`);
    this.stage.add(nodes);
    (this.placed[region] ??= []).push(...nodes);
    return this;
  }

  regions(): Region[] {
    const out: Region[] = [];
    // while the camera is away from home the stage regions are not checked
    for (const name of this.zoomed ? [] : (['stage', 'stage2', 'aux'] as const)) {
      const box = this.L[name];
      if (box) out.push({name, box, fill: true, mayEmpty: this.emptyOk.has(name), nodes: () => (this.placed[name] ?? []).filter(n => n.parent())});
    }
    // the line highlight bleeds a little into the gutters on purpose
    if (this.code) out.push({name: 'code', box: {...this.L.code, x: this.L.code.x - 16, w: this.L.code.w + 32}, fill: false, nodes: () => [this.code!.root]});
    if (this.vars && this.L.vars) out.push({name: 'vars', box: this.L.vars, fill: false, nodes: () => [this.vars!.root]});
    out.push({name: 'caption', box: this.L.caption, fill: false, nodes: () => [this.cap.root]});
    return out;
  }

  /** The camera is away from home (zoomed or panned). */
  get zoomed() {
    return this.stage.scale().x !== 1 || !this.stage.position().exactlyEquals(Vector2.zero);
  }

  /** The left side the stage regions share, the camera's view. */
  private view(): Box {
    const bs = (['stage', 'stage2', 'aux'] as const).map(k => this.L[k]).filter((b): b is Box => !!b);
    const x0 = Math.min(...bs.map(b => b.x)), y0 = Math.min(...bs.map(b => b.y));
    const x1 = Math.max(...bs.map(b => b.x + b.w)), y1 = Math.max(...bs.map(b => b.y + b.h));
    return {x: x0, y: y0, w: x1 - x0, h: y1 - y0};
  }

  /**
   * Zoom the camera onto a box (or a point) of the stage, in canvas
   * coordinates: its centre moves to the centre of the view, scaled by
   * `zoom` (default: as much as fits, at most 2). Back with `home`.
   */
  *zoom(on: Box | [number, number], zoom?: number, dur: number = DUR.travel): ThreadGenerator {
    const v = this.view();
    const c = new Vector2(Array.isArray(on) ? on : centre(on));
    const k = zoom ?? (Array.isArray(on) ? 1.6 : Math.min(2, v.w / on.w, v.h / on.h));
    const to = new Vector2(centre(v)).sub(c.scale(k));
    yield* all(this.stage.scale(k, dur, EASE.move), this.stage.position(to, dur, EASE.move));
  }

  /** Pan the camera so canvas point `to` is at the centre of the view, at the current zoom. */
  *pan(to: [number, number], dur: number = DUR.travel): ThreadGenerator {
    const k = this.stage.scale().x;
    yield* this.stage.position(new Vector2(centre(this.view())).sub(new Vector2(to).scale(k)), dur, EASE.move);
  }

  /** The camera back home: scale 1, no offset. */
  *home(dur: number = DUR.travel): ThreadGenerator {
    yield* all(this.stage.scale(1, dur, EASE.move), this.stage.position(Vector2.zero, dur, EASE.move));
  }

  /** Fade in nodes placed with their opacity at 0 (panels). */
  *show(...nodes: Node[]): ThreadGenerator {
    yield* all(...nodes.map(n => n.opacity(1, DUR.travel)));
  }

  /** The title and the pseudocode fade in, with any views given. */
  *enter(...g: (ThreadGenerator | undefined)[]): ThreadGenerator {
    yield* all(this.title.opacity(1, DUR.travel), this.code ? this.code.root.opacity(1, DUR.travel) : undefined, ...g);
  }
}

/** Build the frame of a scene in layout `name` and add it to the view. */
export function useFrame(T: Theme, view: View2D, name: StageLayout['name'], o: FrameOptions = {}) {
  const F = new Frame(T, layout(name, o), o);
  view.add(F.root);
  (view as any).__frame = F; // for the key-frame checks
  return F;
}
