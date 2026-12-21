/**
 * Tree hashing as graph events (meta/SPEC.md §18.4 item 5): canonical ids of rooted subtrees from a dictionary of sorted child-id lists,
 * and the order-free hash H(v) = 1 + Σ f(H(c)) with f(x) = x² + r modulo a prime. Two rooted trees are processed bottom-up (children in
 * the order given), their roots compared at the end. Plain TS, run under node by the tests.
 */
import type {GraphEvent} from './graph-events.ts';

export interface RootedTree {
  root: string;
  children: Record<string, string[]>;
}
export interface HashInput {
  trees: [RootedTree, RootedTree];
  /** The modulus and the constant of f (the hash scene only). */
  p: number;
  r: number;
}
export interface HashResult {
  /** The roots' ids (ids scene) or hashes (hash scene) are equal. */
  same: boolean;
  /** Per vertex: its id, or its hash. */
  value: Record<string, number>;
}

const postorder = (t: RootedTree): string[] => [...(t.children[t.root] ?? []).flatMap(c => postorder({root: c, children: t.children})), t.root];

export function* canonRun(h: HashInput): Generator<GraphEvent, HashResult, void> {
  const dict = new Map<string, number>(), value: Record<string, number> = {};
  for (const t of h.trees)
    for (const u of postorder(t)) {
      const list = (t.children[u] ?? []).map(c => value[c]).sort((a, b) => a - b);
      const k = list.join(',');
      const fresh = !dict.has(k);
      if (fresh) dict.set(k, dict.size);
      value[u] = dict.get(k)!;
      yield {t: 'canon', u, list, id: value[u], fresh};
    }
  const [a, b] = [h.trees[0].root, h.trees[1].root];
  const same = value[a] === value[b];
  yield {t: 'equal', a, b, same, text: String(value[a]) + (same ? ' = ' : ' ≠ ') + String(value[b])};
  yield {t: 'finish', value: {}, parent: {}};
  return {same, value};
}

export function* hashRun(h: HashInput): Generator<GraphEvent, HashResult, void> {
  const P = BigInt(h.p), R = BigInt(h.r), value: Record<string, number> = {};
  const f = (x: number) => Number((BigInt(x) * BigInt(x) + R) % P);
  for (const t of h.trees)
    for (const u of postorder(t)) {
      const terms = (t.children[u] ?? []).map(c => f(value[c]));
      value[u] = Number((1n + terms.reduce((s, x) => s + BigInt(x), 0n)) % P);
      yield {t: 'hash', u, value: value[u], terms};
    }
  const [a, b] = [h.trees[0].root, h.trees[1].root];
  const same = value[a] === value[b];
  yield {t: 'equal', a, b, same, text: String(value[a]) + (same ? ' = ' : ' ≠ ') + String(value[b])};
  yield {t: 'finish', value: {}, parent: {}};
  return {same, value};
}

/** Isomorphism of rooted trees by the sorted nested-parentheses string: independent of the dictionary. */
export function isomorphic(h: HashInput): boolean {
  const form = (t: RootedTree, u: string): string => '(' + (t.children[u] ?? []).map(c => form(t, c)).sort().join('') + ')';
  return form(h.trees[0], h.trees[0].root) === form(h.trees[1], h.trees[1].root);
}

function randomTree(rand: () => number, prefix: string, n: number): RootedTree {
  const ids = Array.from({length: n}, (_, i) => prefix + i);
  const children: Record<string, string[]> = {};
  for (const id of ids) children[id] = [];
  for (let i = 1; i < n; i++) children[ids[Math.floor(rand() * i)]].push(ids[i]);
  return {root: ids[0], children};
}

/** Two random trees; half the time the second is the first with the children shuffled and renamed. */
export function randomHash(rand: () => number): HashInput {
  const n = 1 + Math.floor(rand() * 7);
  const a = randomTree(rand, 'a', n);
  let b: RootedTree;
  if (rand() < 0.5) {
    const rename = (v: string) => 'b' + v.slice(1);
    b = {root: rename(a.root), children: Object.fromEntries(Object.entries(a.children).map(([v, cs]) => [rename(v), [...cs].reverse().map(rename)]))};
  } else b = randomTree(rand, 'b', 1 + Math.floor(rand() * 7));
  return {trees: [a, b], p: 1000000007, r: 1 + Math.floor(rand() * 1000)};
}
