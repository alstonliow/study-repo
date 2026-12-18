// Rod cutting: a table of three rows (prices v(p), the best revenues x(l), the first piece p of the best cut) and, for
// each length l, the candidates p = 1..l flying in as sums v(p) + x(l-p); the first best one stays, every other is
// struck out (a tie is struck too: the first maximum is kept). Wished library change: a candidates routine in the
// table family; until then RodTable (below) reaches the view's private parts.
import type {View2D} from '@motion-canvas/2d';
import {Node, Txt} from '@motion-canvas/2d';
import {Vector2, all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TableView} from '../families/table';
import type {Cell} from '../families/table-events.ts';
import {fly, forget, ring, roll, strike} from '../fx';
import {resetMarks} from '../marks';
import {DUR, EASE, arc} from '../motion.ts';
import {FS, useTheme} from '../theme';
import {face} from '../widgets';
import algorithm, {example, type Cand, type RodEvent} from '../../../scenes/fig-rod-cutting-1.algo.ts';

type Rod = Extract<RodEvent, {t: 'rod'}>;

export class RodTable extends TableView {
  hot: Cell[] = [];

  /** Length l: the candidates fly in one after another; the first maximum stays. */
  *candidates(l: number, cands: Cand[], best: number, value: number, fast: boolean) {
    const s = this, T = this.T, f = fast ? 0.4 : 1;
    const q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    const to: Vector2 = s.at([1, l]);
    yield* all(this.clear(q), this.setCell(s.settled ? [...this.hot, s.settled] : this.hot, 'idle', q), s.unlight(q));
    s.settled = undefined;
    this.hot = [];
    yield* all(this.setCell([1, l], 'current', q), s.light({col: l}, q));
    let top: Txt | undefined; // the best candidate so far, sitting in the cell
    for (const c of cands) {
      const src: Cell[] = [[0, c.p], [1, l - c.p]];
      this.hot = src;
      yield* all(this.setCell(src, 'frontier', q), s.expr.text(`p = ${c.p}: ${c.v} + ${c.rest}`).opacity(1, q));
      const chip = (<Txt text={`${c.v}+${c.rest}`} fontFamily={face('0')} fontSize={FS.min} fill={T.frontier} position={s.at(src[1])}
                         shadowColor={T.frontier} shadowBlur={12} />) as Txt;
      this.fx.add(chip);
      yield* arc(s.at(src[1]), to, p => chip.position(p), tr);
      yield* roll(chip, String(c.sum), T.update, q);
      const win = !top || c.sum > Number(top.text());
      if (win) {
        const old = top;
        top = chip;
        if (old) {
          const ghost: Node = yield* strike(this.fx, old, T.reject, 14, mv);
          old.remove();
          yield* forget(ghost, mv);
        }
        yield* s.expr.text(`p = ${c.p}: ${c.v} + ${c.rest} = ${c.sum}`).opacity(1, q);
      } else {
        const tie = c.sum === Number(top!.text());
        yield* s.expr.text(`p = ${c.p}: ${c.sum}${tie ? ' = best, keep the first' : ' < best'}`).opacity(1, q);
        const ghost: Node = yield* strike(this.fx, chip, T.reject, 14, mv);
        chip.remove();
        yield* forget(ghost, mv);
      }
      yield* this.setCell(src, 'idle', q);
    }
    this.hot = [];
    const p = cands[best].p;
    yield* all(top!.position(to, mv, EASE.move), top!.fontSize(FS.body, mv, EASE.move));
    top!.remove();
    s.txt[1][l].text(String(value)).fontFamily(face(String(value)));
    s.txt[2][l].text(String(p)).fontFamily(face(String(p)));
    s.settled = [1, l];
    this.hot = [[2, l]];
    yield* all(ring(this.fx, to, s.cw / 2, T.update, mv), this.setCell([1, l], 'final', q), this.setCell([2, l], 'update', q),
               s.expr.text(`x(${l}) = ${value}, first piece p = ${p}`).opacity(1, q));
  }
}

