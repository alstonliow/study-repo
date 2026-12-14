// The plain parts of the library (meta/SPEC.md §18.4): layouts, operation
// scripts, the tidy tree layout and the pointer-family shapes. Run: npm test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {GRID, SPACE, fit, layout, tier, type Box, type StageLayout} from '../src/lib/layouts.ts';
import {opText, parseOps} from '../src/lib/ops.ts';
import {tidy, type TreeShape} from '../src/lib/families/tree-events.ts';
import {chainShape, forestShape, listShape, skipShape} from '../src/lib/families/pointer-events.ts';

const LAYOUT_CASES = (['A', 'B', 'C'] as const).flatMap(n =>
  [{}, {vars: true}, {aux: false as const}, {vars: true, aux: false as const}].map(o => layout(n, o)));
const boxes = (L: StageLayout) => [L.stage, L.stage2, L.aux, L.vars].filter((b): b is Box => !!b);

test('layouts: on the canvas and the 8 px grid; the pseudocode a full-height right column', () => {
  for (const L of LAYOUT_CASES) {
    for (const b of [...boxes(L), L.code, L.caption]) {
      assert.ok(b.x >= -960 && b.x + b.w <= 960 && b.y >= -540 && b.y + b.h <= 540, `${L.name}: a box leaves the canvas`);
      for (const v of [b.x, b.y, b.w, b.h]) assert.equal(Math.abs(v % GRID), 0, `${L.name}: ${v} is off the grid`);
    }
    assert.ok(L.code.h >= 900 && L.code.x + L.code.w === 920, `${L.name}: the code column`);
    for (const b of [...boxes(L), L.caption]) assert.ok(b.x + b.w <= L.code.x - SPACE.l, `${L.name}: a region reaches the code`);
  }
});

test('layouts: regions never overlap, docks stay put, unused regions go to the stage', () => {
  for (const L of LAYOUT_CASES) {
    const bs = [...boxes(L), L.caption];
    for (let i = 0; i < bs.length; i++)
      for (let j = i + 1; j < bs.length; j++) {
        const a = bs[i], b = bs[j];
        assert.ok(a.y + a.h <= b.y || b.y + b.h <= a.y || a.x + a.w <= b.x || b.x + b.w <= a.x, `${L.name}: regions overlap`);
      }
    assert.deepEqual(L.caption, layout('A').caption);
  }
  assert.ok(layout('A', {aux: false}).stage.h > layout('A').stage.h);
  assert.ok(layout('A').stage.h > layout('A', {vars: true}).stage.h);
});

test('tier: the largest size that fits; too big is an error', () => {
  const box = {x: 0, y: 0, w: 600, h: 200};
  assert.equal(tier(box, 300, 100), 1.5);
  assert.equal(tier(box, 450, 100), 1.25);
  assert.equal(tier(box, 590, 100), 1);
  assert.equal(tier(box, 300, 100, 'x', 1), 1);
  assert.throws(() => tier(box, 700, 100, 'the row'), /the row .* does not fit/);
});

test('fit keeps proportions, centres, flips y', () => {
  const box = {x: 0, y: 0, w: 400, h: 200};
  const p = fit(box, {a: [0, 0], b: [2, 1]}, {pad: 0});
  assert.deepEqual(p.a, [0, 200]);
  assert.deepEqual(p.b, [400, 0]);
  const q = fit(box, {a: [0, 0], b: [1, 0]}, {pad: 48});
  assert.deepEqual(q, {a: [48, 104], b: [352, 104]}); // on the 8 px grid
});

test('operation scripts', () => {
  const ops = parseOps('insert 5, delete(3); union a b\nfind −2');
  assert.deepEqual(ops, [
    {op: 'insert', args: [5]}, {op: 'delete', args: [3]}, {op: 'union', args: ['a', 'b']}, {op: 'find', args: [-2]},
  ]);
  assert.equal(opText(ops[2]), 'union(a, b)');
  assert.throws(() => parseOps('5 insert'), /bad operation/);
});

test('tidy: a binary tree by in-order rank, so a rotation moves nodes only vertically', () => {
  const n = (k: number, ...c: (string | null)[]) => ({keys: [k], children: c});
  const before: TreeShape = {root: 'd', nodes: {d: n(4, 'b', 'f'), b: n(2, 'a', 'c'), f: n(6), a: n(1), c: n(3)}};
  const after: TreeShape = {root: 'b', nodes: {...before.nodes, b: n(2, 'a', 'd'), d: n(4, 'c', 'f')}};
  const x = tidy(before), y = tidy(after);
  assert.deepEqual(x, {a: [0, 2], b: [1, 1], c: [2, 2], d: [3, 0], f: [4, 1]});
  for (const id of Object.keys(x)) assert.equal(x[id][0], y[id][0], id);
  const left = tidy({root: 'r', nodes: {r: n(5, null, 's'), s: n(7)}});
  assert.deepEqual(left, {r: [0, 0], s: [1, 1]});
});

test('tidy: a multi-key tree centres parents over their children', () => {
  const t = tidy({root: 'r', nodes: {r: {keys: [10, 20], children: ['a', 'b', 'c']}, a: {keys: [1, 2], children: []},
                                     b: {keys: [15], children: []}, c: {keys: [25, 30], children: []}}});
  assert.equal(t.r[0], (t.a[0] + t.c[0]) / 2);
  assert.ok(t.a[0] < t.b[0] && t.b[0] < t.c[0]);
  assert.deepEqual([t.r[1], t.a[1]], [0, 1]);
});

test('pointer shapes', () => {
  const l = listShape([['a', 3], ['b', 8]]);
  assert.deepEqual(l.links, [{from: 'head', to: 'a'}, {from: 'a', to: 'b'}]);
  const h = chainShape([[['x', 1]], [], [['y', 2], ['z', 3]]]);
  assert.deepEqual(h.links.map(k => k.from + '>' + k.to), ['slot0>x', 'slot2>y', 'y>z']);
  const s = skipShape([[3, 1], [6, 2]]);
  assert.ok(s.nodes['−∞@1'] && s.nodes['6@1'] && !s.nodes['3@1']);
  assert.ok(s.links.some(k => k.from === '−∞@1' && k.to === '6@1'));
  assert.ok(s.links.some(k => k.from === '6@1' && k.to === '6@0' && k.arrow === false));
  const f = forestShape({a: 'a', b: 'a', c: 'b', d: 'd'});
  assert.deepEqual(f.links, [{from: 'b', to: 'a'}, {from: 'c', to: 'b'}]);
  assert.equal(f.nodes.a.at[1], 0);
  assert.equal(f.nodes.c.at[1], 2);
  // a chain a ← b ← c ← d stands straight, root on top (not a diagonal by in-order rank)
  const chain = forestShape({a: 'a', b: 'a', c: 'b', d: 'c'});
  assert.deepEqual(['a', 'b', 'c', 'd'].map(v => chain.nodes[v].at), [[0.5, 0], [0.5, 1], [0.5, 2], [0.5, 3]]);
  assert.equal(h.nodes.slot1.keys[0], '∅');
  assert.equal(h.nodes.slot0.shape, 'slot');
});
