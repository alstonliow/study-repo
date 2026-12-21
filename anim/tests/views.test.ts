// The plain parts of the phase-0b views (meta/SPEC.md §18.4 item 6): heap
// scripts, sequences and circular buffers, open addressing with tombstones,
// tries, list variants, the Fibonacci root list, the call stack, memory.
// Run: npm test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {collect, rng} from '../src/lib/algo.ts';
import {parseOps} from '../src/lib/ops.ts';
import {heapScript, heapShape, isHeap} from '../src/lib/families/heap-events.ts';
import {seqScript} from '../src/lib/families/seq-events.ts';
import {TOMB, openAddressing} from '../src/lib/families/hash-events.ts';
import {trieScript, trieShape} from '../src/lib/families/tree-events.ts';
import {fibShape, listShape} from '../src/lib/families/pointer-events.ts';
import {depth, factorial} from '../src/lib/families/callstack-events.ts';
import {hexAddr, pushBack, type MemEvent} from '../src/lib/families/memory-events.ts';

test('heap: random scripts keep the heap order, extract in sorted order; swaps follow the array', () => {
  const rand = rng(7);
  for (let k = 0; k < 100; k++) {
    const ops = Array.from({length: 12}, () => (rand() < 0.6 ? `insert ${Math.floor(rand() * 50)}` : 'extract-min')).join(', ');
    const {events, result} = collect(heapScript([], ops));
    assert.ok(isHeap(result.heap));
    const model: number[] = [];
    for (const o of parseOps(ops)) {
      if (o.op === 'insert') model.push(Number(o.args[0]));
      else if (model.length) model.splice(model.indexOf(Math.min(...model)), 1);
    }
    assert.deepEqual([...result.heap].sort((a, b) => a - b), [...model].sort((a, b) => a - b));
    // every swap is between a node and its parent
    for (const e of events) if (e.t === 'swap') {
      const [a, b] = [Number(e.a.slice(1)), Number(e.b.slice(1))];
      assert.ok((a - 1) >> 1 === b || (b - 1) >> 1 === a || b === 0, `swap ${e.a} ${e.b}`);
    }
  }
  assert.deepEqual(heapShape([1, 2, 3]).nodes.n0.children, ['n1', 'n2']);
});

test('sequences: stack LIFO, queue FIFO, deque both ends; a circular buffer wraps', () => {
  assert.deepEqual(collect(seqScript('stack', 'push 1, push 2, pop, push 3')).result, [1, 3]);
  assert.deepEqual(collect(seqScript('queue', 'enqueue 1, enqueue 2, dequeue, enqueue 3')).result, [2, 3]);
  assert.deepEqual(collect(seqScript('deque', 'push_front 1, push_back 2, push_front 0, pop_back')).result, [0, 1]);
  const pops = collect(seqScript('stack', 'pop')).events.filter(e => e.t === 'pop');
  assert.deepEqual(pops, [{t: 'pop', end: 'back', value: null}]);
  const ev = collect(seqScript('queue', 'enqueue 7, dequeue, enqueue 8', {cap: 4, start: [5, 6], head: 2})).events;
  const slots = ev.flatMap(e => (e.t === 'push' || e.t === 'pop' ? [[e.t, e.slot, e.head, e.tail]] : []));
  assert.deepEqual(slots, [['push', 0, 2, 1], ['pop', 2, 3, 1], ['push', 1, 3, 2]]);
  assert.throws(() => collect(seqScript('queue', 'enqueue 1, enqueue 2', {cap: 1})), /full/);
});

test('a deque on a circular buffer: head moves back on push_front, pop_back leaves it', () => {
  const ev = collect(seqScript('deque', 'push_back 5, push_back 8, push_front 3, pop_back, pop_front', {cap: 6, tests: true})).events;
  const moves = ev.flatMap(e => (e.t === 'push' || e.t === 'pop' ? [[e.t, e.end, e.slot, e.head, e.tail, e.n]] : []));
  assert.deepEqual(moves, [['push', 'back', 0, 0, 1, 1], ['push', 'back', 1, 0, 2, 2], ['push', 'front', 5, 5, 2, 3],
                           ['pop', 'back', 1, 5, 1, 2], ['pop', 'front', 5, 0, 1, 1]]);
  assert.equal(ev.filter(e => e.t === 'test').length, 5);
  assert.throws(() => collect(seqScript('deque', 'push_front 1, push_front 2', {cap: 1})), /full/);
  const st = collect(seqScript('stack', 'push 17, push 3, pop', {cap: 8, start: [15, 6, 2, 9]})).events;
  assert.deepEqual(st.flatMap(e => (e.t === 'push' || e.t === 'pop' ? [[e.slot, e.n]] : [])), [[4, 5], [5, 6], [5, 5]]);
});

