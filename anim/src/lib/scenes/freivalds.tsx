// Freivalds' check of C = AB on the 2×2 matrices of the note's figure: for each vector r in {0,1}^2 the columns r picks are added up
// (B r), then A(B r) is formed from that vector, and C r from r; the two results are compared. The values that make up each entry
// fly from the matrix into the vector. A column that r does not pick is dimmed; a pair that differs is dashed.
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
import {CELL_W, cellH, cells, chip, flyAll, mergeInto, put} from './matops';
import type {FEvent, Input} from '../../../scenes/fig-freivalds-1.algo.ts';

const vec = (x: number[]) => `(${x.join(', ')})`;

export function* freivaldsScene(view: View2D, o: {algorithm: Algorithm<Input, FEvent, unknown>; input: Input}) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  const {a, b, c} = o.input;
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36});
  const S = F.L.stage;
  const topH = 336;
  const col = (i: number, row: 0 | 1): Box => ({x: S.x + i * 272, y: row ? S.y + topH + 16 : S.y, w: 264, h: row ? S.h - topH - 16 : topH});
  const mat = (i: number) => new TableView(T, col(i, 0), {rows: 2, cols: 2, matrix: true});
  const vcol = (i: number) => new TableView(T, col(i, 1), {rows: 2, cols: 1, matrix: true});
  const tA = mat(0), tB = mat(1), tC = mat(2);
  const tally = new TableView(T, col(3, 0), {rows: 4, cols: 1, rowLabels: ['(0,0)', '(0,1)', '(1,0)', '(1,1)'], colLabels: ['answer'], cellW: 104, expr: false});
  const tR = vcol(0), tBr = vcol(1), tABr = vcol(2), tCr = vcol(3);
  const mats = {A: tA, B: tB, C: tC};
  const outs = {Br: tBr, ABr: tABr, Cr: tCr};
  const values = {A: a, B: b, C: c};

  const layer = (<Node />) as Node;
  const labels = (<Node opacity={0} />) as Node;
  const titleOf = (t: TableView, text: string, cols: number) =>
    <Txt text={text} position={[(t.cellAt([0, 0]).x + t.cellAt([0, cols - 1]).x) / 2, t.cellAt([0, 0]).y - cellH(t) / 2 - 40]}
         fontFamily={FONT.math} fontSize={FS.big} fill={T.sub} />;
  for (const [t, s, n] of [[tA, 'A', 2], [tB, 'B', 2], [tC, 'C', 2], [tR, 'r', 1], [tBr, 'Br', 1], [tABr, 'A(Br)', 1], [tCr, 'Cr', 1]] as [TableView, string, number][]) labels.add(titleOf(t, s, n));
  const yE = tR.cellAt([1, 0]).y + cellH(tR) / 2 + 36;
  const xE = S.x + S.w / 2;
  const expr = (<Txt text="" position={[xE, yE]} fontFamily={FONT.serif} fontSize={FS.label} fill={T.frontier} opacity={0} />) as Txt;
  const verdict = (<Txt text="" position={[xE, yE + 48]} fontFamily={FONT.serif} fontSize={FS.label} fill={T.final} opacity={0} />) as Txt;
  labels.add(expr);
  labels.add(verdict);
  F.put('stage', tA.root, tB.root, tC.root, tally.root, tR.root, tBr.root, tABr.root, tCr.root, labels, layer);
  yield* F.enter(...[tA, tB, tC, tally, tR, tBr, tABr, tCr].map(t => t.appear()), labels.opacity(1, DUR.travel));

  // ---- the motions
  let lit: {tb: TableView; cells: Cell[]}[] = [];
  const localOf = (tb: TableView, p: Vector2) => p.sub(tb.root.position()).scale(1 / tb.k);
  const col2 = (i: number): Cell => [i, 0];
  function* tidy(dur: number) {
    const old = lit;
    lit = [];
    yield* all(...old.map(x => x.tb.setCell(x.cells, 'idle', dur)));
  }

  function* matvec(e: Extract<FEvent, {t: 'matvec'}>) {
    const f = e.fast ? 0.4 : 1, q = DUR.quick * f, mv = DUR.move * f, tr = DUR.travel * f;
    const M = mats[e.m], out = outs[e.name], xin = e.name === 'ABr' ? tBr : tR;
    yield* tidy(q);
    const used = [0, 1].filter(j => e.x[j] !== 0), unused = [0, 1].filter(j => e.x[j] === 0);
    const mc = (js: number[]) => js.flatMap(j => [[0, j], [1, j]] as Cell[]);
    lit = [{tb: M, cells: cells(2, 2)}, {tb: xin, cells: [col2(0), col2(1)]}];
    const rows = [0, 1].map(i => `${[0, 1].map(j => `${values[e.m][i][j]}·${e.x[j]}`).join(' + ')}`);
    yield* all(M.setCell(mc(used), 'frontier', mv), M.setCell(mc(unused), 'dim', mv), xin.setCell(used.map(col2), 'frontier', mv), xin.setCell(unused.map(col2), 'dim', mv),
               out.setCell([col2(0), col2(1)], 'current', mv),
               expr.text(`(${rows.join(', ')}) = ${vec(e.out)}`).opacity(0).opacity(1, q));
    // the products of the columns r picks fly into the entry of their row
    const to = [0, 1].map(i => out.cellAt(col2(i)));
    const groups = [0, 1].map(i => used.map(j => chip(T, layer, String(e.terms[i][j]), M.cellAt([i, j]), FS.body * M.k, T.frontier)));
    const slot = (i: number, n: number, m: number) => to[i].add(new Vector2((n - (m - 1) / 2) * 56 * out.k * 0.7, 0));
    const all_ = groups.flat();
    if (all_.length) {
      yield* flyAll(all_, groups.flatMap((g, i) => g.map((_, n) => slot(i, n, g.length))), FS.min * out.k, tr);
      yield* all(...groups.map((g, i) => mergeInto(g, to[i], String(e.out[i]), T.update, FS.body * out.k, mv)));
      for (const g of groups) g[0].remove();
    }
    for (const i of [0, 1]) put(out, col2(i), String(e.out[i]));
    yield* all(...[0, 1].map(i => ring(out.fx, localOf(out, to[i]), CELL_W / 2, T.update, mv)), out.setCell([col2(0), col2(1)], 'final', q));
  }

  // ---- narration
  const compares = events.filter((e): e is Extract<FEvent, {t: 'compare'}> => e.t === 'compare');
  const matvecs = events.filter((e): e is Extract<FEvent, {t: 'matvec'}> => e.t === 'matvec');
  const done = events[events.length - 1] as Extract<FEvent, {t: 'done'}>;
  const firstMiss = compares.find(x => !x.equal)!;
  const lastMiss = [...compares].reverse().find(x => !x.equal)!;
  const key = new Map<FEvent, string>([
    [events[0], 'A, B and a wrong C: AB has 50 where C has 51. Freivalds multiplies by a vector r instead of forming AB.'],
    [matvecs.find(m => m.j === 2 && m.name === 'Br')!, `r = (0, 1) picks column 2 of B: B r = ${vec(matvecs.find(m => m.j === 2 && m.name === 'Br')!.out)}. A matrix–vector product costs n² multiplications.`],
    [compares[0], 'r = (0, 0) gives zeros on both sides: no information, the check passes.'],
    [firstMiss, `A(Br) = ${vec(firstMiss.left)} but Cr = ${vec(firstMiss.right)}: the second entries differ, so AB ≠ C is certain.`],
    [compares[2], 'r = (1, 0) does not look at column 2 of C, where the wrong entry sits: the vectors agree and the check passes.'],
    [done, `Two of the four vectors expose the error, exactly those with r₂ = 1: one trial misses it with probability ½.`],
  ]);
  if (lastMiss !== firstMiss) key.set(lastMiss, `r = (1, 1) exposes the error too: ${vec(lastMiss.left)} against ${vec(lastMiss.right)}.`);
  const sel = (e: FEvent) => key.get(e) ?? null;
  const picks = (r: number[]) => (r[0] + r[1] === 0 ? 'no column' : r[0] && r[1] ? 'both columns' : `column ${r[0] ? 1 : 2}`);
  const beats: Beats<FEvent, {}> = {
    lines: {
      init: 'for $j=1$ to $k$',
      trial: 'choose $r',
      matvec: 'if $A(Br)',
      compare: e => (e.equal ? 'if $A(Br)' : ['if $A(Br)', 'return "no"']),
      done: 'end for',
    },
    say: {
      init: () => 'Three 2×2 matrices. C should be AB but one entry is off by 1. The check tries vectors r in {0,1}² and never forms AB.',
      trial: e => `Trial ${e.j}: r = ${vec(e.r)}. It picks ${picks(e.r)}: a vector of 0s and 1s selects columns.`,
      matvec: e => {
        const what = {Br: `B r adds the columns of B that r picks`, ABr: `A (B r) multiplies A by the vector just found`, Cr: `C r adds the columns of C that r picks`}[e.name];
        return e.fast ? `${e.name === 'ABr' ? 'A(Br)' : e.name} = ${vec(e.out)}.` : `${what}: ${vec(e.out)}.`;
      },
      compare: e => (e.equal
        ? `A(Br) = ${vec(e.left)} and Cr = ${vec(e.right)} agree: this r does not expose the error, the loop would go on.`
        : `A(Br) = ${vec(e.left)} but Cr = ${vec(e.right)} differ: the check returns "no", and AB ≠ C is certain.`),
      done: e => `${e.exposing} of the ${e.of} vectors expose the error. A random r is one of them with probability ${e.exposing / e.of === 0.5 ? '1/2' : `${e.exposing}/${e.of}`}.`,
    },
    key: {init: sel, matvec: sel, compare: sel, done: sel},
    slow: {init: () => true, trial: e => e.j === 2, matvec: e => !e.fast || key.has(e), compare: e => key.has(e), done: () => true},
  };

  yield* F.cap.say('Instead of multiplying A and B, multiply by a vector r: A(Br) and Cr are both cheap, and equal when C = AB.');
  const B = beatsOf(beats, F.code, F.cap, {});
  for (const e of events) {
    const title = ({init: 'Matrices', trial: 'Vector r', matvec: 'Product', compare: 'Compare', done: 'Done'} as const)[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'init':
        yield* all(tA.fill(a.map(r => r.map(String))), tB.fill(b.map(r => r.map(String))), tC.fill(c.map(r => r.map(String))));
        break;
      case 'trial': {
        yield* all(tidy(DUR.quick), expr.opacity(0, DUR.quick), verdict.opacity(0, DUR.quick),
                   ...[tBr, tABr, tCr].map(t => t.setCell([col2(0), col2(1)], 'idle', DUR.quick)), tR.setCell([col2(0), col2(1)], 'idle', DUR.quick),
                   tally.setCell(col2(e.j - 1), 'current', DUR.move));
        for (const t of [tBr, tABr, tCr]) for (const i of [0, 1]) put(t, col2(i), '');
        yield* all(...[0, 1].map(i => tR.set(col2(i), String(e.r[i]), T.ink)));
        break;
      }
      case 'matvec':
        yield* matvec(e);
        break;
      case 'compare': {
        const same = [0, 1].map(i => e.left[i] === e.right[i]);
        yield* all(tidy(DUR.quick), expr.opacity(0, DUR.quick));
        yield* all(...[0, 1].flatMap(i => [tABr.setCell(col2(i), same[i] ? 'final' : 'reject', DUR.move), tCr.setCell(col2(i), same[i] ? 'final' : 'reject', DUR.move)]),
                   tally.set(col2(e.j - 1), e.equal ? 'yes' : 'no', e.equal ? T.ink : T.update), tally.setCell(col2(e.j - 1), e.equal ? 'idle' : 'final', DUR.move),
                   verdict.text(e.equal ? 'A(Br) = Cr: equal' : 'A(Br) ≠ Cr: answer no').fill(e.equal ? T.sub : T.final).opacity(0).opacity(1, DUR.move));
        break;
      }
      case 'done':
        yield* all(...[tR, tBr, tABr, tCr].map(t => t.setCell([col2(0), col2(1)], 'idle', DUR.move)), verdict.opacity(0, DUR.quick), expr.opacity(0, DUR.quick));
        break;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
