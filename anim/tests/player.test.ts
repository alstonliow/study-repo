// The player's arithmetic (src/player/steps.ts) and the contrast of its chrome
// (src/player/player.css) in both themes, meta/SPEC.md §18.5. Run: npm test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TOKENS} from '../src/lib/tokens.gen.ts';
import {blend, contrast} from '../src/lib/colour.ts';
import type {EventEntry, Step} from '../src/lib/contract.ts';
import {anchors, beats, eventAt, eventRole, formatHash, KEY_DELAY, liveLines, nextOnLine, parseHash, settle, stepAt, warp} from '../src/player/steps.ts';

const step = (frame: number, key = false, title = `s${frame}`): Step =>
  ({frame, title, say: '', caption: key ? 'c' : '', key, lines: [], numbers: [], event: null});
const ev = (i: number, frame: number, end: number, lines: number[], t = 'pick'): EventEntry =>
  ({i, t, frame, end, lines, numbers: lines, key: null});

test('beats fold a plain step into the step at its frame', () => {
  const s = beats([step(0), step(0, true), step(0), step(10), step(10), step(20)]);
  assert.deepEqual(s.map(x => [x.frame, x.key]), [[0, false], [0, true], [10, false], [20, false]]);
});

test('stepAt and eventAt', () => {
  const s = [step(10), step(20), step(30)];
  assert.equal(stepAt(s, 0), -1);
  assert.equal(stepAt(s, 10), 0);
  assert.equal(stepAt(s, 29), 1);
  assert.equal(stepAt(s, 99), 2);
  const e = [ev(0, 10, 20, [1]), ev(1, 20, 40, [2])];
  assert.equal(eventAt(e, 5), null);
  assert.equal(eventAt(e, 25)?.i, 1);
});

test('a line seeks to the next event that lights it, wrapping round', () => {
  const e = [ev(0, 0, 10, [1, 2]), ev(1, 10, 20, [3]), ev(2, 20, 30, [1]), ev(3, 30, 40, [3])];
  assert.equal(nextOnLine(e, 1, 0)?.i, 2);
  assert.equal(nextOnLine(e, 1, 25)?.i, 0);
  assert.equal(nextOnLine(e, 3, 12)?.i, 3);
  assert.equal(nextOnLine(e, 9, 0), null);
  assert.deepEqual([...liveLines(e)].sort(), [1, 2, 3]);
});

test('a step settles at its key frame or just before the next step', () => {
  const s = [step(0), step(50, true), step(100)];
  assert.equal(settle(s, 0, 200), 49);
  assert.equal(settle(s, 1, 200), 50 + KEY_DELAY);
  assert.equal(settle(s, 2, 200), 200);
  assert.equal(settle(s, -1, 200), 0);
});

test('deep links #<id>@<step> round-trip, step from 1', () => {
  assert.deepEqual(parseHash('#fig-dijkstra-2@12'), {id: 'fig-dijkstra-2', step: 12});
  assert.equal(formatHash('fig-dijkstra-2', 11), '#fig-dijkstra-2@12');
  assert.deepEqual(parseHash(formatHash('fig-x-1', 0)), {id: 'fig-x-1', step: 1});
  for (const bad of ['#fig-x', '#fig-x@', '#@3', '#fig x@2', '#1fig@2']) assert.equal(parseHash(bad), null, bad);
});

test('the compare warp maps step i to step i, monotone, end to end', () => {
  const a = {steps: [step(0), step(100), step(300)], frames: 400};
  const b = {steps: [step(0), step(50), step(60), step(90)], frames: 120};
  const an = anchors(a, b, 'step');
  assert.deepEqual(an, [[0, 0], [100, 50], [300, 60], [400, 120]]);
  assert.equal(warp(50, an), 25);
  assert.equal(warp(200, an), 55);
  assert.equal(warp(400, an), 120);
  let last = -1;
  for (let f = 0; f <= 400; f += 7) {
    const g = warp(f, an);
    assert.ok(g >= last && g <= 120);
    last = g;
  }
  const t = anchors(a, b, 'time');
  assert.equal(warp(200, t), 60);
  const k = anchors({steps: [step(0), step(80, true)], frames: 100}, {steps: [step(0), step(20, true)], frames: 40}, 'key');
  assert.equal(warp(80, k), 20);
});

test('event kinds take a role colour', () => {
  assert.equal(eventRole('pick'), 'current');
  assert.equal(eventRole('consider'), 'frontier');
  assert.equal(eventRole('improve'), 'update');
  assert.equal(eventRole('keep'), 'reject');
  assert.equal(eventRole('settle'), 'final');
  assert.equal(eventRole('init'), 'highlight');
  assert.equal(eventRole('something-new'), 'sub');
});

// Chrome contrast: text 4.5:1, controls and focus rings 3:1 (WCAG 1.4.3, 1.4.11).
// The CSS mixes tints in OKLCH; an sRGB blend of the same share is close enough here.
test('player chrome contrast in both themes', () => {
  for (const name of ['light', 'dark'] as const) {
    const T = TOKENS[name];
    const wash = blend(T.current, T.bg, 0.05);
    const lit = blend(T.current, wash, 0.11);
    const text: [string, string, string][] = [
      ['ink on bg', T.ink, T.bg], ['sub on bg (step number, captions)', T.sub, T.bg],
      ['ink on code panel', T.ink, wash], ['sub on code panel (line numbers, idle lines)', T.sub, wash],
      ['keyword on code panel', T.current, wash], ['ink on lit line', T.ink, lit], ['keyword on lit line', T.current, lit],
      ['tooltip', T.bg, T.ink], ['play button', T.bg, T.ink], ['peek text', T.ink, T.panel],
      ['current beat number', T.bg, T.current],
      ...(['current', 'frontier', 'final', 'update', 'reject', 'highlight', 'sub'] as const).map(r => [`peek chip ${r}`, T.bg, T[r]] as [string, string, string]),
    ];
    for (const [what, fg, bg] of text) assert.ok(contrast(fg, bg) >= 4.5, `${name}: ${what} ${contrast(fg, bg).toFixed(2)}:1`);
    const ui: [string, string, string][] = [
      ['focus ring', T.current, T.bg], ['key-frame tick', T.current, T.bg], ['scrubber thumb', T.ink, T.bg],
      ['lit-line bar', T.current, lit],
      ['centre play disc icon', T.bg, blend(T.ink, T.bg, 0.66)], ['centre disc on the stage', blend(T.ink, T.bg, 0.66), T.bg],
      ...(['current', 'frontier', 'final', 'update', 'reject'] as const).map(r => [`minimap ${r} (now)`, T[r], T.bg] as [string, string, string]),
    ];
    for (const [what, fg, bg] of ui) assert.ok(contrast(fg, bg) >= 3, `${name}: ${what} ${contrast(fg, bg).toFixed(2)}:1`);
  }
});

test('player.css has no colour literals', () => {
  const css = readFileSync(new URL('../src/player/player.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.deepEqual(css.match(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/gi) ?? [], []);
});
