/**
 * Events and shapes of the pointer family (meta/SPEC.md §18.4 item 5): linked
 * lists, hash tables with chaining, skip lists, union–find forests. A shape
 * is nodes on a grid (column, row) and the links between them; builders make
 * the shape of each structure. Plain TS (no rendering imports).
 */
import type {Op} from '../ops.ts';
import {tidy} from './tree-events.ts';

export type Key = number | string;

export interface PtrNode {
  keys: Key[];
  at: [number, number]; // grid units: column, row
  shape?: 'circle' | 'box' | 'slot';
  label?: string; // a slot's index
  state?: 'dim' | 'final' | 'current' | 'frontier' | 'update' | 'idle'; // a sentinel is dim: it holds no key; 'idle' puts a node back
  dot?: boolean; // a Fibonacci heap's marked node
  tag?: string; // a small text under the node (a union-find list element's head)
  tagUp?: string; // a small text over the node (a set's size, a root's rank, a skip list's p_i)
}
export interface PtrLink {
  from: string;
  to: string;
  arrow?: boolean;
  dashed?: boolean;
  offset?: number; // see DLink (diagram.tsx): next and prev side by side
  bend?: number; // a way round: a circular list's link back
  label?: string;
}
export interface PtrShape {
  nodes: Record<string, PtrNode>;
  links: PtrLink[];
}

export type PointerEvent =
  | {t: 'op'; op: Op}
  | {t: 'build'; shape: PtrShape}
  | {t: 'visit'; id: string} // the walk stands at id
  | {t: 'follow'; from: string; to: string} // along a link
  | {t: 'compare'; id: string; key: Key; with: Key; result: '<' | '=' | '>'}
  | {t: 'shape'; shape: PtrShape; how: 'insert' | 'delete' | 'link' | 'union' | 'compress' | 'make' | 'swing' | 'tag' | 'move'; at?: string; ring?: string[]; fly?: Key}
  | {t: 'found'; id: string | null}
  | {t: 'var'; name: string; value: Key} // the variables dock
  | {t: 'coin'; heads: boolean} // a coin flip (skip list insertion)
  | {t: 'test'; id: string; yes: boolean; text: string} // a test at a node: ring and narration, no motion of the structure
  | {t: 'done'};

/** The shape `next` with every node it shares with `prev` where it was: links and tags change, nothing moves. */
export function stay(next: PtrShape, prev: PtrShape): PtrShape {
  const nodes: Record<string, PtrNode> = {};
  for (const [id, n] of Object.entries(next.nodes)) nodes[id] = prev.nodes[id] ? {...n, at: prev.nodes[id].at} : n;
  return {nodes, links: next.links};
}

/** The shape with one node's fields changed. */
export function withNode(s: PtrShape, id: string, patch: Partial<PtrNode>): PtrShape {
  return {nodes: {...s.nodes, [id]: {...s.nodes[id], ...patch}}, links: s.links};
}

/**
 * Sets as linked lists (union by size): each set a row of boxes joined by next links, sets packed into rows
 * left to right, `gap` cells apart, at most `cap` cells to a row. Under each box its head, over a head its size.
 */
export function setsShape(sets: string[][], o: {cap?: number; gap?: number} = {}): PtrShape {
  const cap = o.cap ?? 6.4, gap = o.gap ?? 0.7;
  const nodes: Record<string, PtrNode> = {}, links: PtrLink[] = [];
  let x = 0, row = 0;
  for (const set of sets) {
    if (x > 0 && x + gap + set.length - 1 > cap - 1) (x = 0), row++;
    else if (x > 0) x += gap;
    set.forEach((e, i) => {
      nodes[e] = {keys: [e], at: [x + i, row], shape: 'box', tag: `head ${set[0]}`, ...(i === 0 ? {tagUp: `size ${set.length}`} : {})};
      if (i) links.push({from: set[i - 1], to: e});
    });
    x += set.length;
  }
  return {nodes, links};
}

/** A union–find forest with a rank over each root that has one (rank 0 shows nothing). */
export function rankedForest(parent: Record<string, string>, rank: Record<string, number>): PtrShape {
  const s = forestShape(parent);
  for (const v of Object.keys(parent)) if (parent[v] === v && rank[v] > 0) s.nodes[v] = {...s.nodes[v], tagUp: `rank ${rank[v]}`};
  return s;
}

