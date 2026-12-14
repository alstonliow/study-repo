// Scene contract v2 (meta/SPEC.md §18.2 item 4): the event → line + frame map,
// the steps, the input schemas. Run: npm test (node --test, no build).
//
// The exported files of every scene (anim/output/<id>/, and the gallery in
// anim/output-gallery/gallery/) are checked when they exist; after an export
// (npm run check, npm run gallery) CONTRACT_REQUIRE=1 makes a missing one fail.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {collect, rng, type Algorithm} from '../src/lib/algo.ts';
import {contractDocs, contractProblems, type StepMark} from '../src/lib/contract.ts';
import {ringLayout, validate, type Schema} from '../src/lib/input.ts';

const code = [{n: null}, {n: 1}, {n: 2}, {n: 3}];
const m = (frame: number, o: Partial<StepMark> = {}): StepMark =>
  ({frame, title: 'Step', caption: '', key: false, lines: [1], say: 'Something happens.', event: null, ...o});

test('contract: events numbered in order, a key frame joins its event, lines carry their numbers', () => {
  const marks = [
    m(0, {title: 'Intro', lines: []}),
    m(10, {event: {i: 0, t: 'init'}, lines: [1]}),
    m(40, {event: {i: 0, t: 'init'}, key: true, caption: 'All set.', lines: [1]}),
    m(70, {event: {i: 1, t: 'pick'}, lines: [2, 3]}),
  ];
  const {events, steps} = contractDocs('x', marks, 120, 60, code);
  assert.deepEqual(events.events.map(e => [e.i, e.t, e.frame, e.end, e.key]), [[0, 'init', 10, 70, 40], [1, 'pick', 70, 120, null]]);
  assert.deepEqual(events.events[1].numbers, [2, 3]);
  assert.equal(steps.steps.length, 4);
  assert.equal(steps.steps[2].caption, 'All set.');
  assert.deepEqual(contractProblems(events, steps, code.length, {strict: true}), []);
});

test('contract: what it rejects', () => {
  const bad = [
    m(30, {event: {i: 0, t: 'a'}, lines: []}),
    m(20, {event: {i: 1, t: 'b'}, lines: [7]}),
    m(40, {key: true, caption: '', event: {i: 1, t: 'b'}}),
  ];
  const {events, steps} = contractDocs('x', bad, 50, 60, code);
  const p = contractProblems(events, steps, code.length, {strict: true}).join('\n');
  for (const want of ['before the step above', 'line 7 is not a pseudocode line', 'a key frame without a caption', 'the first event \\(a\\) lights no pseudocode line', 'starts before'])
    assert.match(p, new RegExp(want));
  // the gallery is not strict: an event with no line lit is allowed
  const ok = contractDocs('g', [m(0, {event: {i: 0, t: 'a'}, lines: []})], 10, 60, code);
  assert.deepEqual(contractProblems(ok.events, ok.steps, code.length), []);
});

/* ------------------------------------------------------------ exported scenes */

const REQUIRE = process.env.CONTRACT_REQUIRE === '1';
const root = new URL('../', import.meta.url);
const outputs: {id: string; dir: URL}[] = [];
for (const [out, only] of [['output', null], ['output-gallery', 'gallery']] as const) {
  const d = new URL(`${out}/`, root);
  if (!existsSync(d)) continue;
  for (const id of readdirSync(d)) if ((!only || id === only) && existsSync(new URL(`${id}/manifest.json`, d))) outputs.push({id, dir: new URL(`${id}/`, d)});
}
const built = existsSync(new URL('dist/scenes/', root)) ? readdirSync(new URL('dist/scenes/', root)).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)) : [];