export function* rodScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36});
  const L = example.prices.length;
  const tb = new RodTable(T, F.L.stage, {rows: 3, cols: L + 1, rowLabels: ['v(p)', 'x(ℓ)', 'p*'], colLabels: Array.from({length: L + 1}, (_, k) => String(k))});
  F.put('stage', tb.root);
  yield* F.enter(tb.appear());
  yield* F.cap.say('x(ℓ) is the best revenue for a rod of length ℓ; row p* keeps the first piece of the best cut. A piece of length p sells for v(p).');

  const rods = events.filter((e): e is Rod => e.t === 'rod');
  const walks = events.filter(e => e.t === 'walk') as Extract<RodEvent, {t: 'walk'}>[];
  const pieces = walks.map(w => w.take!.replace('+', '')).join('+');
  const answerOf = (l: number) => rods[l - 1].value;
  const at = (l: number) => rods[l - 1];
  const key = new Map<RodEvent, string>([
    [events[0], 'The price table of the example sits in the top row: a piece of length p sells for v(p).'],
    [at(1), 'x(0) = 0 is the base. For ℓ = 1 the only first piece is 1, and the candidate is v(1) + x(0).'],
    [at(2), 'For ℓ = 2 two candidates fly in: the larger lands in the cell and the other is struck out.'],
    [at(4), 'ℓ = 4: two pieces of length 2 earn 5 + 5 = 10, more than the whole rod, which sells for 9.'],
    [at(7), 'ℓ = 7: four candidates reach 18. A tie: the first one stays, so the first piece is 1.'],
    [at(L), `The last cell is the answer: the best revenue for the rod of length ${L} is ${answerOf(L)}, the whole rod.`],
    [walks[0], `The cuts of a rod of length 7: its first piece p* = 1 is sold and the marker moves to x(6).`],
    [events[events.length - 1], `The walk ends at x(0): the rod of length 7 is cut ${pieces}, revenue ${answerOf(7)}.`],
  ]);
  const beats: Beats<RodEvent, {}> = {
    lines: {prices: '^Input', base: 'x(0)\\gets0', rod: '\\max\\{', walk: 'record the best', done: '^return'},
    say: {
      prices: () => '',
      base: () => 'Base case: a rod of length 0 earns x(0) = 0.',
      rod: e => (e.fast
        ? `ℓ = ${e.l}: the best of ${e.cands.map(c => c.sum).join(', ')} is ${e.value}, first piece ${e.cands[e.best].p}.`
        : `ℓ = ${e.l}: try every first piece p, v(p) + x(${e.l}-p), and keep the best: ${e.cands.map(c => c.sum).join(', ')} gives ${e.value}${e.ties > 1 ? `, first at p = ${e.cands[e.best].p}` : ''}.`),
      walk: e => `x(${e.from[1]}) has first piece p* = ${e.from[1] - e.to[1]}: sell it, continue with x(${e.to[1]}).`,
      done: () => `A rod of length 7 is cut ${pieces}, revenue ${answerOf(7)} (another optimal cut is 2+2+3).`,
    },
    key: {prices: e => key.get(e) ?? null, base: e => key.get(e) ?? null, rod: e => key.get(e) ?? null, walk: e => key.get(e) ?? null, done: e => key.get(e) ?? null},
    slow: {rod: e => !e.fast, base: () => true, walk: e => key.has(e), done: () => true},
  };
  const B = beatsOf(beats as any, F.code, F.cap, {}, {});
  const tidy = (e: RodEvent) => e.t;
  void tidy;
  for (const e of events) {
    B.step(e as any, e.t);
    yield* all(B.focus(e as any), B.say(e as any));
    switch (e.t) {
      case 'prices':
        yield* tb.fill([['', ...e.values.map(String)], Array(L + 1).fill(''), Array(L + 1).fill('')]);
        break;
      case 'base':
        yield* tb.set([1, 0], 0, T.ink);
        break;
      case 'rod':
        yield* tb.candidates(e.l, e.cands, e.best, e.value, e.fast);
        break;
      case 'walk':
        if (tb.hot.length) {
          yield* all(tb.clear(), tb.setCell(tb.hot, 'idle'));
          tb.hot = [];
        }
        yield* tb.walk(e.from, e.to, e.take);
        break;
      case 'done':
        yield* tb.release();
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e as any, e.t) ? DUR.key : DUR.quick);
  }
}
