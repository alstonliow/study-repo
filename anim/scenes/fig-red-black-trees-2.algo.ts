// note-source: 04d83304
// Red-black insert (notes/cs/data-structures/red-black-trees): the tree of the note's worked example (exm-red-black-insert-three-cases)
// and the key 4, whose insertion uses all three cases: one recolouring, a left rotation, a right rotation.
import {defineAlgorithm} from '../src/lib/algo.ts';
import type {TreeEvent, TreeShape} from '../src/lib/families/tree-events.ts';

/** A red-black tree as nested nodes; a missing child is a black nil leaf, which is not drawn. */
export interface RB {
  k: number;
  c: 'R' | 'B';
  l?: RB;
  r?: RB;
}
export interface Input {
  tree: RB | null;
  key: number;
}
export interface Result {
  tree: RB;
  keys: number[];
  valid: boolean;
}

export const example: Input = {
  tree: {k: 11, c: 'B',
    l: {k: 2, c: 'R', l: {k: 1, c: 'B'}, r: {k: 7, c: 'B', l: {k: 5, c: 'R'}, r: {k: 8, c: 'R'}}},
    r: {k: 14, c: 'B', r: {k: 15, c: 'R'}}},
  key: 4,
};

interface N {
  k: number;
  red: boolean;
  p: N | null;
  l: N | null;
  r: N | null;
}
const id = (n: N) => `n${n.k}`;

function load(t: RB | undefined | null, p: N | null): N | null {
  if (!t) return null;
  const n: N = {k: t.k, red: t.c === 'R', p, l: null, r: null};
  n.l = load(t.l, n);
  n.r = load(t.r, n);
  return n;
}
function dump(n: N | null): RB | undefined {
  return n ? {k: n.k, c: n.red ? 'R' : 'B', l: dump(n.l), r: dump(n.r)} : undefined;
}

/** The three rules of the definition, plus the search-tree order; the black-height if all hold. */
export function check(root: RB | null | undefined): boolean {
  if (!root) return true;
  if (root.c !== 'B') return false;
  const go = (n: RB | undefined, lo: number, hi: number): number => {
    if (!n) return 1;
    if (n.k <= lo || n.k >= hi) return -1;
    if (n.c === 'R' && (n.l?.c === 'R' || n.r?.c === 'R')) return -1;
    const a = go(n.l, lo, n.k), b = go(n.r, n.k, hi);
    return a < 0 || b < 0 || a !== b ? -1 : a + (n.c === 'B' ? 1 : 0);
  };
  return go(root, -Infinity, Infinity) > 0;
}
const keysOf = (t: RB | undefined): number[] => (t ? [...keysOf(t.l), t.k, ...keysOf(t.r)] : []);

export default defineAlgorithm<Input, TreeEvent, Result>({
  example,
  *run({tree, key}) {
    let root = load(tree, null);
    const nodes = (): TreeShape => {
      const out: TreeShape['nodes'] = {};
      const walk = (n: N | null) => {
        if (!n) return;
        out[id(n)] = {keys: [n.k], children: [n.l ? id(n.l) : null, n.r ? id(n.r) : null], color: n.red ? 'red' : 'black'};
        walk(n.l);
        walk(n.r);
      };
      walk(root);
      return {root: root ? id(root) : null, nodes: out};
    };
    // a rotation: x (a child of its parent) takes its parent's place; the shape follows
    const rotateUp = (x: N): TreeEvent => {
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
      if (!g) root = x;
      else if (g.l === p) g.l = x;
      else g.r = x;
      return {t: 'shape', tree: nodes(), how: 'rotate', at: id(x)};
    };

    yield {t: 'build', tree: nodes()};
    yield {t: 'op', op: {op: 'insert', args: [key]}};
    // the walk down, as in any binary search tree
    let par: N | null = null, cur = root;
    while (cur) {
      yield {t: 'visit', id: id(cur)};
      const left = key < cur.k;
      yield {t: 'compare', id: id(cur), key, with: cur.k, result: left ? '<' : '>'};
      par = cur;
      cur = left ? cur.l : cur.r;
    }
    let z: N = {k: key, red: true, p: par, l: null, r: null};
    if (!par) root = z;
    else if (key < par.k) par.l = z;
    else par.r = z;
    yield {t: 'shape', tree: nodes(), how: 'insert', at: id(z)};
    yield {t: 'name', names: {z: id(z)}};
    while (z.p && z.p.red) {
      const p: N = z.p, g: N = p.p!, u = g.l === p ? g.r : g.l;
      yield {t: 'name', names: {z: id(z), p: id(p), g: id(g), u: u ? id(u) : null}};
      if (u && u.red) {
        p.red = false;
        yield {t: 'recolor', id: id(p), color: 'black'};
        u.red = false;
        yield {t: 'recolor', id: id(u), color: 'black'};
        g.red = true;
        yield {t: 'recolor', id: id(g), color: 'red'};
        z = g;
        yield {t: 'name', names: {z: id(z), p: null, g: null, u: null}};
      } else {
        if ((z === p.r) !== (p === g.r)) {
          const old = p;
          yield rotateUp(z);
          z = old;
          yield {t: 'name', names: {z: id(z), p: id(z.p!)}};
        }
        const q = z.p!, gg = q.p!;
        q.red = false;
        yield {t: 'recolor', id: id(q), color: 'black'};
        gg.red = true;
        yield {t: 'recolor', id: id(gg), color: 'red'};
        yield rotateUp(q);
      }
    }
    if (root!.red) {
      root!.red = false;
      yield {t: 'recolor', id: id(root!), color: 'black'};
    }
    yield {t: 'done'};
    const t = dump(root)!;
    return {tree: t, keys: keysOf(t), valid: check(t)};
  },
  reference({tree, key}) {
    // the keys are the old keys and the new one, and the result must satisfy the rules (checked by the same predicate on the run's tree)
    const keys = [...keysOf(tree as RB | undefined), key].sort((a, b) => a - b);
    return {tree: tree as RB, keys, valid: true};
  },
  random(rand) {
    // a tree grown by earlier insertions, and a new key
    let t: RB | null = null;
    const used = new Set<number>();
    const fresh = () => {
      let k: number;
      do k = 1 + Math.floor(rand() * 40);
      while (used.has(k));
      used.add(k);
      return k;
    };
    const n = Math.floor(rand() * 12);
    for (let i = 0; i < n; i++) {
      const g = this.run({tree: t, key: fresh()});
      let s = g.next();
      while (!s.done) s = g.next();
      t = s.value.tree;
    }
    return {tree: t, key: fresh()};
  },
  agree: (got, want) => got.valid === want.valid && JSON.stringify(got.keys) === JSON.stringify(want.keys),
});
