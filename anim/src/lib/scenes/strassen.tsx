// Strassen's seven products on two 2×2 matrices: the blocks of A and B that form each product light up and their values fly into
// the factor sums, the sums multiply into M_i; then the four entries of C are assembled from the products, each flying in with its
// sign. The formula of the product or entry being formed is written under C, first with names and then with numbers.
import {Node, Txt, type View2D} from '@motion-canvas/2d';
import {Vector2, all, waitFor} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TableView} from '../families/table';
import type {Cell} from '../families/table-events.ts';
import {ring} from '../fx';
import {type Box} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {FONT, FS, useTheme} from '../theme';
import {CELL_W, cellH, chip, flyAll, mergeInto, put} from './matops';
import type {Input, SEvent, Term} from '../../../scenes/fig-strassen-1.algo.ts';

const name = (t: Term) => `${t.m}${t.cell[0] + 1}${t.cell[1] + 1}`;
const paren = (v: number) => (v < 0 ? `(−${-v})` : String(v));
const signed = (v: number) => (v < 0 ? `−${-v}` : String(v));

export function* strassenScene(view: View2D, o: {algorithm: Algorithm<Input, SEvent, unknown>; input: Input}) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36});
  const S = F.L.stage;
  const half = (S.h - 16) / 2;
  const colA: Box = {x: S.x, y: S.y, w: 288, h: half};
  const colB: Box = {x: S.x, y: S.y + half + 16, w: 288, h: half};
  const colM: Box = {x: S.x + 304, y: S.y, w: 280, h: S.h};
  const colC: Box = {x: S.x + 600, y: S.y, w: 480, h: 372};
  const ta = new TableView(T, colA, {rows: 2, cols: 2, matrix: true});
  const tbb = new TableView(T, colB, {rows: 2, cols: 2, matrix: true});
  const tm = new TableView(T, colM, {rows: 7, cols: 1, rowLabels: Array.from({length: 7}, (_, i) => `M${i + 1}`), expr: false});
  const tc = new TableView(T, colC, {rows: 2, cols: 2, matrix: true});
  const tables = {A: ta, B: tbb};

  const layer = (<Node />) as Node;
  const labels = (<Node opacity={0} />) as Node;
  for (const [t, s] of [[ta, 'A'], [tbb, 'B'], [tc, 'C']] as [TableView, string][])
    labels.add(<Txt text={s} position={[(t.cellAt([0, 0]).x + t.cellAt([0, 1]).x) / 2, t.cellAt([0, 0]).y - cellH(t) / 2 - 36]} fontFamily={FONT.math} fontSize={FS.big} fill={T.sub} />);
  const fx = colC.x + 24, fy = colC.y + colC.h + 24;
  const lines = [FS.small, FS.body, FS.body].map((size, k) =>
    (<Txt text="" position={[fx, fy + 28 + k * 56]} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={size} fill={k ? T.frontier : T.sub} opacity={0} />) as Txt);
  labels.add(lines);
  F.put('stage', ta.root, tbb.root, tm.root, tc.root, labels, layer);
  yield* F.enter(ta.appear(), tbb.appear(), tm.appear(), tc.appear(), labels.opacity(1, DUR.travel));

  // ---- the motions
  const M: number[] = [];
  let lit: {tb: TableView; cell: Cell}[] = [];
  function* tidy(dur: number) {
    const old = lit;
    lit = [];
    yield* all(...lines.map(l => l.opacity(0, dur)), ...[ta, tbb, tm].map(t => t.setCell(old.filter(x => x.tb === t).map(x => x.cell), 'idle', dur)));
  }
  const write = (k: number, text: string, dur: number) => all(lines[k].text(text).opacity(0).opacity(1, dur));
  const localOf = (tb: TableView, p: Vector2) => p.sub(tb.root.position()).scale(1 / tb.k);
  /** Chips for a group of sources go to slots around `slot` (stacked), merge into one value, which stays there. */
  const slotsFor = (slot: Vector2, count: number, k: number) => Array.from({length: count}, (_, i) => slot.add(new Vector2(0, (i - (count - 1) / 2) * 44 * k)));

  function* product(e: Extract<SEvent, {t: 'product'}>) {
    const f = e.fast ? 0.4 : 1, q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    yield* tidy(q);
    const X: Cell = [e.i - 1, 0], kM = tm.k;
    const part = (ts: Term[], sym: boolean) => {
      const body = ts.map((t, i) => (i ? (t.sign < 0 ? ' − ' : ' + ') : '') + (sym ? name(t) : String(o.input[t.m === 'A' ? 'a' : 'b'][t.cell[0]][t.cell[1]]))).join('');
      return ts.length > 1 ? `(${body})` : body;
    };
    lit = [...e.left, ...e.right].map(t => ({tb: tables[t.m], cell: t.cell}));
    lit.push({tb: tm, cell: X});
    yield* all(...[ta, tbb].map(t => t.setCell(lit.filter(x => x.tb === t).map(x => x.cell), 'frontier', mv)), tm.setCell(X, 'current', mv),
               write(0, `M${e.i} = ${part(e.left, true)}${part(e.right, true)}`, q), write(1, `= ${part(e.left, false)} · ${part(e.right, false)}`, q));
    const chipOf = (t: Term) => {
      const v = t.sign * o.input[t.m === 'A' ? 'a' : 'b'][t.cell[0]][t.cell[1]];
      return chip(T, layer, signed(v), tables[t.m].cellAt(t.cell), FS.body * tables[t.m].k, T.frontier);
    };
    const L = e.left.map(chipOf), R = e.right.map(chipOf);
    const to = tm.cellAt(X), sl = to.add(new Vector2(-34 * kM, 0)), sr = to.add(new Vector2(34 * kM, 0));
    yield* flyAll([...L, ...R], [...slotsFor(sl, L.length, kM), ...slotsFor(sr, R.length, kM)], FS.min * kM, tr);
    yield* all(mergeInto(L, sl, signed(e.l), T.current, FS.min * kM, mv), mergeInto(R, sr, signed(e.r), T.current, FS.min * kM, mv));
    yield* write(2, `= ${paren(e.l)} · ${paren(e.r)} = ${signed(e.value)}`, q);
    yield* mergeInto([L[0], R[0]], to, signed(e.value), T.update, FS.body * kM, mv);
    put(tm, X, signed(e.value));
    L[0].remove();
    M[e.i] = e.value;
    yield* all(ring(tm.fx, localOf(tm, to), CELL_W / 2, T.update, mv), tm.setCell(X, 'final', q));
  }

  function* entry(e: Extract<SEvent, {t: 'entry'}>) {
    const f = e.fast ? 0.4 : 1, q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    yield* tidy(q);
    // the products stay settled; the ones used light up
    const used = e.terms.map(t => ({tb: tm, cell: [t.i - 1, 0] as Cell}));
    lit = used;
    const X = e.at, kC = tc.k;
    const nm = `C${X[0] + 1}${X[1] + 1}`;
    const sym = e.terms.map((t, i) => (i ? (t.sign < 0 ? ' − ' : ' + ') : t.sign < 0 ? '−' : '') + `M${t.i}`).join('');
    const parts = e.terms.map(t => t.sign * M[t.i]);
    const num = parts.map((v, i) => (i ? (v < 0 ? ' − ' : ' + ') + Math.abs(v) : signed(v))).join('');
    yield* all(tm.setCell(used.map(x => x.cell), 'frontier', mv), tc.setCell(X, 'current', mv),
               write(0, `${nm} = ${sym}`, q), write(1, `= ${num}`, q));
    const chips = parts.map((v, i) => chip(T, layer, signed(v), tm.cellAt([e.terms[i].i - 1, 0]), FS.body * tm.k, T.frontier));
    const to = tc.cellAt(X);
    const slots = chips.map((_, i) => to.add(new Vector2(chips.length > 2 ? (i % 2 ? 1 : -1) * 32 * kC : (i ? 1 : -1) * 32 * kC, chips.length > 2 ? (i < 2 ? -1 : 1) * 20 * kC : 0)));
    yield* flyAll(chips, slots, FS.min * kC, tr);
    yield* write(2, `= ${signed(e.value)}`, q);
    yield* mergeInto(chips, to, signed(e.value), T.update, FS.body * kC, mv);
    put(tc, X, signed(e.value));
    chips[0].remove();
    yield* all(ring(tc.fx, localOf(tc, to), CELL_W / 2, T.update, mv), tc.setCell(X, 'final', q));
  }

  // ---- narration
  const products = events.filter((e): e is Extract<SEvent, {t: 'product'}> => e.t === 'product');
  const entries = events.filter((e): e is Extract<SEvent, {t: 'entry'}> => e.t === 'entry');
  const done = events[events.length - 1] as Extract<SEvent, {t: 'done'}>;
  const sym = (ts: Term[]) => (ts.length > 1 ? '(' : '') + ts.map((t, i) => (i ? (t.sign < 0 ? ' − ' : ' + ') : '') + name(t)).join('') + (ts.length > 1 ? ')' : '');
  const val = (t: Term) => o.input[t.m === 'A' ? 'a' : 'b'][t.cell[0]][t.cell[1]];
  const sumText = (ts: Term[]) => ts.map((t, i) => (i ? (t.sign < 0 ? ' − ' : ' + ') : '') + val(t)).join('');
  const key = new Map<SEvent, string>([
    [events[0], 'Two 2×2 matrices. The definition of C = AB takes 8 multiplications; Strassen forms 7 products from sums of blocks.'],
    [products[0], `M1 = (A11 + A22)(B11 + B22): the sums ${sumText(products[0].left)} = ${products[0].l} and ${sumText(products[0].right)} = ${products[0].r} are formed first, then one product, ${products[0].value}.`],
    [products[2], `M3 = A11(B12 − B22): a factor may be a single block or a difference of blocks; here 1 · (6 − 8) = ${products[2].value}.`],
    [products[6], `All seven products: ${products.map(p => signed(p.value)).join(', ')}. Seven multiplications, the rest is additions.`],
    [entries[0], `C11 = M1 + M4 − M5 + M7: the four products fly into the entry with their signs, 65 + 8 − 24 − 30 = ${entries[0].value}.`],
    [entries[3], `C22 = M1 − M2 + M3 + M6 = ${entries[3].value}: the last entry, again a signed sum of four products.`],
    [done, `C = [${done.c.map(r => `[${r.join(', ')}]`).join(', ')}], what the definition gives (for example 1·5 + 2·7 = 19), with 7 multiplications instead of 8.`],
  ]);
  const sel = (e: SEvent) => key.get(e) ?? null;
  const beats: Beats<SEvent, {}> = {
    lines: {
      init: 'split $A$ and $B$',
      product: 'compute $M_1',
      entry: e => (e.at[0] === 0 ? '$C_{11}\\gets' : '$C_{21}\\gets'),
      done: 'assembled from its four blocks',
    },
    say: {
      init: () => 'Each matrix is split into four blocks (here numbers). Seven products M1 to M7 will give all of C.',
      product: e => (e.fast
        ? `M${e.i} = ${sym(e.left)}${sym(e.right)} = ${signed(e.l)} · ${signed(e.r)} = ${signed(e.value)}.`
        : `M${e.i}: the blocks ${[...e.left, ...e.right].map(name).join(', ')} are added or subtracted into two factors, ${signed(e.l)} and ${signed(e.r)}; their product is ${signed(e.value)}.`),
      entry: e => `C${e.at[0] + 1}${e.at[1] + 1} is the signed sum ${e.terms.map(t => (t.sign < 0 ? '−' : '+') + `M${t.i}`).join(' ').replace(/^\+/, '')}, which is ${signed(e.value)}.`,
      done: () => 'C is assembled from its four entries.',
    },
    key: {init: sel, product: sel, entry: sel, done: sel},
    slow: {product: e => !e.fast || key.has(e), entry: e => !e.fast || key.has(e), init: () => true, done: () => true},
  };

  yield* F.cap.say('Strassen: seven products of sums of blocks give the four blocks of C, instead of eight products.');
  const B = beatsOf(beats, F.code, F.cap, {});
  for (const e of events) {
    const title = ({init: 'Blocks', product: 'Product', entry: 'Entry', done: 'Done'} as const)[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    if (e.t === 'product') yield* product(e);
    else if (e.t === 'entry') yield* entry(e);
    else if (e.t === 'done') yield* all(tidy(DUR.quick), tm.setCell(Array.from({length: 7}, (_, i): Cell => [i, 0]), 'idle', DUR.move));
    else if (e.t === 'init') yield* all(ta.fill(o.input.a.map(r => r.map(String))), tbb.fill(o.input.b.map(r => r.map(String))));
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
