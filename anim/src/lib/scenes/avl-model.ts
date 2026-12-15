// The AVL model shared by the AVL scenes' algorithms (plain TS, no rendering imports): nodes with stored heights, the skew,
// rotations that yield the shape afterwards, and the checks the tests use.
import type {TreeEvent, TreeShape} from '../families/tree-events.ts';

/** An AVL (or any binary search) tree as nested nodes. */
export interface AN {
  k: number;
  l?: AN;
  r?: AN;
}

export interface Node {
  k: number;
  p: Node | null;
  l: Node | null;
  r: Node | null;
  h: number; // height; a leaf has 0, an empty subtree -1
}

export const height = (n: Node | null) => (n ? n.h : -1);
export const skew = (n: Node) => height(n.r) - height(n.l);
/** A skew as it is written on a node: +1, 0, −1. */
export const skewText = (s: number) => (s > 0 ? `+${s}` : s < 0 ? `−${-s}` : '0');

export class Avl {
  root: Node | null = null;
  private readonly prefix: string;
  constructor(t: AN | null | undefined = null, prefix = 'n') {
    this.prefix = prefix;
    this.root = this.load(t, null);
  }
  id = (n: Node) => `${this.prefix}${n.k}`;

  private load(t: AN | null | undefined, p: Node | null): Node | null {
    if (!t) return null;
    const n: Node = {k: t.k, p, l: null, r: null, h: 0};
    n.l = this.load(t.l, n);
    n.r = this.load(t.r, n);
    n.h = 1 + Math.max(height(n.l), height(n.r));
    return n;
  }

  /** The structure as a TreeShape, keys only. */
  shape(): TreeShape {
    const nodes: TreeShape['nodes'] = {};
    const walk = (n: Node | null) => {
      if (!n) return;
      nodes[this.id(n)] = {keys: [n.k], children: [n.l ? this.id(n.l) : null, n.r ? this.id(n.r) : null]};
      walk(n.l);
      walk(n.r);
    };
    walk(this.root);
    return {root: this.root ? this.id(this.root) : null, nodes};
  }

  dump(n: Node | null = this.root): AN | undefined {
    return n ? {k: n.k, l: this.dump(n.l), r: this.dump(n.r)} : undefined;
  }

  find(k: number): Node {
    let n = this.root;
    while (n && n.k !== k) n = k < n.k ? n.l : n.r;
    if (!n) throw new Error(`no node ${k}`);
    return n;
  }

  /** Recompute the height of n from its children; true if it changed. */
  fix(n: Node): boolean {
    const h = 1 + Math.max(height(n.l), height(n.r));
    const changed = h !== n.h;
    n.h = h;
    return changed;
  }

  /** x (a child of its parent) takes its parent's place: a right rotation at the parent if x is a left child, else a left one. Heights are not touched. */
  rotateUp(x: Node): TreeEvent {
    const p = x.p!, g = p.p;
    if (x === p.r) {
      p.r = x.l;
      if (x.l) x.l.p = p;
      x.l = p;
    } else {
      p.l = x.r;
      if (x.r) x.r.p = p;
      x.r = p;
    }
    p.p = x;
    x.p = g;
    if (!g) this.root = x;
    else if (g.l === p) g.l = x;
    else g.r = x;
    return {t: 'shape', tree: this.shape(), how: 'rotate', at: this.id(x)};
  }
}

/** The tree in order. */
export const keysOf = (t: AN | null | undefined): number[] => (t ? [...keysOf(t.l), t.k, ...keysOf(t.r)] : []);

/** Search-tree order and the AVL condition (heights from scratch); the height of the tree, or -2 if broken. */
export function check(t: AN | null | undefined, lo = -Infinity, hi = Infinity, balanced = true): number {
  if (!t) return -1;
  if (t.k <= lo || t.k >= hi) return -2;
  const a = check(t.l, lo, t.k, balanced), b = check(t.r, t.k, hi, balanced);
  if (a === -2 || b === -2) return -2;
  if (balanced && Math.abs(b - a) > 1) return -2;
  return 1 + Math.max(a, b);
}