test('open addressing: linear probing, tombstones walked past and reused', () => {
  const {events, result} = collect(openAddressing(7, 'insert 10, insert 17, insert 24, delete 17, find 24, insert 31'));
  assert.deepEqual(result, [null, null, null, 10, 31, 24, null]);
  const find = events.findIndex(e => e.t === 'op' && e.op.op === 'find');
  const next = events.findIndex((e, i) => i > find && e.t === 'op');
  const probes = events.slice(find, next).filter(e => e.t === 'probe').map(e => e.t === 'probe' && e.seen);
  assert.deepEqual(probes, ['other', 'tomb', 'match']);
  const t = collect(openAddressing(3, 'insert 1, delete 1')).result;
  assert.deepEqual(t, [null, TOMB, null]);
  assert.ok(collect(openAddressing(2, 'insert 1, insert 3, insert 5')).events.some(e => e.t === 'full'));
});

test('trie: one node per prefix, letters on the edges, word ends marked; insert adds the missing nodes', () => {
  const s = trieShape(['an', 'and', 'be']);
  assert.deepEqual(s.nodes['^'].children, ['a', 'b']);
  assert.equal(s.nodes.and.edge, 'd');
  assert.ok(s.nodes.an.end && !s.nodes.a.end);
  const {events, result} = collect(trieScript(['an', 'and'], parseOps('insert ant, find a, find and')));
  assert.deepEqual(result, ['an', 'and', 'ant']);
  assert.deepEqual(events.filter(e => e.t === 'found').map(e => e.t === 'found' && e.id), ['ant', null, 'and']);
});

test('list variants: doubly links both ways, circular closes the ring, a sentinel stands first', () => {
  const ids = [['a', 1], ['b', 2], ['c', 3]] as [string, number][];
  const has = (s: ReturnType<typeof listShape>, f: string, t: string) => s.links.some(l => l.from === f && l.to === t);
  const d = listShape(ids, {doubly: true});
  assert.ok(has(d, 'a', 'b') && has(d, 'b', 'a') && has(d, 'head', 'a') && !has(d, 'a', 'head') && has(d, 'tail', 'c'));
  const c = listShape(ids, {circular: true});
  assert.ok(has(c, 'c', 'a') && !c.nodes.head);
  const s = listShape(ids, {doubly: true, circular: true, sentinel: true});
  assert.ok(has(s, 'nil', 'a') && has(s, 'a', 'nil') && has(s, 'c', 'nil') && has(s, 'nil', 'c') && s.nodes.nil.state === 'dim');
  assert.deepEqual(listShape(ids).links.map(l => l.from), ['head', 'a', 'b']); // singly, as before
});

test('Fibonacci root list: drawn from the minimum, a min box, both ways round; children below', () => {
  const s = fibShape([{id: 'x', key: 5}, {id: 'y', key: 2, kids: [{id: 'z', key: 9, marked: true}]}, {id: 'w', key: 4}], 'y');
  assert.ok(s.nodes.y.at[0] < s.nodes.w.at[0] && s.nodes.w.at[0] < s.nodes.x.at[0]);
  assert.ok(s.links.some(l => l.from === 'min' && l.to === 'y'));
  assert.ok(s.links.some(l => l.from === 'x' && l.to === 'y' && l.bend) && s.links.some(l => l.from === 'y' && l.to === 'x' && l.bend));
  assert.ok(s.nodes.z.dot && s.nodes.z.at[1] > s.nodes.y.at[1]);
});

test('call stack: factorial pushes n + 1 frames and returns n!', () => {
  const {events, result} = collect(factorial(4));
  assert.equal(result, 24);
  assert.equal(depth(events), 5);
  assert.equal(events.filter(e => e.t === 'call').length, events.filter(e => e.t === 'return').length);
});

test('memory: a full dynamic array doubles, copies every value, frees the old block', () => {
  const ev: MemEvent[] = [];
  const g = pushBack({id: 'A', at: 0, n: 4, cap: 4}, 7, 8);
  let s = g.next();
  while (!s.done) {
    ev.push(s.value as MemEvent);
    s = g.next();
  }
  assert.deepEqual(s.value, {id: "A'", at: 8, n: 5, cap: 8});
  assert.deepEqual(ev.filter(e => e.t === 'write' && e.from !== undefined).map(e => e.t === 'write' && [e.from, e.at]), [[0, 8], [1, 9], [2, 10], [3, 11]]);
  assert.ok(ev.some(e => e.t === 'free' && e.id === 'A'));
  assert.equal(hexAddr(3), '0x118');
});

test('sidelabels: a label takes the first side that crosses no edge and meets no node or label', async () => {
  const {placeLabels, SIDES} = await import('../src/lib/sidelabels.ts');
  const nodes = new Map([['a', {x: 0, y: 0}], ['b', {x: 200, y: 0}], ['c', {x: 100, y: 150}]]);
  const edges: [string, string][] = [['a', 'b'], ['b', 'c']];
  const [pa, pb] = placeLabels({nodes, r: 40, edges, labels: [{node: 'a', w: 100, h: 40}, {node: 'b', w: 100, h: 40}]});
  // right of a is the edge a–b, so a takes its left; b's right is free
  assert.ok(pa.x < 0 && !pa.plate);
  assert.ok(pb.x > 200 && !pb.plate);
  assert.equal(SIDES[0][0], 1);
  // inside tight bounds no side is clear: the label falls back to a plate
  const [tight] = placeLabels({nodes, r: 40, edges, labels: [{node: 'a', w: 100, h: 40}], bounds: {x: -60, y: -60, w: 120, h: 120}});
  assert.ok(tight.plate);
});
