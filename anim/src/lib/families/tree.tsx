import {Diagram, type DLink, type DNode, type DSpec} from '../diagram';
import type {Box} from '../layouts.ts';
import type {Theme} from '../theme';
import {tidy, type TreeShape} from './tree-events.ts';

/**
 * The tree view (meta/SPEC.md §18.4 item 5): a TreeShape drawn with the tidy
 * layout inside a stage box. `show` moves the drawing to a new shape, so an
 * insertion, a deletion, a rotation and a node split are one call each;
 * recolouring, fields, key swaps and paths come from Diagram.
 */
export class TreeView extends Diagram {
  constructor(T: Theme, private readonly box: Box, o: {radius?: number; keyW?: number; levelH?: number; slotW?: number} = {}) {
    super(T, o);
    this.levelH = o.levelH ?? 130;
    this.slotW = o.slotW ?? 110;
  }
  private readonly levelH: number;
  private readonly slotW: number;

  /** Canvas positions for a shape: centred in the box, shrunk to fit if needed. */
  place(s: TreeShape): Record<string, [number, number]> {
    const u = tidy(s);
    const xs = Object.values(u).map(p => p[0]), ys = Object.values(u).map(p => p[1]);
    if (!xs.length) return {};
    const [x0, x1, y1] = [Math.min(...xs), Math.max(...xs), Math.max(...ys)];
    const pad = this.r + 10;
    const sx = Math.min(this.slotW, x1 > x0 ? (this.box.w - 2 * pad) / (x1 - x0) : this.slotW);
    const sy = Math.min(this.levelH, y1 > 0 ? (this.box.h - 2 * pad) / y1 : this.levelH);
    const cx = this.box.x + this.box.w / 2, top = this.box.y + pad;
    const out: Record<string, [number, number]> = {};
    for (const [id, [x, y]] of Object.entries(u)) out[id] = [cx + (x - (x0 + x1) / 2) * sx, top + y * sy];
    return out;
  }

  spec(s: TreeShape): DSpec {
    const at = this.place(s);
    const nodes: DNode[] = Object.keys(at).map(id => ({
      id, at: at[id], keys: s.nodes[id].keys,
      state: s.nodes[id].color,
    }));
    const multi = Object.values(s.nodes).some(n => n.keys.length > 1);
    const links: DLink[] = [];
    for (const id of Object.keys(at))
      s.nodes[id].children.forEach((c, k) => {
        if (c) links.push({from: id, to: c, arrow: false, port: multi ? k : undefined});
      });
    return {nodes, links};
  }

  *build(s: TreeShape) {
    yield* this.appear(this.spec(s));
  }

  /** Move to the shape after an insertion, deletion, rotation or split. */
  *show(s: TreeShape, dur?: number) {
    yield* this.sync(this.spec(s), dur);
  }
}
