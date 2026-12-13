import {Diagram, type DSpec} from '../diagram';
import type {Box} from '../layouts.ts';
import type {Theme} from '../theme';
import type {PtrShape} from './pointer-events.ts';

/**
 * The pointer view (meta/SPEC.md §18.4 item 5): a PtrShape (see the builders
 * in pointer-events.ts) drawn on a grid inside a stage box. `show` moves to
 * the shape after an insertion, a deletion, a union or a path compression;
 * links swing to their new ends.
 */
export class PointerView extends Diagram {
  constructor(T: Theme, private readonly box: Box, o: {colW?: number; rowH?: number; radius?: number; keyW?: number; keyH?: number} = {}) {
    super(T, {keyW: 84, keyH: 56, ...o});
    this.colW = o.colW ?? 120;
    this.rowH = o.rowH ?? 96;
  }
  private readonly colW: number;
  private readonly rowH: number;

  /** Grid units to canvas: the shape's bounding box centred in the stage box. */
  spec(s: PtrShape): DSpec {
    const ats = Object.values(s.nodes).map(n => n.at);
    const [c0, c1] = [Math.min(...ats.map(a => a[0])), Math.max(...ats.map(a => a[0]))];
    const [r0, r1] = [Math.min(...ats.map(a => a[1])), Math.max(...ats.map(a => a[1]))];
    const cx = this.box.x + this.box.w / 2, cy = this.box.y + this.box.h / 2;
    const at = ([c, r]: [number, number]): [number, number] => [cx + (c - (c0 + c1) / 2) * this.colW, cy + (r - (r0 + r1) / 2) * this.rowH];
    return {
      nodes: Object.entries(s.nodes).map(([id, n]) => ({id, at: at(n.at), keys: n.keys, shape: n.shape})),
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
