// Plain TS (no rendering imports) shared by the algorithms of binary trees and search trees (scenes/fig-binary-trees-*, fig-binary-search-trees-*,
// fig-order-statistic-trees-1): a tree as nested nodes, loaded into linked nodes, its shape for the tree view, and the walks the notes use.
import type {TreeEvent, TreeShape} from '../families/tree-events.ts';

/** A binary tree as nested nodes; a missing child is left out. */
export interface BT {
  k: number;
  l?: BT;
  r?: BT;
}

export interface BN {
  id: string; // stays with the node when keys are swapped
  k: number;
  p: BN | null;
  l: BN | null;
  r: BN | null;
}

export const nid = (k: number) => `n${k}`;

export function load(t: BT | undefined | null, p: BN | null = null): BN | null {
  if (!t) return null;
  const n: BN = {id: nid(t.k), k: t.k, p, l: null, r: null};
  n.l = load(t.l, n);
  n.r = load(t.r, n);
  return n;
}

export function shapeOf(root: BN | null): TreeShape {
  const nodes: TreeShape['nodes'] = {};
  const walk = (n: BN | null) => {
    if (!n) return;
    nodes[n.id] = {keys: [n.k], children: [n.l ? n.l.id : null, n.r ? n.r.id : null]};
    walk(n.l);
    walk(n.r);
  };
  walk(root);
  return {root: root ? root.id : null, nodes};
}

/** The keys of a tree in traversal order (an explicit stack, as a reference for the recursive walks). */
export function keysOf(t: BT | undefined | null): number[] {
  const out: number[] = [];
  const stack: BT[] = [];
  let c = t ?? undefined;
  while (c || stack.length) {
    while (c) {
      stack.push(c);
      c = c.l;
    }
    const n = stack.pop()!;
    out.push(n.k);
    c = n.r;
  }
  return out;
}

export function nodes(root: BN | null): BN[] {
  const out: BN[] = [];
  const walk = (n: BN | null) => {
    if (!n) return;
    out.push(n);
    walk(n.l);
    walk(n.r);
  };
  walk(root);
  return out;
}

export const sizeOf = (n: BN | null): number => (n ? 1 + sizeOf(n.l) + sizeOf(n.r) : 0);

/** A random search tree on distinct keys 4, 8, 12, ... (so a key between two neighbours always exists), n nodes. */
export function randomTree(rand: () => number, n: number): BT | null {
  let root: BT | null = null;
  const used = new Set<number>();
  while (used.size < n) {
    const k = 4 * (1 + Math.floor(rand() * 40));
    if (used.has(k)) continue;
    used.add(k);
    if (!root) {
      root = {k};
      continue;
    }
    let c = root;
    for (;;) {
      const side = k < c.k ? 'l' : 'r';
      if (c[side]) c = c[side]!;
      else {
        c[side] = {k};
        break;
      }
    }
  }
  return root;
}

/** Walk left as far as possible from x, yielding a visit for every step; returns the node reached. */
export function* down(x: BN): Generator<TreeEvent, BN, void> {
  while (x.l) {
    x = x.l;
    yield {t: 'visit', id: x.id};
  }
  return x;
}

/** Walk right as far as possible from x. */
export function* downRight(x: BN): Generator<TreeEvent, BN, void> {
  while (x.r) {
    x = x.r;
    yield {t: 'visit', id: x.id};
  }
  return x;
}

/**
 * Select (the i-th node, counting from 0, in traversal order of a tree with subtree sizes): a visit, the comparison of i with the size of the
 * left subtree, then a step down; `reveal` shows the size of the left child (a field) when it is read. Returns the node.
 */
export function* select(root: BN, i: number, reveal: boolean): Generator<TreeEvent, BN, void> {
  let x = root;
  const shown = new Set<string>();
  yield {t: 'field', id: x.id, name: 'i', value: i};
  for (;;) {
    yield {t: 'visit', id: x.id};
    const nL = sizeOf(x.l);
    if (reveal && x.l && !shown.has(x.l.id)) {
      shown.add(x.l.id);
      yield {t: 'field', id: x.l.id, name: 'size', value: nL};
    }
    yield {t: 'compare', id: x.id, key: i, with: nL, result: i < nL ? '<' : i === nL ? '=' : '>'};
    if (i === nL) {
      yield {t: 'found', id: x.id};
      return x;
    }
    if (i < nL) x = x.l!;
    else {
      i = i - nL - 1;
      yield {t: 'field', id: x.id, name: 'i', value: i};
      x = x.r!;
    }
  }
}
