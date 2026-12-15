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
  edge?: string; // a letter on the link from its parent (a trie)
  end?: boolean; // a word ends here (a trie): drawn final
  box?: boolean; // drawn as a box even with one key (a 2-3 tree's nodes), laid out as a multiway tree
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
  | {t: 'gather'; tree: TreeShape} // layout C: the linked array's cells fly up and become this tree (a heap read as a tree)
  | {t: 'retire'; id: string; tree: TreeShape} // layout C: a node leaves the tree and its key flies to its linked array slot, which stays as a sorted item (heap sort's extracted maximum)
  | {t: 'scatter'} // and back: the tree's keys fly down into their slots
  | {t: 'name'; names: Record<string, string | null>} // the names the algorithm gives nodes (z, p, g, u): a tag on each node; null takes it away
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
 * so a rotation moves nodes only up and down; otherwise (or with `binary:
 * false`: a forest, a trie, where children have no left or right) leaves sit side by
 * side, as wide as their keys, and a parent is centred over its children.
 */
export function tidy(s: TreeShape, o: {binary?: boolean} = {}): Record<string, [number, number]> {
  const out: Record<string, [number, number]> = {};
  if (!s.root) return out;
  const d = depths(s);
  const binary = o.binary ?? Object.values(s.nodes).every(n => n.children.length <= 2 && n.keys.length === 1);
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

/**
 * A trie of words: one node per prefix (ids are the prefixes, the root is
 * '^'), the letter on the link from the parent, a node where a word ends
 * marked `end`. Children in alphabetical order.
 */
export function trieShape(words: string[]): TreeShape {
  const nodes: Record<string, TreeNode> = {'^': {keys: [''], children: []}};
  for (const w of words)
    for (let i = 1; i <= w.length; i++) {
      const id = w.slice(0, i), up = i > 1 ? w.slice(0, i - 1) : '^';
      if (!nodes[id]) {
        nodes[id] = {keys: [''], children: [], edge: w[i - 1]};
        nodes[up].children.push(id);
        nodes[up].children.sort();
      }
      if (i === w.length) nodes[id].end = true;
    }
  return {root: '^', nodes};
}

/**
 * The events of a script (`insert w`, `find w`) on the trie of `words`: the
 * walk visits a node per letter; an insertion adds the missing nodes at once
 * (one shape) and marks the word's end. Returns the words at the end.
 */
export function* trieScript(words: string[], script: Op[]): Generator<TreeEvent, string[], void> {
  const W = [...words];
  yield {t: 'build', tree: trieShape(W)};
  for (const op of script) {
    const w = String(op.args[0]);
    yield {t: 'op', op};
    const have = trieShape(W).nodes;
    yield {t: 'visit', id: '^'};
    let i = 1;
    for (; i <= w.length && have[w.slice(0, i)]; i++) yield {t: 'visit', id: w.slice(0, i)};
    const ends = !!have[w]?.end;
    if (op.op === 'find') yield {t: 'found', id: ends ? w : null};
    else if (op.op === 'insert') {
      if (!ends) {
        W.push(w);
        yield {t: 'shape', tree: trieShape(W), how: 'insert', at: w};
      }
      yield {t: 'found', id: w};
    } else throw new Error(`trie: unknown operation ${op.op}`);
  }
  yield {t: 'done'};
  return W;
}
