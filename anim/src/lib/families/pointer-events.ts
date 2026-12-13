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
  shape?: 'circle' | 'box';
}
export interface PtrLink {
  from: string;
  to: string;
  arrow?: boolean;
  dashed?: boolean;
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
  | {t: 'shape'; shape: PtrShape; how: 'insert' | 'delete' | 'link' | 'union' | 'compress'; at?: string}
  | {t: 'found'; id: string | null}
  | {t: 'done'};

/** A singly linked list: ids in order, a `head` box first. */
export function listShape(items: [string, Key][], head = 'head'): PtrShape {
  const nodes: Record<string, PtrNode> = {[head]: {keys: [head], at: [0, 0], shape: 'box'}};
  items.forEach(([id, k], i) => (nodes[id] = {keys: [k], at: [i + 1.4, 0], shape: 'box'}));
  const ids = [head, ...items.map(x => x[0])];
  return {nodes, links: ids.slice(1).map((id, i) => ({from: ids[i], to: id}))};
}

/** A hash table with chaining: slot boxes in a column, each with its chain to the right. */
export function chainShape(slots: [string, Key][][]): PtrShape {
  const nodes: Record<string, PtrNode> = {}, links: PtrLink[] = [];
  slots.forEach((chain, b) => {
    const s = `slot${b}`;
    nodes[s] = {keys: [b], at: [0, b], shape: 'box'};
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
  const at = tidy(tree);
  const nodes: Record<string, PtrNode> = {};
  for (const v of ids) nodes[v] = {keys: [v], at: [at[v][0], at[v][1] - 1], shape: 'circle'};
  return {nodes, links: ids.filter(v => parent[v] !== v).map(v => ({from: v, to: parent[v]}))};
}
