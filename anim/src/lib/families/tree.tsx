import type {Vector2} from '@motion-canvas/core';
import {Diagram, type DLink, type DNode, type DSpec} from '../diagram';
import {type Box, SPACE, UNIT, centre, snap} from '../layouts.ts';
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
    super(T, {...o, radius: o.radius ?? 48, keyW: o.keyW ?? 76}); // larger than the diagram default: a tree is read at a glance
    this.levelH = o.levelH ?? UNIT.level * 1.25;
    this.slotW = o.slotW ?? 2 * UNIT.cell;
  }

  private readonly levelH: number; // the most a level may take
  private readonly slotW: number; // the most an in-order slot (or a key's width) may take

  /**
   * Canvas positions for a shape: the tidy layout spread to fill the box, up
   * to `slotW` per slot and `levelH` per level, centred; nodes keep their size.
   */
  place(s: TreeShape): Record<string, [number, number]> {
    const u = tidy(s, Object.values(s.nodes).some(n => n.edge !== undefined || n.box) ? {binary: false} : {});
    const xs = Object.values(u).map(p => p[0]), ys = Object.values(u).map(p => p[1]);
    if (!xs.length) return {};
    const [x0, x1, y1] = [Math.min(...xs), Math.max(...xs), Math.max(...ys)];
    const multi = Object.values(s.nodes).some(n => n.keys.length > 1 || n.box);
    const halfW = multi ? (Math.max(...Object.values(s.nodes).map(n => n.keys.length)) * this.kw) / 2 : this.r;
    const padX = halfW + SPACE.l, padY = this.r + SPACE.l;
    // a multi-key tree is laid out in key widths: a unit is one key, spread a little at most
    const sx = Math.min(multi ? this.kw * 2.2 : this.slotW, x1 > x0 ? (this.box.w - 2 * padX) / (x1 - x0) : Infinity);
    const sy = Math.min(this.levelH, y1 > 0 ? (this.box.h - 2 * padY) / y1 : Infinity);
    if (sx < (multi ? this.kw : 1.25 * this.r) || sy < 2 * this.r + SPACE.s) throw new Error('tree: the shape does not fit its region');
    const [cx, cy] = centre(this.box);
    const out: Record<string, [number, number]> = {};
    for (const [id, [x, y]] of Object.entries(u)) out[id] = [snap(cx + (x - (x0 + x1) / 2) * sx), snap(cy + (y - y1 / 2) * (Number.isFinite(sy) ? sy : 0))];
    return out;
  }

  spec(s: TreeShape): DSpec {
    const at = this.place(s);
    const nodes: DNode[] = Object.keys(at).map(id => ({
      id, at: at[id], keys: s.nodes[id].keys,
      state: s.nodes[id].color ?? (s.nodes[id].end ? 'final' : undefined),
      shape: s.nodes[id].box ? 'box' : undefined,
    }));
    const multi = Object.values(s.nodes).some(n => n.keys.length > 1 || n.box);
    const links: DLink[] = [];
    for (const id of Object.keys(at))
      s.nodes[id].children.forEach((c, k) => {
        if (c) links.push({from: id, to: c, arrow: false, port: multi && s.nodes[id].keys.length > 1 ? k : undefined, label: s.nodes[c]?.edge});
      });
    return {nodes, links};
  }

  *build(s: TreeShape) {
    yield* this.appear(this.spec(s));
  }

  /**
   * Move to the shape after an insertion, deletion, rotation or split. In a trie a new node is born
   * at its parent and slides out to its place, the link and its letter drawing as it goes; with `from`
   * (the carried key) any new node slides out of that point; a link that turns round (a rotation) makes
   * its two nodes swing about each other.
   */
  *show(s: TreeShape, dur?: number, o: {from?: Vector2} = {}) {
    const spec = this.spec(s);
    const fresh = spec.nodes.filter(n => !this.has(n.id));
    const turned = spec.links.find(l => this.L.has(`${l.to}>${l.from}`) && !this.L.has(`${l.from}>${l.to}`));
    const orbit: [string, string] | undefined = turned ? [turned.from, turned.to] : undefined;
    if (!fresh.length || !this.ids().length) {
      yield* this.sync(spec, dur, {orbit});
      return;
    }
    if (o.from) {
      yield* this.sync(spec, dur, {start: new Map(fresh.map(n => [n.id, o.from!] as [string, Vector2]))});
      return;
    }
    if (!Object.values(s.nodes).some(n => n.edge !== undefined)) {
      yield* this.sync(spec, dur);
      return;
    }
    const at = new Map(spec.nodes.map(n => [n.id, n.at] as [string, [number, number]]));
    const born = new Set(fresh.map(n => n.id));
    const parent = new Map(spec.links.map(l => [l.to, l.from]));
    const home = (id: string): [number, number] => (born.has(id) && parent.has(id) ? home(parent.get(id)!) : at.get(id)!);
    yield* this.sync({...spec, nodes: spec.nodes.map(n => (born.has(n.id) ? {...n, at: home(n.id)} : n))}, dur);
    yield* this.sync(spec, dur);
  }
}
