// Counting sort with prefix sums on exm-counting-sort-prefix-sums (notes/cs/sorting/counting-sort): A, the counts C, the output B.
import {Txt, makeScene2D} from '@motion-canvas/2d';
import {waitFor} from '@motion-canvas/core';
import {collect} from '../src/lib/algo.ts';
import {ArrayView} from '../src/lib/families/array';
import {fly} from '../src/lib/fx';
import {useFrame} from '../src/lib/frame';
import {stack} from '../src/lib/layouts.ts';
import {mark, resetMarks} from '../src/lib/marks';
import {DUR, setPace} from '../src/lib/motion.ts';
import {FONT, FS, useTheme} from '../src/lib/theme';
import algorithm, {example, type CountEvent} from './fig-counting-sort-2.algo.ts';

export default makeScene2D(function* (view) {
  const T = useTheme();
  resetMarks();
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6});
  const [ab, cb, bb] = stack(F.L.stage, [224, 224, 0]);
  const opts = {indices: 0, room: {above: 24, below: 24}, maxTier: 1} as const;
  const A = new ArrayView(T, example.A, ab, opts);
  const C = new ArrayView(T, Array(example.u).fill(0), cb, opts);
  const B = new ArrayView(T, Array(example.A.length).fill(''), bb, opts);
  const name = (v: ArrayView, text: string) =>
    (<Txt text={text} position={[v.box.x + 48, v.box.y + v.box.h / 2]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.sub} />) as Txt;
  const names = [name(A, 'A'), name(C, 'C'), name(B, 'B')];
  F.put('stage', A.root, C.root, B.root, ...names);

  yield* F.enter(A.appear(), C.appear(), B.appear());
  yield* F.cap.say('Count the keys, turn the counts into first output slots, then place every item at its slot.');

  const {events} = collect(algorithm.run(example));
  let counted = 0, placed = 0;
  const key = (title: string, caption: string, e: CountEvent) => mark(title, {key: true, caption, of: e});
  for (const e of events) {
    if (e.t === 'count') {
      mark(`Count A[${e.i}]`, {of: e});
      setPace(counted === events.filter(x => x.t === 'count').length - 1);
      yield* F.code.focus('^$C[A[i].\\mathrm{key}]\\gets');
      yield* F.cap.say(`A[${e.i}] = ${e.key}: C[${e.key}] becomes ${e.value}.`);
      yield* A.setCell(e.i, 'frontier');
      yield* fly(F.stage, String(e.key), A.at(e.i), C.at(e.key), {font: FONT.serif, size: FS.body, color: T.update}, DUR.travel);
      yield* C.write(e.key, e.value);
      yield* A.setCell(e.i, 'idle');
      if (++counted === example.A.length) key('Counted', 'Counts: C = [2, 0, 2, 3, 0, 1], how many items have each key.', e);
    } else if (e.t === 'start') {
      mark(`Start of key ${e.k}`, {of: e});
      yield* F.code.focus('t\\gets C[k]');
      yield* F.cap.say(`Key ${e.k} starts at output slot ${e.value}: C[${e.k}] ← ${e.value}, and the running sum is ${e.sum}.`);
      yield* C.write(e.k, e.value);
      if (e.k === example.u - 1) key('Prefix sums', `C = [0, 2, 2, 4, 7, 7]: C[k] is the first output slot of key k.`, e);
    } else if (e.t === 'place') {
      mark(`Place A[${e.i}]`, {of: e});
      yield* F.code.focus('B[C[A[i].\\mathrm{key}]]');
      yield* F.cap.say(`A[${e.i}] = ${e.key} goes to B[${e.slot}]; C[${e.key}] becomes ${e.next}, so a later equal key lands after it.`);
      yield* A.setCell(e.i, 'frontier');
      yield* fly(F.stage, String(e.key), C.at(e.key), B.at(e.slot), {font: FONT.serif, size: FS.body, color: T.update}, DUR.travel);
      yield* B.write(e.slot, e.key);
      yield* C.write(e.key, e.next);
      yield* A.setCell(e.i, 'final');
      if (++placed === 5) key('Stable', 'The second 3 goes right after the first: equal keys keep their input order.', e);
    } else {
      mark('Done', {of: e});
      yield* F.code.focus('return $B$');
      yield* F.cap.say(`Done: B = [${e.values.join(', ')}], stable, in Θ(n + u).`);
      yield* B.setCell([...e.values.keys()], 'final');
      mark('Done', {key: true, caption: `Sorted: B = [${e.values.join(', ')}].`, of: e});
      yield* waitFor(DUR.end);
    }
    setPace(false);
    yield* waitFor(DUR.quick);
  }
});
