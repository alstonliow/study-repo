// The 2-3 tree model shared by the 2-3 tree scenes' algorithms (plain TS, no rendering imports): nodes with one to three keys
// (three only for a moment, during an insertion), the shape for the tree view, the split, and the checks the tests use.
import type {TreeShape} from '../families/tree-events.ts';

/** A 2-3 tree as nested nodes: its keys, and its children (none in a leaf). */
export interface TT {
  keys: number[];
  kids?: TT[];
}

export interface TNode {
  id: string;
  keys: number[];
  kids: TNode[];
  p: TNode | null;
}

export class TwoThree {
  root: TNode;
  private count = 0;
  constructor(t: TT) {
    this.root = this.load(t, null);
  }
  private load(t: TT, p: TNode | null): TNode {
    const n: TNode = {id: `n${++this.count}`, keys: [...t.keys], kids: [], p};
    n.kids = (t.kids ?? []).map(k => this.load(k, n));
    return n;
  }

  shape(): TreeShape {
    const nodes: TreeShape['nodes'] = {};
    const walk = (n: TNode) => {
      nodes[n.id] = {keys: [...n.keys], children: n.kids.map(k => k.id), box: true};
      n.kids.forEach(walk);
    };
    walk(this.root);
    return {root: this.root.id, nodes};
  }

  dump(n: TNode = this.root): TT {
    return n.kids.length ? {keys: [...n.keys], kids: n.kids.map(k => this.dump(k))} : {keys: [...n.keys]};
  }

  /** Which child of n a key belongs to: the number of keys smaller than it. */
  slot(n: TNode, k: number) {
    return n.keys.filter(x => x < k).length;
  }

  /** The leaf a search for k ends at. */
  leafFor(k: number): TNode {
    let n = this.root;
    while (n.kids.length) n = n.kids[this.slot(n, k)];
    return n;
  }

  /**
   * Split a node of three keys a < b < c: it keeps a (and its first two children), a new node takes c (and the last two), and b goes
   * up into the parent, between them, or into a new root. Returns the node that received b.
   */
  split(x: TNode): TNode {
    const [a, b, c] = x.keys;
    const y: TNode = {id: `n${++this.count}`, keys: [c], kids: x.kids.slice(2), p: x.p};
    x.keys = [a];
    x.kids = x.kids.slice(0, 2);
    y.kids.forEach(k => (k.p = y));
    if (!x.p) {
      const r: TNode = {id: `n${++this.count}`, keys: [b], kids: [x, y], p: null};
      x.p = y.p = r;
      this.root = r;
      return r;
    }
    const p = x.p, i = p.kids.indexOf(x);
    p.keys.splice(i, 0, b);
    p.kids.splice(i + 1, 0, y);
    return p;
  }
}

/** Add k to a tree, plain (no events). */
export function insertPlain(T: TwoThree, k: number) {
  let x = T.leafFor(k);
  x.keys.push(k);
  x.keys.sort((a, b) => a - b);
  while (x.keys.length === 3) x = T.split(x);
}

export const keysOf = (t: TT): number[] => (t.kids?.length ? t.kids.flatMap((k, i) => [...keysOf(k), ...(i < t.keys.length ? [t.keys[i]] : [])]) : [...t.keys]);

/** The rules: one or two keys a node, keys in order, a node has one more child than keys (or none), all leaves at one depth. Its depth, or -1. */
export function depth(t: TT, lo = -Infinity, hi = Infinity): number {
  if (t.keys.length < 1 || t.keys.length > 2) return -1;
  if (t.keys.some((k, i) => k <= lo || k >= hi || (i > 0 && k <= t.keys[i - 1]))) return -1;
  if (!t.kids?.length) return 0;
  if (t.kids.length !== t.keys.length + 1) return -1;
  const ds = t.kids.map((c, i) => depth(c, i ? t.keys[i - 1] : lo, i < t.keys.length ? t.keys[i] : hi));
  return ds.some(d => d < 0 || d !== ds[0]) ? -1 : ds[0] + 1;
}
