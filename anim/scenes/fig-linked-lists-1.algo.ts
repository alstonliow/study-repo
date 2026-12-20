// note-source: 4d83d339
// Linked list insert_first and delete_first (notes/cs/data-structures/linked-lists): the list 9 4 7, insert_first(2), delete_first.
// The new node N is made above the row, linked to the old head, the head swings to it, then it slides into the row.
import {defineAlgorithm} from '../src/lib/algo.ts';
import {listShape, type Key, type PointerEvent, type PtrShape} from '../src/lib/families/pointer-events.ts';

export const example = {items: [9, 4, 7], x: 2};
const ABOVE: [number, number] = [1.4, -1.3];

const row = (items: Key[], lead?: [string, Key]): PtrShape =>
  listShape([...(lead ? [lead] : []), ...items.map((k, i): [string, Key] => [`n${i}`, k])]);

export default defineAlgorithm<typeof example, PointerEvent, {items: Key[]; x: Key}>({
  example,
  *run({items, x}) {
    const L0 = row(items);
    const first = items.length ? 'n0' : null;
    yield {t: 'build', shape: L0};
    // insert_first(x)
    yield {t: 'op', op: {op: 'insert_first', args: [x]}};
    const L1: PtrShape = {nodes: {...L0.nodes, N: {keys: [x], at: ABOVE, shape: 'box'}}, links: L0.links};
    yield {t: 'shape', shape: L1, how: 'make', at: 'N'};
    const L2: PtrShape = {nodes: L1.nodes, links: first ? [...L1.links, {from: 'N', to: first}] : L1.links};
    if (first) yield {t: 'shape', shape: L2, how: 'link', at: 'N'};
    const L3: PtrShape = {nodes: L2.nodes, links: [{from: 'head', to: 'N'}, ...L2.links.filter(l => !(l.from === 'head'))]};
    yield {t: 'shape', shape: L3, how: 'swing', at: 'head'};
    const full = listShape([['N', x], ...items.map((k, i): [string, Key] => [`n${i}`, k])]);
    yield {t: 'shape', shape: full, how: 'move', at: 'N'};
    // delete_first()
    yield {t: 'op', op: {op: 'delete_first', args: []}};
    yield {t: 'visit', id: 'N'};
    yield {t: 'var', name: 'x', value: x};
    const D1: PtrShape = {nodes: {...full.nodes, N: {...full.nodes.N, at: ABOVE, state: 'dim'}},
      links: [...(first ? [{from: 'head', to: first}] : []), ...full.links.filter(l => l.from !== 'head')]};
    yield {t: 'shape', shape: D1, how: 'swing', at: 'head'};
    const D2: PtrShape = {nodes: {...L0.nodes, N: {...full.nodes.N, at: ABOVE, state: 'dim'}}, links: [...L0.links, ...(first ? [{from: 'N', to: first}] : [])]};
    yield {t: 'shape', shape: D2, how: 'move', at: 'N', ring: []};
    yield {t: 'shape', shape: L0, how: 'delete'};
    yield {t: 'done'};
    return {items, x};
  },
  reference: ({items, x}) => ({items, x}),
  agree: (got, want) => JSON.stringify(got) === JSON.stringify(want),
  random: rand => ({items: Array.from({length: 1 + Math.floor(rand() * 4)}, () => 1 + Math.floor(rand() * 9)), x: 1 + Math.floor(rand() * 9)}),
});
