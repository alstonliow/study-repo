// note-source: a9648d7b
// Doubly linked list with a sentinel (notes/cs/data-structures/linked-lists, example exm-doubly-linked-list-arrays):
// the list 9 16 4 1, search 16, insert 25 at the front, delete the node 4.
// The new node is made above the row, its two links drawn, nil.next.prev and nil.next swing to it, it slides in.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {listShape, type Key, type PointerEvent, type PtrLink, type PtrShape} from '../src/lib/families/pointer-events.ts';

export const example = {items: [9, 16, 4, 1], search: 16, insert: 25, del: 4};
const OPT = {doubly: true, circular: true, sentinel: true};
const id = (k: Key) => `k${k}`;
const ring = (keys: Key[]) => listShape(keys.map((k): [string, Key] => [id(k), k]), OPT);
const sw = (links: PtrLink[], from: string, to: string, now: string): PtrLink[] =>
  links.map(l => (l.from === from && l.to === to ? {...l, to: now} : l));

export default defineAlgorithm<typeof example, PointerEvent, Key[]>({
  example,
  *run({items, search, insert, del}) {
    const S0 = ring(items);
    yield {t: 'build', shape: S0};
    // search(k): p ← nil.next, while p ≠ nil and p.key ≠ k: p ← p.next
    yield {t: 'op', op: {op: 'search', args: [search]}};
    yield {t: 'visit', id: 'nil'};
    let prev = 'nil';
    let found: string | null = null;
    for (const k of items) {
      yield {t: 'follow', from: prev, to: id(k)};
      prev = id(k);
      const yes = k === search;
      yield {t: 'test', id: id(k), yes, text: `${k} ${yes ? '=' : '≠'} ${search}${yes ? ': found.' : ': keep walking.'}`};
      if (yes) {
        found = id(k);
        break;
      }
    }
    yield {t: 'found', id: found};
    // insert(p) at the front
    yield {t: 'op', op: {op: 'insert', args: [insert]}};
    const first = id(items[0]);
    const I1: PtrShape = {nodes: {...S0.nodes, [id(insert)]: {keys: [insert], at: [0.7, -1.3], shape: 'box'}}, links: S0.links};
    yield {t: 'shape', shape: I1, how: 'make', at: id(insert)};
    const P = id(insert);
    const I2: PtrShape = {nodes: I1.nodes, links: [...I1.links, {from: P, to: first, offset: 10}, {from: P, to: 'nil', offset: 10}]};
    yield {t: 'shape', shape: I2, how: 'link', at: P, ring: [first, 'nil']};
    const I3: PtrShape = {nodes: I2.nodes, links: sw(I2.links, first, 'nil', P)};
    yield {t: 'shape', shape: I3, how: 'swing', at: first};
    const I4: PtrShape = {nodes: I3.nodes, links: sw(I3.links, 'nil', first, P)};
    yield {t: 'shape', shape: I4, how: 'swing', at: 'nil'};
    const after = [insert, ...items];
    const S1 = ring(after);
    yield {t: 'shape', shape: S1, how: 'move', at: P};
    // delete(p)
    yield {t: 'op', op: {op: 'delete', args: [del]}};
    const at = after.indexOf(del);
    const [a, b, c] = [id(after[at - 1] ?? 'nil'), id(del), at + 1 < after.length ? id(after[at + 1]) : 'nil'];
    const pa = at ? a : 'nil';
    yield {t: 'visit', id: b};
    const D1: PtrShape = {nodes: S1.nodes, links: sw(S1.links, pa, b, c)};
    yield {t: 'shape', shape: D1, how: 'swing', at: pa};
    const D2: PtrShape = {nodes: D1.nodes, links: sw(D1.links, c, b, pa)};
    yield {t: 'shape', shape: D2, how: 'swing', at: c};
    const keys = after.filter(k => k !== del);
    const S2 = ring(keys);
    const x = S1.nodes[b].at[0];
    const D3: PtrShape = {nodes: {...S2.nodes, [b]: {keys: [del], at: [x, -1.3], shape: 'box', state: 'dim'}}, links: [...S2.links, {from: b, to: c, offset: 10}, {from: b, to: pa, offset: 10}]};
    yield {t: 'shape', shape: D3, how: 'move', at: b, ring: []};
    yield {t: 'shape', shape: S2, how: 'delete'};
    yield {t: 'done'};
    return keys;
  },
  reference: ({items, insert, del}) => [insert, ...items].filter(k => k !== del),
  agree: (got, want) => JSON.stringify(got) === JSON.stringify(want),
  random: rand => {
    const n = 3 + Math.floor(rand() * 3);
    const items = Array.from({length: n}, (_, i) => i * 3 + 1 + Math.floor(rand() * 3));
    return {items, search: items[Math.floor(rand() * n)], insert: 50, del: items[Math.floor(rand() * n)]};
  },
});