/**
 * A linked list: ids in order. Variants (meta/SPEC.md §18.4 item 6):
 * - singly (default): a `head` box first, links to the right;
 * - `doubly`: a prev link under every next link, and a `tail` box last;
 * - `circular`: the last node links back to the first, round under the row
 *   (doubly: the first's prev goes round over it);
 * - `sentinel`: a dummy node `nil` (no key, dim) stands first instead of the
 *   head box; with `doubly` and `circular` it is CLRS's list with a sentinel.
 */
export function listShape(items: [string, Key][], o: {head?: string; doubly?: boolean; circular?: boolean; sentinel?: boolean} | string = {}): PtrShape {
  const opt = typeof o === 'string' ? {head: o} : o;
  const nodes: Record<string, PtrNode> = {}, links: PtrLink[] = [];
  const first = opt.sentinel ? 'nil' : opt.circular ? null : (opt.head ?? 'head');
  if (first) nodes[first] = opt.sentinel ? {keys: ['nil'], at: [0, 0], shape: 'box', state: 'dim'} : {keys: [first], at: [0, 0], shape: 'box'};
  const x0 = first ? 1.4 : 0;
  items.forEach(([id, k], i) => (nodes[id] = {keys: [k], at: [x0 + i * (opt.doubly ? 1.4 : 1.25), 0], shape: 'box'}));
  const ring = [...(opt.sentinel ? ['nil'] : []), ...items.map(x => x[0])]; // the nodes of a circle
  const ids = [...(first ? [first] : []), ...items.map(x => x[0])];
  const off = opt.doubly ? 10 : 0;
  ids.slice(1).forEach((id, i) => {
    links.push(off ? {from: ids[i], to: id, offset: off} : {from: ids[i], to: id});
    // a head box is a pointer, not a node: nothing points back at it
    if (opt.doubly && (i > 0 || opt.sentinel)) links.push({from: id, to: ids[i], offset: off});
  });
  if (opt.circular && ring.length > 1) {
    const [a, z] = [ring[0], ring[ring.length - 1]];
    links.push({from: z, to: a, bend: 64}); // next of the last: round under the row
    if (opt.doubly) links.push({from: a, to: z, bend: 64}); // prev of the first: round over it
  } else if (opt.doubly && items.length) {
    nodes.tail = {keys: ['tail'], at: [x0 + items.length * 1.4, 0], shape: 'box'};
    links.push({from: 'tail', to: items[items.length - 1][0]});
  }
  return {nodes, links};
}

/** A tree of a Fibonacci heap: a key, whether it is marked, its children. */
export interface FibTree {
  id: string;
  key: Key;
  marked?: boolean;
  kids?: FibTree[];
}

/**
 * A Fibonacci heap: the root list as a circular doubly linked list on top
 * (next over prev; both ways back round over the row), each root's children
 * below it, laid out tidily; marked nodes carry a dot. A `min` box on the
 * left points at the minimum root. The list is a circle with no first node,
 * so it is drawn from the minimum: when the minimum changes, the roots glide
 * round.
 */
export function fibShape(roots0: FibTree[], min?: string): PtrShape {
  const k = Math.max(0, roots0.findIndex(r => r.id === min));
  const roots = [...roots0.slice(k), ...roots0.slice(0, k)];
  const tree = {root: '·', nodes: {'·': {keys: ['·'], children: roots.map(r => r.id)}} as Record<string, {keys: Key[]; children: (string | null)[]}>};
  const all: FibTree[] = [];
  const walk = (t: FibTree) => {
    all.push(t);
    tree.nodes[t.id] = {keys: [t.key], children: (t.kids ?? []).map(k => k.id)};
    (t.kids ?? []).forEach(walk);
  };
  roots.forEach(walk);
  const at = tidy(tree, {binary: false});
  const nodes: Record<string, PtrNode> = {}, links: PtrLink[] = [];
  for (const t of all) nodes[t.id] = {keys: [t.key], at: [at[t.id][0] * 1.1 + 1.3, at[t.id][1] - 1], shape: 'circle', dot: !!t.marked};
  const ids = roots.map(r => r.id);
  if (ids.length) {
    nodes.min = {keys: ['min'], at: [0, 0], shape: 'box'};
    links.push({from: 'min', to: ids[0]});
  }
  ids.slice(1).forEach((id, i) => links.push({from: ids[i], to: id, offset: 10}, {from: id, to: ids[i], offset: 10}));
  // the ways back round, over the row: next of the last (inner), prev of the first (outer)
  if (ids.length > 1) links.push({from: ids[ids.length - 1], to: ids[0], bend: -84}, {from: ids[0], to: ids[ids.length - 1], bend: 128});
  for (const t of all) for (const k of t.kids ?? []) links.push({from: t.id, to: k.id, arrow: false});
  return {nodes, links};
}

