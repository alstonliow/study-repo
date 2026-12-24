// Median of medians, the top level of select(S, 8) on 15 numbers in 3 groups of 5 (notes/cs/selection/median-of-medians).
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {waitFor} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {ArrayView} from '../src/lib/families/array';
import {useFrame} from '../src/lib/frame';
import {stack} from '../src/lib/layouts.ts';
import {mark, resetMarks} from '../src/lib/marks';
import {DUR} from '../src/lib/motion.ts';
import {FONT, FS, useTheme} from '../src/lib/theme';
import algorithm, {example} from './fig-median-of-medians-1.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, vars: true, codeSize: 28, speed: 0.6});
  const rows = stack(F.L.stage, [152, 152, 152, 0], 8);
  const opts = {indices: false, room: {above: 24, below: 24}, maxTier: 1} as const;
  const G = [0, 1, 2].map(g => new ArrayView(T, example.S.slice(5 * g, 5 * g + 5), rows[g], opts));
  const M = new ArrayView(T, ['', '', ''], rows[3], opts);
  const label = (v: ArrayView, text: string) =>
    (<Txt text={text} position={[v.box.x + 80, v.box.y + v.box.h / 2]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} />) as Txt;
  const labels = ['group 1', 'group 2', 'group 3'].map((s, g) => label(G[g], s)).concat(label(M, 'M'));
  F.put('stage', ...G.map(g => g.root), M.root, ...labels);
  F.vars!.declare('x', '|B|', 'k', 'i');

  yield* F.enter(...G.map(g => g.appear()), M.appear());
  yield* F.cap.say('Find the item of rank 8 among 15 without sorting: a pivot that splits well comes from the medians of groups of five.');

  const {events} = collect(algorithm.run(example));
  for (const e of events) {
    mark(e.t, {of: e});
    if (e.t === 'groups') {
      yield* F.code.focus('split $S$ into groups of $5$');
      yield* F.cap.say('Split the 15 numbers into three groups of five.');
      mark('Groups', {key: true, caption: 'Three groups of five, in input order.', of: e});
    } else if (e.t === 'sort') {
      yield* F.code.focus('split $S$ into groups of $5$');
      yield* F.cap.say(`Sort group ${e.g + 1} (five numbers: constant work); its median is the middle one.`);
      yield* G[e.g].setCell([0, 1, 2, 3, 4], 'frontier');
      for (const [k, v] of e.sorted.entries()) yield* G[e.g].write(k, v);
      yield* G[e.g].setCell([0, 1, 2, 3, 4], 'idle');
      yield* G[e.g].setCell(2, 'update');
    } else if (e.t === 'medians') {
      yield* F.cap.say(`The medians of the groups: ${e.medians.join(', ')}.`);
      for (const [k, v] of e.medians.entries()) yield* M.write(k, v);
      mark('Medians', {key: true, caption: `Each group sorted, medians ${e.medians.join(', ')} (green) collected in M.`, of: e});
    } else if (e.t === 'pivot') {
      yield* F.code.focus('x\\gets$ select');
      yield* F.cap.say(`x is the median of M = [${e.sortedMedians.join(', ')}]: x = ${e.x}.`);
      for (const [k, v] of e.sortedMedians.entries()) yield* M.write(k, v);
      yield* M.setCell(1, 'current');
      yield* F.vars!.set('x', e.x);
      mark('Pivot', {key: true, caption: `The median of the medians is x = ${e.x}.`, of: e});
    } else if (e.t === 'partition') {
      yield* F.code.focus('B\\gets\\{y');
      yield* F.cap.say(`${e.below.length} numbers are below x = ${e.x}, ${e.above.length} above: k = ${e.k}.`);
      for (const g of G)
        for (const k of [0, 1, 2, 3, 4]) {
          const v = g.value(k) as number;
          yield* g.setCell(k, v < e.x ? 'frontier' : v > e.x ? 'reject' : 'current', DUR.quick / 2);
        }
      yield* F.vars!.set('|B|', e.below.length);
      yield* F.vars!.set('k', e.k);
      mark('Partition', {key: true, caption: `${e.below.length} numbers below x (blue), ${e.above.length} above (dashed): k = ${e.k}.`, of: e});
    } else {
      yield* F.code.focus('i=k');
      yield* F.vars!.set('i', e.i);
      yield* F.cap.say(e.found ? `i = k = ${e.k}: the answer is x = ${e.x}. (Otherwise the search goes on in the side that holds rank i, which has at most 7n/10 items.)` : 'Recurse into the side that holds rank i.');
      yield* F.code.focus('return $x$');
      mark('Found', {key: true, caption: `Rank 8 is ${e.x}: found at the first level. Otherwise only one side, at most about 7n/10 items, would be searched.`, of: e});
      yield* waitFor(DUR.end);
    }
    yield* waitFor(DUR.quick);
  }
});
