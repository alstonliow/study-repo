// Consolidate(H) on a root list of seven trees (animation-only input): the roots are taken one by one, the table A holds the root
// seen so far for each degree, and two roots of one degree are linked, the larger key sliding under the smaller.
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {ArrayView} from '../src/lib/families/array';
import {PointerView} from '../src/lib/families/pointer';
import type {PointerEvent} from '../src/lib/families/pointer-events.ts';
import {playPointer} from '../src/lib/families/pointer-play';
import {useFrame} from '../src/lib/frame';
import {resetMarks} from '../src/lib/marks';
import {FONT, FS, useTheme} from '../src/lib/theme';
import {CompareBadge} from '../src/lib/widgets';
import {numbered} from '../src/lib/scenes/hash';
import algorithm, {example} from './fig-fibonacci-heaps-3.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'C', {split: 0.7, speed: 0.6});
  numbered(F.code);
  const pv = new PointerView(T, F.L.stage, {radius: 44, room: {above: 110}}).pin(...events.flatMap(e => (e.t === 'build' || e.t === 'shape' ? [e.shape] : [])));
  const table = new ArrayView(T, Array(example.D + 1).fill(null) as unknown as number[], F.L.stage2!, {indices: 0, room: {above: 24, below: 24}});
  const badge = new CompareBadge(T);
  F.put('stage', pv.root).put('stage2', table.root);
  F.root.add(badge.root);
  const label = (<Txt text="A" fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} />) as Txt;
  F.root.add(label);
  yield* F.enter(table.appear());
  label.position(table.at(0).addX(-112));

  // what each event is, derived once from the run
  const idx = (e: PointerEvent) => events.indexOf(e);
  const degreeAfter = (e: PointerEvent) => {
    const n = events[idx(e) + 1];
    return n && n.t === 'var' ? n.value : '?';
  };
  const linkInfo = (e: PointerEvent) => {
    // the compare before a link: y (the root in A) against x; the one with the larger key goes under the other
    const c = [...events.slice(0, idx(e))].reverse().find(v => v.t === 'compare');
    if (!c || c.t !== 'compare' || e.t !== 'shape') return null;
    const parent = e.at!;
    const child = parent === c.id ? String(c.with) : c.id;
    return {parent, child};
  };
  const links = events.filter(e => e.t === 'shape' && e.how === 'link');
  const writes = events.filter(e => e.t === 'var' && e.name !== 'd' && e.value !== '∅');
  const lastLink = links[links.length - 1];
  const keys = new Map<PointerEvent, string>([
    [events[0], 'The root list: seven trees of degrees 0, 1, 0, 2, 0, 1, 0. The table A, empty, will hold one root for each degree.'],
    [links[0], 'Degree 0 twice: A[0] holds 23 and 17 also has degree 0. 23 > 17, so 23 slides under 17.'],
    [links[1], 'The tree at 17 now has degree 1, and A[1] holds 7 of degree 1. 17 > 7: 17 slides under 7.'],
    [writes[2], '7 has degree 2 and A[2] is empty: 7 is stored there. Next, 24 has degree 2 as well.'],
    [links[2], 'Degree 2 twice: 24 slides under 7, which now has degree 3. A[3] is empty, so 7 goes there.'],
    [lastLink, 'The last root, 38, links under 21 (degree 0) and then 21 under 18 (degree 1). A[2] is empty: 18 goes there.'],
    [events[events.length - 4], 'The root list is rebuilt from the nonempty entries of A: two roots, of degrees 2 and 3.'],
    [events[events.length - 2], 'The minimum root is 7: the min pointer moves to it. Every root has its own degree.'],
  ]);
  const key = (e: PointerEvent) => keys.get(e) ?? null;
  let cur = -1;

  yield* F.cap.say('Consolidate: take each root in turn; while another root of the same degree is in A, link the two.');
  yield* playPointer({
    view: pv, code: F.code, cap: F.cap, badge,
    after: function* (e) {
      if (e.t === 'var' && e.name === 'd') {
        const d = Number(e.value);
        yield* all(cur >= 0 ? table.setCell(cur, 'idle') : undefined, d < table.length ? table.setCell(d, 'current') : undefined);
        cur = d < table.length ? d : -1;
      } else if (e.t === 'var' && e.name.startsWith('A')) {
        const i = Number(e.name.slice(1));
        if (e.value === '∅') {
          yield* table.vacate(i);
          yield* table.setCell(i, 'idle');
        } else {
          yield* table.write(i, e.value as number, pv.has(String(e.value)) ? pv.pos(String(e.value)) : undefined);
          yield* table.setCell(i, 'idle');
        }
      } else if (e.t === 'shape' && e.how === 'move') {
        const last = events.slice(0, idx(e)).reverse().find(v => v.t === 'visit');
        yield* all(cur >= 0 ? table.setCell(cur, 'idle') : undefined, last && last.t === 'visit' && pv.has(last.id) ? pv.setNode(last.id, 'idle') : undefined);
        cur = -1;
      }
    },
  }, events, {
    lines: {
      build: '^Input',
      visit: ['#2', '#3'],
      var: e => (e.name === 'd' ? (events[idx(e) - 1]?.t === 'visit' ? '#3' : '#7') : e.value === '∅' ? '#7' : '#9'),
      test: '#4',
      compare: '#5',
      shape: e => (e.how === 'link' ? '#6' : '#11'),
      found: '#11',
      done: '#11',
    },
    say: {
      visit: e => `Take the root ${e.id}, degree ${degreeAfter(e)}.`,
      var: e => {
        if (e.name === 'd') return events[idx(e) - 1]?.t === 'visit' ? `d = ${e.value}: look at A[${e.value}].` : `The linked tree has degree ${e.value}: look at A[${e.value}] next.`;
        if (e.value === '∅') return `A[${e.name.slice(1)}] is emptied: its root is now inside a larger tree.`;
        return `A[${e.name.slice(1)}] ← ${e.value}: the root flies into the table.`;
      },
      test: e => (e.yes ? `${e.text} A root of this degree is waiting.` : `${e.text} No other root has this degree so far.`),
      compare: e => (e.result === '<' ? `${e.key} < ${e.with}: the root from A has the smaller key and becomes x.` : `${e.key} > ${e.with}: the root x keeps the smaller key.`),
      shape: e => {
        if (e.how === 'link') {
          const l = linkInfo(e)!;
          return `Link: ${l.child} is removed from the root list and slides under ${l.parent}.`;
        }
        return e.how === 'move' ? 'The root list is rebuilt from the entries of A, in order of degree.' : 'The min pointer goes to the smallest root.';
      },
      found: e => `The minimum is ${e.id}.`,
      done: () => 'No two roots have the same degree.',
    },
    key: {build: key, shape: key, var: key, found: key, done: key},
  });
});
