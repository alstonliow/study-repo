// The state table (src/lib/states.ts, meta/SPEC.md §18.4 item 1) in both themes:
// text keeps 4.5:1, and states that differ only by colour (same border width,
// same dash) stay apart for a deuteranope. Run: npm test.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {TOKENS} from '../src/lib/tokens.gen.ts';
import {inkOf, linkLook, look, type LinkState, type Roles, type State} from '../src/lib/states.ts';
import {blend, contrast, deutan, oklabDistance} from '../src/lib/colour.ts';

const STATES: State[] = ['idle', 'dim', 'frontier', 'current', 'update', 'final', 'path', 'reject', 'red', 'black'];
const LINKS: LinkState[] = ['idle', 'active', 'path', 'tree', 'chosen', 'reject', 'dropped', 'back', 'forward', 'cross'];
const themes = (['light', 'dark'] as const).map(name => ({name, ...TOKENS[name], glow: 0}) as Roles);
const MIN_DE = 0.06; // OKLab distance after simulation: clearly different at a glance

test('text on every state keeps 4.5:1 (inks on the background, labels on fills)', () => {
  for (const T of themes) {
    for (const s of STATES) {
      if (s === 'dim') continue; // dimmed on purpose: outside the current operation
      const L = look(T, s);
      const under = blend(L.fill, T.bg);
      assert.ok(contrast(L.ink, under) >= 4.5, `${T.name} ${s}: text on its fill is ${contrast(L.ink, under).toFixed(2)}:1`);
      assert.ok(contrast(inkOf(T, s), T.bg) >= 4.5, `${T.name} ${s}: its ink on the background is ${contrast(inkOf(T, s), T.bg).toFixed(2)}:1`);
    }
  }
});

const groups = <S extends string>(list: S[], key: (s: S) => string) => {
  const m = new Map<string, S[]>();
  for (const s of list) m.set(key(s), [...(m.get(key(s)) ?? []), s]);
  return [...m.values()];
};

test('deuteranopia: states with the same border and dash differ in colour', () => {
  for (const T of themes) {
    for (const g of groups(STATES.filter(s => s !== 'dim'), s => `${look(T, s).width}|${look(T, s).dash.join()}`))
      for (let i = 0; i < g.length; i++)
        for (let j = i + 1; j < g.length; j++) {
          const [a, b] = [look(T, g[i]), look(T, g[j])];
          // a shape reads by its fill and its border together: the closer pair decides
          const d = Math.max(oklabDistance(deutan(blend(a.fill, T.bg)), deutan(blend(b.fill, T.bg))),
                             oklabDistance(deutan(a.stroke), deutan(b.stroke)));
          assert.ok(d >= MIN_DE, `${T.name}: ${g[i]} and ${g[j]} are ${d.toFixed(3)} apart for a deuteranope`);
        }
    for (const g of groups(LINKS, s => `${linkLook(T, s).width}|${linkLook(T, s).dash.join()}`))
      for (let i = 0; i < g.length; i++)
        for (let j = i + 1; j < g.length; j++) {
          const d = oklabDistance(deutan(linkLook(T, g[i]).stroke), deutan(linkLook(T, g[j]).stroke));
          assert.ok(d >= MIN_DE, `${T.name}: links ${g[i]} and ${g[j]} are ${d.toFixed(3)} apart for a deuteranope`);
        }
  }
});

test('the cues besides colour: final and path thick, reject dashed, red-black red its own token', () => {
  for (const T of themes) {
    const w = (s: State) => look(T, s).width;
    for (const s of ['final', 'path'] as const)
      for (const o of ['idle', 'frontier', 'current', 'update', 'reject'] as const) assert.ok(w(s) >= w(o) + 3, `${s} is not thick next to ${o}`);
    assert.ok(look(T, 'reject').dash.length && linkLook(T, 'reject').dash.length);
    assert.notEqual(look(T, 'red').fill, T.reject);
    assert.equal(look(T, 'red').fill, T.rbred);
  }
});
