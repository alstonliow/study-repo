/**
 * Events and layout of the tree family (meta/SPEC.md §18.4 item 5): binary
 * search trees, heaps, balanced trees, B-trees, tries, segment trees.
 * Plain TS (no rendering imports): algorithms yield these under node, and
 * tests/families.test.ts checks the layout.
 */
import type {Op} from '../ops.ts';

export type Key = number | string;

export interface TreeNode {
  keys: Key[]; // one key, or several in a B-tree node
  children: (string | null)[]; // a binary tree keeps null for a missing left child
  color?: 'red' | 'black';
}
export interface TreeShape {
  root: string | null;
  nodes: Record<string, TreeNode>;
}

export type TreeEvent =
  | {t: 'op'; op: Op} // an operation of the script begins
  | {t: 'build'; tree: TreeShape} // the starting tree
  | {t: 'visit'; id: string} // the walk stands at id
  | {t: 'compare'; id: string; key: Key; with: Key; result: '<' | '=' | '>'} // key against the node's key `with`
  | {t: 'shape'; tree: TreeShape; how: 'insert' | 'delete' | 'rotate' | 'split' | 'merge' | 'replace'; at?: string;
     up?: {key: Key; from: string; to: string}} // the structure after a change; `up`: a key that moves to another node
  | {t: 'swap'; a: string; b: string} // two nodes' keys trade places (heap sift)
  | {t: 'recolor'; id: string; color: 'red' | 'black'}
  | {t: 'field'; id: string; name: string; value: Key} // a stored field changes (height, size, sum)
  | {t: 'found'; id: string | null}
  | {t: 'done'};

/** Depth of every node. */
export function depths(s: TreeShape): Record<string, number> {
  const d: Record<string, number> = {};
  const go = (id: string | null, k: number) => {
    if (!id) return;
    d[id] = k;
    for (const c of s.nodes[id].children) go(c, k + 1);
  };
  go(s.root, 0);
  return d;
}

/**
 * Tidy layout in units: y is the depth; x is the in-order rank for a binary
 * tree (every node has at most two children, the first being the left one),
 * so a rotation moves nodes only up and down; otherwise leaves sit side by
 * side, as wide as their keys, and a parent is centred over its children.
 */
export function tidy(s: TreeShape): Record<string, [number, number]> {
  const out: Record<string, [number, number]> = {};
  if (!s.root) return out;
  const d = depths(s);
  const binary = Object.values(s.nodes).every(n => n.children.length <= 2 && n.keys.length === 1);
  if (binary) {
    let x = 0;
    const walk = (id: string | null) => {
      if (!id) return;
      const [l, r] = s.nodes[id].children;
      walk(l ?? null);
      out[id] = [x++, d[id]];
      walk(r ?? null);
    };
    walk(s.root);
    return out;
  }
  let x = 0;
  const place = (id: string): number => {
    const kids = s.nodes[id].children.filter((c): c is string => !!c);
    const w = Math.max(1, s.nodes[id].keys.length);
    if (!kids.length) {
      const cx = x + w / 2;
      x += w + 0.5;
      out[id] = [cx, d[id]];
      return cx;
    }
    const xs = kids.map(place);
    out[id] = [(xs[0] + xs[xs.length - 1]) / 2, d[id]];
    return out[id][0];
  };
  place(s.root);
  return out;
}