test('every exported scene meets the contract (Dijkstra and the gallery)', {skip: !outputs.length && !REQUIRE && 'no exported scenes'}, () => {
  if (REQUIRE) for (const id of built) assert.ok(outputs.some(o => o.id === id), `${id}: not exported`);
  for (const {id, dir} of outputs) {
    // an export from before the contract has no files: only an error right after an export
    if (!REQUIRE && !existsSync(new URL('steps.json', dir))) continue;
    for (const f of ['events.json', 'steps.json']) assert.ok(existsSync(new URL(f, dir)), `${id}: ${f} is missing`);
    const read = (f: string) => JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
    const data = [`gen/${id}.json`, `gallery/${id}.json`].map(f => new URL(f, root)).find(existsSync)!;
    const gen = JSON.parse(readFileSync(data, 'utf8'));
    const ev = read('events.json'), st = read('steps.json');
    assert.deepEqual(contractProblems(ev, st, gen.algorithm.lines.length, {strict: !!gen.note}), [], id);
    // every key frame of the manifest is a key step of the same frame and caption
    const keys = st.steps.filter((s: {key: boolean}) => s.key);
    for (const f of read('manifest.json').figures)
      assert.ok(keys.some((s: {frame: number; caption: string}) => s.frame === f.frame && s.caption === f.caption), `${id}: key frame ${f.file} has no step`);
  }
});

/* ------------------------------------------------------------ inputs */

test('input schemas: the validator says what is wrong', () => {
  const g: Schema = {kind: 'graph', weights: {min: 0, int: true}, maxNodes: 4, source: true};
  assert.deepEqual(validate(g, {nodes: ['a', 'b'], edges: [['a', 'b', 3]], source: 'a'}), []);
  const p = validate(g, {nodes: ['a', 'b', 'a'], edges: [['a', 'c', -1], ['b', 'b', 1.5]], source: 'z'}).join('\n');
  for (const want of ['repeats', 'uses c', 'below 0', 'loop', 'whole number', 'source']) assert.match(p, new RegExp(want));
  assert.deepEqual(validate({kind: 'list', of: {kind: 'int', min: 0}, max: 3}, [1, 2]), []);
  assert.equal(validate({kind: 'list', of: {kind: 'int', min: 0}, max: 3}, [1, -2, 3, 4]).length, 2);
  assert.deepEqual(validate({kind: 'ops', ops: ['insert', 'delete']}, [{op: 'insert', args: [5]}]), []);
  assert.equal(validate({kind: 'ops', ops: ['insert']}, [{op: 'find', args: [5]}]).length, 1);
  assert.deepEqual(validate({kind: 'record', fields: {n: {kind: 'int'}, s: {kind: 'oneOf', values: ['a']}}}, {n: 2, s: 'a'}), []);
});

test('auto-layout hook: the ring places every vertex once, on the unit circle', () => {
  const at = ringLayout({nodes: ['a', 'b', 'c', 'd']});
  assert.deepEqual(Object.keys(at), ['a', 'b', 'c', 'd']);
  assert.deepEqual(at.a, [0, 1]);
  for (const [x, y] of Object.values(at)) assert.ok(Math.abs(Math.hypot(x, y) - 1) < 1e-2);
});

const dir = new URL('../scenes/', import.meta.url);
for (const f of readdirSync(dir).filter(f => f.endsWith('.algo.ts')))
  test(`${f}: the example and random inputs pass its input schema`, async () => {
    const a = (await import(new URL(f, dir).href)).default as Algorithm<any, {t: string}, unknown>;
    if (!a.input) return; // not declared yet: reserved
    const inputs = [a.example];
    if (a.random) {
      const rand = rng(20261214);
      for (let k = 0; k < 50; k++) inputs.push(a.random(rand));
    }
    for (const x of inputs) {
      assert.deepEqual([...validate(a.input.schema, x), ...(a.input.check?.(x) ?? [])], [], JSON.stringify(x));
      assert.ok(collect(a.run(x)).events.length > 0);
      if (a.input.layout) assert.equal(Object.keys(a.input.layout(x)).length, (x as {nodes: unknown[]}).nodes.length);
    }
  });