/** A hash table with chaining: the bucket array as one contiguous column of slots (∅ when empty), each chain to its right. */
export function chainShape(slots: [string, Key][][]): PtrShape {
  const nodes: Record<string, PtrNode> = {}, links: PtrLink[] = [];
  slots.forEach((chain, b) => {
    const s = `slot${b}`;
    nodes[s] = {keys: chain.length ? [b] : ['∅'], at: [0, b], shape: 'slot', label: String(b)};
    chain.forEach(([id, k], i) => {
      nodes[id] = {keys: [k], at: [i + 1.5, b], shape: 'box'};
      links.push({from: i ? chain[i - 1][0] : s, to: id});
    });
  });
  return {nodes, links};
}

/**
 * A skip list: keys in order with their tower heights (≥ 1); a −∞ head tower
 * as tall as the tallest. Node ids are `<key>@<level>`, levels from 0.
 */
export function skipShape(towers: [Key, number][], head: Key = '−∞'): PtrShape {
  const top = Math.max(1, ...towers.map(t => t[1]));
  const all: [Key, number][] = [[head, top], ...towers];
  const nodes: Record<string, PtrNode> = {}, links: PtrLink[] = [];
  all.forEach(([k, h], col) => {
    for (let lv = 0; lv < h; lv++) {
      nodes[`${k}@${lv}`] = {keys: [k], at: [col * 1.25, top - 1 - lv], shape: 'box'};
      if (lv) links.push({from: `${k}@${lv}`, to: `${k}@${lv - 1}`, arrow: false});
    }
  });
  for (let lv = 0; lv < top; lv++) {
    const row = all.filter(t => t[1] > lv).map(t => `${t[0]}@${lv}`);
    row.slice(1).forEach((id, i) => links.push({from: row[i], to: id}));
  }
  return {nodes, links};
}

/** A union–find forest: each element points to its parent; roots on top. */
export function forestShape(parent: Record<string, string>): PtrShape {
  const ids = Object.keys(parent);
  const kids: Record<string, string[]> = {};
  for (const v of ids) if (parent[v] !== v) (kids[parent[v]] ??= []).push(v);
  const roots = ids.filter(v => parent[v] === v);
  // one tree over a virtual root, laid out tidily, then the virtual root dropped
  const tree = {root: '·', nodes: {'·': {keys: ['·'], children: roots}} as Record<string, {keys: Key[]; children: (string | null)[]}>};
  for (const v of ids) tree.nodes[v] = {keys: [v], children: kids[v] ?? []};
  const at = tidy(tree, {binary: false}); // parents over their children, never by in-order rank
  const nodes: Record<string, PtrNode> = {};
  for (const v of ids) nodes[v] = {keys: [v], at: [at[v][0], at[v][1] - 1], shape: 'circle'};
  return {nodes, links: ids.filter(v => parent[v] !== v).map(v => ({from: v, to: parent[v]}))};
}

/**
 * The walk of a skip list search for x (towers: key and height, keys ascending), as events: start at the top
 * sentinel; while the next key is at most x move right, else down. `leave` may add an event just before the walk
 * goes down from (or ends at) a node. Returns the id of the node of L_0 where it stops.
 */
export function* skipWalk(towers: [Key, number][], x: number, leave?: (id: string, level: number) => PointerEvent | undefined): Generator<PointerEvent, string, void> {
  const head: Key = '−∞';
  const order: [Key, number][] = [[head, Math.max(1, ...towers.map(t => t[1]))], ...towers];
  let cur = 0, lv = order[0][1] - 1;
  const id = (i: number, l: number) => `${order[i][0]}@${l}`;
  yield {t: 'visit', id: id(0, lv)};
  for (;;) {
    for (;;) {
      const j = order.findIndex((t, i) => i > cur && t[1] > lv);
      if (j < 0) {
        yield {t: 'test', id: id(cur, lv), yes: false, text: `Nothing follows in this list.`};
        break;
      }
      const yes = (order[j][0] as number) <= x;
      yield {t: 'test', id: id(j, lv), yes, text: `${order[j][0]} ${yes ? '≤' : '>'} ${x}: ${yes ? 'move right.' : 'too large.'}`};
      if (!yes) break;
      yield {t: 'follow', from: id(cur, lv), to: id(j, lv)};
      cur = j;
    }
    const here = id(cur, lv);
    const ev = leave?.(here, lv);
    if (ev) yield ev;
    if (lv === 0) return here;
    yield {t: 'follow', from: here, to: id(cur, lv - 1)};
    lv--;
  }
}
