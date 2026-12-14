import {Diagram, type DSpec} from '../diagram';
import {type Box, SPACE, UNIT, centre, snap} from '../layouts.ts';
import type {Theme} from '../theme';
import type {PtrShape} from './pointer-events.ts';

/**
 * The pointer view (meta/SPEC.md §18.4 item 5): a PtrShape (see the builders
 * in pointer-events.ts) drawn on a grid inside a stage box. `show` moves to
 * the shape after an insertion, a deletion, a union or a path compression;
 * links swing to their new ends.
 */
export class PointerView extends Diagram {
  constructor(T: Theme, box: Box, o: {colW?: number; rowH?: number; radius?: number; keyW?: number; keyH?: number; room?: {above?: number; below?: number}} = {}) {
    super(T, {keyW: 96, keyH: UNIT.row, ...o});
    // room kept free above and below the grid (the ways round of a circular list)
    const a = o.room?.above ?? 0, b = o.room?.below ?? 0;
    this.box = {...box, y: box.y + a, h: box.h - a - b};
    this.colW = o.colW;
    this.rowH = o.rowH;
  }

  private readonly box: Box;
  private readonly colW?: number; // fixed px per grid column; default: spread to fill, at most 2 cells
  private readonly rowH?: number; // fixed px per grid row (a hash table: UNIT.cell, slots touching)

  /** Grid units to canvas: the shape spread to fill the stage box (or at the fixed pitch), centred. */
  spec(s: PtrShape): DSpec {
    const ats = Object.values(s.nodes).map(n => n.at);
    const [c0, c1] = [Math.min(...ats.map(a => a[0])), Math.max(...ats.map(a => a[0]))];
    const [r0, r1] = [Math.min(...ats.map(a => a[1])), Math.max(...ats.map(a => a[1]))];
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
  }

  *show(s: PtrShape, dur?: number) {
    yield* this.sync(this.spec(s), dur);
  }
}
