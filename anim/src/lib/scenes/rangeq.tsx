// Scene bodies of the range-query notes (notes/cs/range-queries): the Cartesian tree built by a stack (array under the tree,
// stack beside it), the Fenwick tree (blocks over the array, bits of the index), LCA by binary lifting (tree and table).
import {Line, Node, QuadBezier, Rect, Txt} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import {Vector2, all, waitFor, type ThreadGenerator} from '@motion-canvas/core';
import {type Algorithm, collect} from '../algo.ts';
import {beatsOf, type Beats, type PerEvent} from '../beats';
import {ArrayView} from '../families/array';
import {SeqView} from '../families/seq';
import {TreeView} from '../families/tree';
import {depths, type TreeShape} from '../families/tree-events.ts';
import {fly, ring, roll} from '../fx';
import {useFrame} from '../frame';
import {type Box, SPACE, UNIT, centre, snap} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DUR, EASE, arc} from '../motion.ts';
import {spot} from '../glow';
import {look, tint, type State} from '../states.ts';
import {FONT, FS, useTheme, type Theme} from '../theme';
import {face} from '../widgets';
import {numbered} from './hash';
import type {CartEvent} from '../../../scenes/fig-cartesian-trees-2.algo.ts';

/* ------------------------------------------------------------------ */
/* A tree whose nodes stand above their array slots                     */
/* ------------------------------------------------------------------ */

/**
 * A binary tree drawn over an array: a node's x is the x of its slot (`col`), its y its depth. A shape may hold nodes that no
 * link from the root reaches (a new node that has taken a subtree but is not yet hung anywhere): such a node stands at the level
 * of the child it holds.
 */
class ColumnTree extends TreeView {
  private readonly area: Box;
  constructor(T: Theme, box: Box, private readonly col: (id: string) => number, private readonly levels: number) {
    super(T, box);
    this.area = box;
  }
  place(s: TreeShape): Record<string, [number, number]> {
    const d = depths(s);
    for (const id of Object.keys(s.nodes)) {
      if (d[id] !== undefined) continue;
      const c = s.nodes[id].children.find((x): x is string => !!x && d[x] !== undefined);
      if (c) d[id] = d[c];
    }
    const [, cy] = centre(this.area);
    const dy = Math.min(UNIT.level * 1.25, (this.area.h - 2 * (this.r + SPACE.l)) / (this.levels - 1));
    const out: Record<string, [number, number]> = {};
    for (const id of Object.keys(s.nodes)) out[id] = [this.col(id), snap(cy + (d[id] - (this.levels - 1) / 2) * dy)];
    return out;
  }
}

/* ------------------------------------------------------------------ */
/* Cartesian tree by a stack                                            */
/* ------------------------------------------------------------------ */

export interface CartSceneOptions {
  algorithm: Algorithm<{A: number[]}, CartEvent, unknown>;
  input: {A: number[]};
  intro: string;
  beats: (events: CartEvent[]) => Beats<CartEvent, {}>;
}

const nid = (i: number) => `n${i}`;
const slotOfId = (id: string) => Number(id.slice(1));

export function* cartScene(view: View2D, o: CartSceneOptions) {
  const T = useTheme();
  resetMarks();
  const {A} = o.input;
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 176, side: 264, speed: 0.6});
  const S = F.L.stage, side = F.L.stage2!, aux = F.L.aux!;
  const arr = new ArrayView(T, A, {...aux, w: S.w}, {indices: 0, room: {above: 8, below: 8}, maxTier: 1.25});
  const levels = Math.max(...events.flatMap(e => (e.t === 'right' ? [Math.max(...Object.values(depths(e.tree))) + 1] : [])));
  const tree = new ColumnTree(T, S, id => arr.at(slotOfId(id)).x, levels);
  // the stack column: the view sizes itself for a wider box, centred on the column
  const stk = new SeqView(T, {...side, x: side.x + side.w / 2 - 164, w: 328}, {dir: 'up', cap: 4, maxTier: 1});
  const label = (<Txt text="S" fontFamily={FONT.math} fontSize={FS.big} fill={T.sub} opacity={0} />) as Txt;
  label.position([side.x + side.w / 2 - 80, side.y + 40]);
  F.put('stage', tree.root).put('aux', arr.root).put('stage2', stk.root, label);

  yield* F.enter(all(arr.appear(), stk.appear(), label.opacity(1, DUR.move)));
  yield* F.cap.say(o.intro);

  const B = beatsOf(o.beats(events), F.code, F.cap, {}, SAY(A) as PerEvent<CartEvent, {}, string>);
  const onStack: number[] = [];
  const title = (e: CartEvent) => ({init: 'Start', next: 'Next', test: 'Test', pop: 'Pop', left: 'Left child', right: 'Right child', push: 'Push', done: 'Done'})[e.t];
  for (const e of events) {
    B.step(e, title(e));
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'next':
        yield* arr.setCell(e.i, 'current');
        break;
      case 'test':
        if (e.top !== null) {
          yield* arr.compare(e.top, e.i);
          yield* all(arr.compare(e.top, e.i, e.larger), stk.peek('back') as unknown as ThreadGenerator);
          if (!e.larger) yield* all(arr.setCell(e.top, 'frontier'), arr.setCell(e.i, 'current'));
        }
        break;
      case 'pop':
        onStack.pop();
        yield* all(stk.pop('back') as unknown as ThreadGenerator, tree.name('last', nid(e.j)), tree.setNode(nid(e.j), 'update'), arr.setCell(e.j, 'update'), arr.setCell(e.i, 'current'));
        yield* all(tree.setNode(nid(e.j), 'idle'), arr.setCell(e.j, 'idle'));
        break;
      case 'left':
        if (e.last !== null) {
          yield* tree.show(e.tree, undefined, {from: arr.at(e.i)});
          yield* all(tree.setNode(nid(e.i), 'current'), ring(tree.fx, tree.pos(nid(e.i)), tree.r, T.current));
        }
        break;
      case 'right': {
        const fresh = !tree.has(nid(e.i));
        yield* tree.show(e.tree, undefined, fresh ? {from: arr.at(e.i)} : {});
        yield* all(tree.setNode(nid(e.i), 'current'), tree.name('last', null), ring(tree.fx, tree.pos(nid(e.i)), tree.r, T.update));
        break;
      }
      case 'push':
        onStack.push(e.i);
        yield* all(stk.push('back', A[e.i]), tree.setNode(nid(e.i), 'frontier'), arr.setCell(e.i, 'frontier'));
        break;
      case 'done':
        yield* all(...A.map((_, i) => tree.setNode(nid(i), 'final')), arr.setCell(A.map((_, i) => i), 'final'));
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title(e)) ? DUR.key : DUR.quick);
  }
}

const SAY = (A: number[]): PerEvent<CartEvent, {}, string> => ({
  init: () => 'S is empty. It will hold the right spine of the tree: the root at the bottom, the last position on top.',
  next: e => `i = ${e.i}: the value ${A[e.i]} comes in, last is nil.`,
  test: e => (e.top === null ? 'S is empty: nothing left to pop.'
    : e.larger ? `The top is ${A[e.top]} and ${A[e.top]} > ${A[e.i]}: it cannot stay above the new value.`
      : `The top is ${A[e.top]} and ${A[e.top]} ≤ ${A[e.i]}: it stays, popping stops.`),
  pop: e => `Pop ${A[e.j]} (position ${e.j}): last = ${A[e.j]}, with its whole subtree.`,
  left: e => (e.last === null ? `last is nil: ${A[e.i]} has no left child.`
    : `left[${e.i}] = last: the popped subtree of ${A[e.last]} hangs on the left of the new node ${A[e.i]}.`),
  right: e => (e.top === null ? `S is empty: ${A[e.i]} is the root.`
    : `right[${A[e.top]}] = ${A[e.i]}: the new node takes the place of the old right child of ${A[e.top]}.`),
  push: e => `Push position ${e.i}: the right spine now ends at ${A[e.i]}.`,
  done: e => `The bottom of S, ${A[e.root]}, is the root.`,
});

/* ------------------------------------------------------------------ */
/* Fenwick tree: blocks over the array, the bits of the index           */
/* ------------------------------------------------------------------ */

import type {FenEvent} from '../../../scenes/fig-fenwick-trees-2.algo.ts';
import {Pointers} from '../widgets';

interface Bar {
  g: Node;
  box: Rect;
  val: Txt;
  state: State;
  value: number;
  lo: number; // first slot covered (0-based)
  hi: number;
}

function* paintBar(T: Theme, b: Bar, s: State, dur: number = DUR.quick) {
  const L = look(T, s);
  b.state = s;
  b.box.lineDash(L.dash);
  yield* all(b.box.stroke(L.stroke, dur), b.box.fill(L.fill, dur), b.box.lineWidth(L.width, dur), spot(b.g, L.glow, L.stroke, T, dur), b.val.fill(L.ink, dur));
}

/** The index in binary, five digits, the lowest set bit marked; under it the running expression. */
class BitsPanel {
  readonly root: Node;
  private readonly digits: Txt[] = [];
  private readonly cells: Rect[] = [];
  private readonly dec: Txt;
  readonly low: Txt;
  readonly expr: Txt;
  private cur = 0;
  constructor(private readonly T: Theme, box: Box) {
    const [cx, cy] = centre(box);
    this.root = (<Node position={[cx, cy]} opacity={0} />) as Node;
    const x0 = -380;
    this.root.add(<Txt text="i =" x={x0 - 50} y={-36} offset={[1, 0]} fontFamily={FONT.math} fontSize={FS.big} fill={T.sub} />);
    for (let k = 0; k < 5; k++) {
      const L = look(T, 'idle');
      const c = (<Rect x={x0 + k * 72} y={-36} width={64} height={64} radius={10} fill={L.fill} stroke={L.stroke} lineWidth={L.width} />) as Rect;
      const t = (<Txt text="0" x={x0 + k * 72} y={-36} fontFamily={FONT.mono} fontSize={FS.body} fill={T.ink} />) as Txt;
      this.cells.push(c);
      this.digits.push(t);
      this.root.add([c, t]);
    }
    this.dec = (<Txt text="= 0" x={x0 + 4 * 72 + 56} y={-36} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
    this.low = (<Txt text="" x={200} y={-36} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
    this.expr = (<Txt text="" x={-520} y={40} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
    this.root.add([this.dec, this.low, this.expr]);
  }
  private bits(i: number) {
    return i.toString(2).padStart(5, '0');
  }
  /** Show i at once (the first time). */
  init(i: number) {
    this.cur = i;
    this.bits(i).split('').forEach((d, k) => this.digits[k].text(d));
    this.dec.text(`= ${i}`);
  }
  /** The digits that differ roll to the new value. */
  *set(i: number) {
    const a = this.bits(this.cur), b = this.bits(i);
    this.cur = i;
    yield* all(...[...b].map((d, k) => (d === a[k] ? undefined : roll(this.digits[k], d, undefined, DUR.move))), roll(this.dec, `= ${i}`, undefined, DUR.move));
  }
  /** Mark the lowest set bit of the current index (none: clear). */
  *mark(on: boolean) {
    const i = this.cur, b = i ? Math.log2(i & -i) : -1;
    yield* all(...this.cells.map((c, k) => {
      const hot = on && 4 - k === b, L = look(this.T, hot ? 'update' : 'idle');
      return all(c.stroke(L.stroke, DUR.quick), c.fill(L.fill, DUR.quick), c.lineWidth(L.width, DUR.quick));
    }), roll(this.low, on && i ? `low(i) = ${i & -i}` : '', undefined, DUR.quick));
  }
  /** Flash the digits that changed with a ring. */
  *flash(fx: Node, kk: number[]) {
    yield* all(...kk.map(k => ring(fx, new Vector2(this.root.position().x - 380 + k * 72, this.root.position().y - 36), 32, this.T.update, DUR.move)));
  }
}

const expr = (terms: number[]) => terms.map((x, k) => (k ? (x < 0 ? ` − ${-x}` : ` + ${x}`) : String(x).replace('-', '−'))).join('');

export interface FenSceneOptions {
  algorithm: Algorithm<{a: number[]; q: number; at: number; delta: number}, FenEvent, unknown>;
  input: {a: number[]; q: number; at: number; delta: number};
  intro: string;
  beats: (events: FenEvent[]) => Beats<FenEvent, {}>;
}

export function* fenScene(view: View2D, o: FenSceneOptions) {
  const T = useTheme();
  resetMarks();
  const {a} = o.input;
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 152, speed: 0.6});
  numbered(F.code);
  const S = F.L.stage, aux = F.L.aux!;
  const H = 300;
  const arr = new ArrayView(T, a, {x: S.x, w: S.w, y: S.y + S.h - H, h: H}, {indices: 1, room: {above: 0, below: 80}, maxTier: 1.5});
  const pitch = arr.at(1).x - arr.at(0).x, rowY = arr.at(0).y, ch = arr.ch * arr.k;
  const bits = new BitsPanel(T, aux);
  const ptr = new Pointers(T).add('i', T.current);
  const layer = (<Node />) as Node;
  const BH = 56, GAP = 8;
  const bars = new Map<number, Bar>();
  const bt = events[0] as Extract<FenEvent, {t: 'build'}>;
  for (let i = 1; i <= a.length; i++) {
    const low = i & -i, lvl = Math.log2(low);
    const x = (arr.at(i - low).x + arr.at(i - 1).x) / 2, w = low * pitch - GAP;
    const y = rowY - ch / 2 - GAP - BH / 2 - lvl * (BH + GAP);
    const L = look(T, 'idle');
    const box = (<Rect width={w} height={BH} radius={10} fill={L.fill} stroke={L.stroke} lineWidth={L.width} />) as Rect;
    const val = (<Txt text={`T[${i}]=${bt.T[i - 1]}`.replace('-', '−')} fontFamily={FONT.serif} fontSize={FS.small} fill={L.ink} />) as Txt;
    const g = (<Node position={[x, y]} opacity={0}>{box}{val}</Node>) as Node;
    layer.add(g);
    bars.set(i, {g, box, val, state: 'idle', value: bt.T[i - 1], lo: i - low, hi: i - 1});
  }
  F.put('stage', arr.root, layer).put('aux', bits.root);
  F.root.add(ptr.root);
  const slotX = (i: number) => (i <= 0 ? arr.below(0).addX(-pitch) : i > a.length ? arr.below(a.length - 1).addX(pitch) : arr.below(i - 1));
  const cells = (b: Bar) => [...Array(b.hi - b.lo + 1).keys()].map(k => b.lo + k);

  yield* F.enter(arr.appear());
  yield* all(...[...bars.values()].map((b, k) => b.g.opacity(1, DUR.move)));
  yield* F.cap.say(o.intro);

  const B = beatsOf(o.beats(events), F.code, F.cap, {}, SAY_FEN(o.input) as PerEvent<FenEvent, {}, string>);
  const title = (e: FenEvent) => ({build: 'Start', call: 'Call', init: 'Sum', test: 'Test', take: 'Add a block', bump: 'Update a block', return: 'Return', done: 'Done'})[e.t];
  const terms: number[] = [];
  let first = true;
  for (const e of events) {
    B.step(e, title(e));
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'call':
        bits.init(e.i);
        yield* all(bits.root.opacity(1, DUR.move), ptr.to('i', slotX(e.i), 'i'));
        if (e.op === 'add') {
          yield* all(...[...bars.values()].map(b => paintBar(T, b, 'idle')), arr.setCell(a.map((_, k) => k), 'idle'));
          bits.expr.text('');
          yield* all(roll(bits.expr, `δ = ${e.delta}`, undefined, DUR.move), arr.write(e.i - 1, a[e.i - 1] + e.delta!, undefined, T.update));
        }
        first = false;
        break;
      case 'init':
        yield* roll(bits.expr, 's = 0', undefined, DUR.move);
        break;
      case 'test':
        yield* ring(arr.fx, slotX(e.i).sub(arr.root.position()).scale(1 / arr.k).addY(-30), 30, e.go ? T.frontier : T.reject, DUR.move);
        break;
      case 'take': {
        const b = bars.get(e.i)!;
        terms.push(e.value);
        yield* all(bits.mark(true), paintBar(T, b, 'current'), arr.setCell(cells(b), 'current'));
        yield* all(fly(F.root, String(e.value).replace('-', '−'), b.g.position().addY(17), new Vector2(aux.x + aux.w / 2 - 300, aux.y + aux.h / 2 + 40), {font: FONT.serif, size: FS.body, color: T.update}, DUR.travel),
                   roll(bits.expr, `s = ${expr(terms)}`, undefined, DUR.travel));
        const lowDigit = 4 - Math.log2(e.low);
        yield* all(bits.set(e.next), bits.flash(F.root, [lowDigit]), ptr.to('i', slotX(e.next), 'i'), paintBar(T, b, 'final'), arr.setCell(cells(b), 'final'), bits.mark(false));
        break;
      }
      case 'return':
        yield* all(roll(bits.expr, `s = ${expr(terms)} = ${e.s}`, T.final, DUR.travel), ptr.hide('i'));
        break;
      case 'bump': {
        const b = bars.get(e.i)!;
        yield* all(bits.mark(true), paintBar(T, b, 'current'));
        yield* all(fly(F.root, `+${o.input.delta}`, new Vector2(aux.x + aux.w / 2 - 440, aux.y + aux.h / 2 + 40), b.g.position().addY(17), {font: FONT.serif, size: FS.body, color: T.update}, DUR.travel),
                   roll(bits.expr, `T[${e.i}] = ${e.old} + ${o.input.delta} = ${e.value}`, undefined, DUR.travel));
        yield* all(roll(b.val, `T[${e.i}]=${e.value}`.replace('-', '−'), undefined, DUR.move), ring(F.root, b.g.position(), 50, T.update, DUR.move));
        yield* all(bits.set(e.next), bits.flash(F.root, [4 - Math.log2(e.low)]), ptr.to('i', slotX(e.next), 'i'), paintBar(T, b, 'update'), bits.mark(false));
        break;
      }
      case 'done':
        yield* all(ptr.hide('i'));
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title(e)) ? DUR.key : DUR.quick);
  }
  void first;
}

const SAY_FEN = (inp: {q: number; delta: number}): PerEvent<FenEvent, {}, string> => ({
  build: () => 'The array a and its Fenwick tree T: the bar T[i] covers the block of low(i) entries that ends at i.',
  call: e => (e.op === 'prefix' ? `prefix(${e.i}): i starts at ${e.i}, in binary ${e.i.toString(2)}.`
    : `add(${e.i}, ${e.delta}): a${e.i} grows by ${e.delta}, so every block that contains position ${e.i} must grow too.`),
  init: () => 's starts at 0.',
  test: e => (e.op === 'prefix' ? (e.go ? `i = ${e.i} > 0: take the next block.` : 'i = 0: the blocks taken tile the prefix, stop.')
    : e.go ? `i = ${e.i} ≤ n: this block contains the changed entry.` : `i = ${e.i} is past n: stop.`),
  take: e => `The lowest set bit of ${e.i} is ${e.low}: add T[${e.i}] = ${e.value}. Clearing that bit gives i = ${e.next}.`,
  bump: e => `Add δ to T[${e.i}]: ${e.old} becomes ${e.value}. Adding the lowest set bit, ${e.low}, gives i = ${e.next}.`,
  return: e => `prefix(${inp.q}) = ${e.s}.`,
  done: () => 'T[3], T[4] and T[8] changed: exactly the blocks that contain position 3.',
});

/* ------------------------------------------------------------------ */
/* LCA by binary lifting: the tree, two tokens, the lifting table       */
/* ------------------------------------------------------------------ */

import type {LcaEvent} from '../../../scenes/fig-lowest-common-ancestor-2.algo.ts';
import {tidy} from '../families/tree-events.ts';

/** A tree of any branching: leaves side by side, parents centred over their children. */
class SpreadTree extends TreeView {
  private readonly area: Box;
  constructor(T: Theme, box: Box) {
    super(T, box, {radius: 44});
    this.area = box;
  }
  place(s: TreeShape): Record<string, [number, number]> {
    const u = tidy(s, {binary: false});
    const xs = Object.values(u).map(p => p[0]), ys = Object.values(u).map(p => p[1]);
    const [x0, x1, y1] = [Math.min(...xs), Math.max(...xs), Math.max(...ys)];
    const padL = 170, padR = 150, padY = this.r + SPACE.l;
    const sx = Math.min(2 * UNIT.cell, (this.area.w - padL - padR) / (x1 - x0)), sy = Math.min(UNIT.level * 1.25, (this.area.h - 2 * padY) / y1);
    const [cx, cy] = centre(this.area);
    const out: Record<string, [number, number]> = {};
    for (const [id, [x, y]] of Object.entries(u)) out[id] = [snap(this.area.x + padL + (x - x0) * sx), snap(cy + (y - y1 / 2) * sy)];
    return out;
  }
}

/** The table: a row per vertex, its depth and A[v][0..K-1]; cells light up when a test reads them. */
class LiftTable {
  readonly root: Node;
  private readonly cell = new Map<string, {box: Rect; txt: Txt}>();
  private readonly lit = new Set<string>();
  constructor(private readonly T: Theme, box: Box, table: number[][], depth: number[]) {
    const K = table[0].length, n = table.length;
    const cw = [60, 60, ...Array(K).fill(84)] as number[];
    const W = cw.reduce((x, y) => x + y, 0), rh = Math.min(60, Math.floor((box.h - 8) / (n + 1)));
    if (W > box.w) throw new Error('table does not fit');
    const [cx, cy] = centre(box);
    this.root = (<Node position={[cx - W / 2, cy - (rh * (n + 1)) / 2]} opacity={0} />) as Node;
    const heads = ['v', 'd', ...Array.from({length: K}, (_, k) => `k=${k}`)];
    const xs = cw.map((_, c) => cw.slice(0, c).reduce((x, y) => x + y, 0) + cw[c] / 2);
    heads.forEach((h, c) => this.root.add(<Txt text={h} x={xs[c]} y={rh / 2} fontFamily={c ? FONT.serif : FONT.math} fontSize={FS.min} fill={T.sub} />));
    this.root.add(<Line points={[[0, rh], [W, rh]]} stroke={T.faint} lineWidth={2.5} />);
    for (let v = 1; v <= n; v++) {
      const vals = [v, depth[v - 1], ...table[v - 1]];
      vals.forEach((x, c) => {
        const L = look(T, 'idle');
        const box = (<Rect x={xs[c]} y={rh * v + rh / 2} width={cw[c] - 8} height={rh - 8} radius={8} fill={tint(T.bg, 0)} stroke={tint(T.bg, 0)} lineWidth={0} />) as Rect;
        const txt = (<Txt text={String(x)} x={xs[c]} y={rh * v + rh / 2} fontFamily={c ? FONT.serif : FONT.math} fontSize={FS.body} fill={c ? L.ink : T.sub} />) as Txt;
        this.cell.set(`${v},${c}`, {box, txt});
        this.root.add([box, txt]);
      });
    }
  }
  /** Columns: 1 is the depth, 2 + k is A[v][k]. Light the given cells in a state, and clear all others. */
  *light(cells: [number, number][], s: State = 'frontier') {
    const want = new Map(cells.map(([v, c]) => [`${v},${c}`, s]));
    const anims: ThreadGenerator[] = [];
    for (const [key, c] of this.cell) {
      const st = want.get(key);
      if (!st && !this.lit.has(key)) continue;
      const L = look(this.T, st ?? 'idle');
      anims.push(all(c.box.stroke(st ? L.stroke : tint(this.T.bg, 0), DUR.quick), c.box.fill(st ? L.fill : tint(this.T.bg, 0), DUR.quick),
                     c.box.lineWidth(st ? L.width : 0, DUR.quick)) as ThreadGenerator);
      c.box.lineDash(st ? L.dash : []);
    }
    this.lit.clear();
    for (const k of want.keys()) this.lit.add(k);
    yield* all(...anims);
  }
  pos(v: number, c: number) {
    return this.cell.get(`${v},${c}`)!.txt.absolutePosition();
  }
}

export interface LcaSceneOptions {
  algorithm: Algorithm<{parent: number[]; queries: [number, number][]}, LcaEvent, unknown>;
  input: {parent: number[]; queries: [number, number][]};
  intro: string;
  beats: (events: LcaEvent[]) => Beats<LcaEvent, {}>;
}

export function* lcaScene(view: View2D, o: LcaSceneOptions) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(o.algorithm.run(o.input));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 72, side: 384, speed: 0.6});
  numbered(F.code);
  const S = F.L.stage, side = F.L.stage2!, strip = F.L.aux!;
  const bt = events[0] as Extract<LcaEvent, {t: 'build'}>;
  const tree = new SpreadTree(T, S);
  const table = new LiftTable(T, side, bt.table, bt.depth);
  const arcs = (<Node />) as Node;
  const band = (<Rect position={centre(strip)} width={strip.w} height={strip.h} radius={12} stroke={T.faint} lineWidth={2.5} opacity={0} />) as Rect;
  const status = (<Txt text="Queries: lca(10, 5) and lca(10, 9)" position={[strip.x + 40, strip.y + strip.h / 2]} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />) as Txt;
  F.put('stage', tree.root, arcs).put('stage2', table.root).put('aux', band, status);

  const vid = (v: number) => `v${v}`;
  const token = (name: string) => {
    const t = (<Txt text={name} fontFamily={FONT.math} fontStyle="italic" fontSize={FS.label} fill={T.update} />) as Txt;
    const r = (<Rect layout padding={[0, 14]} radius={20} fill={T.bg} stroke={T.update} lineWidth={3} opacity={0}>{t}</Rect>) as Rect;
    tree.fx.add(r);
    return r;
  };
  const tok = {u: token('u'), v: token('v')};
  const home = (who: 'u' | 'v', id: string) => tree.pos(id).add(new Vector2(-(tree.r + 40), who === 'u' ? -28 : 28));
  const at: {u: number; v: number} = {u: 0, v: 0};
  let qp = '';
  const state = (a: number, b: number) =>
    all(...bt.depth.map((_, k) => (tree.has(vid(k + 1)) ? tree.setNode(vid(k + 1), k + 1 === a || k + 1 === b ? 'current' : 'idle') : undefined)));
  /** Tokens (and the nodes they stand on) go to u and v; with an arc and its label when `k` is given. */
  const moveTo = (u: number, v: number, k?: number) => {
    const g: ThreadGenerator[] = [];
    for (const [who, to] of [['u', u], ['v', v]] as ['u' | 'v', number][]) {
      const from = at[who];
      if (from === to) continue;
      const a = tree.pos(vid(from)), b = tree.pos(vid(to));
      const side = who === 'u' ? -1 : 1, mid = a.add(b).scale(0.5), d = b.sub(a);
      const ctl0 = mid.add(new Vector2(-d.y, d.x).normalized.scale(side * Math.min(130, d.magnitude * 0.45 + 30)));
      const ctl = new Vector2(Math.max(S.x + 90, Math.min(S.x + S.w - 40, ctl0.x)), ctl0.y);
      const curve = (<QuadBezier p0={a} p1={ctl} p2={b} stroke={T.update} lineWidth={5} endArrow arrowSize={14} lineDash={who === 'v' ? [14, 10] : []} end={0} />) as QuadBezier;
      arcs.add(curve);
      if (k !== undefined) {
        const lab = (<Txt text={`k=${k}`} position={mid.add(ctl.sub(mid).scale(0.5)).add(new Vector2(side * 48, 0))} fontFamily={FONT.serif} fontSize={FS.min} fill={T.update} opacity={0} />) as Txt;
        arcs.add(lab);
        g.push(lab.opacity(1, DUR.move));
      }
      g.push(curve.end(1, DUR.travel, EASE.move), arc(tok[who].position(), home(who, vid(to)), p => tok[who].position(p), DUR.travel));
    }
    at.u = u;
    at.v = v;
    g.push(roll(status, `${qp}u = ${u}   v = ${v}`, undefined, DUR.move));
    return all(...g, state(u, v));
  };

  yield* F.enter(tree.build(bt.tree));
  yield* all(table.root.opacity(1, DUR.move), band.opacity(1, DUR.move));
  yield* F.cap.say(o.intro);

  const B = beatsOf(o.beats(events), F.code, F.cap, {}, SAY_LCA(bt.depth) as PerEvent<LcaEvent, {}, string>);
  const title = (e: LcaEvent) => ({build: 'Start', query: 'Query', depths: 'Depths', lift: 'Lift', same: 'Same vertex', down: 'Both together', answer: 'Answer', done: 'Done'})[e.t];
  for (const e of events) {
    B.step(e, title(e));
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'query': {
        yield* all(...[...arcs.children()].map(c => (c as Node).opacity(0, DUR.quick)));
        for (const c of [...arcs.children()]) c.remove();
        for (const who of ['u', 'v'] as const) {
          tok[who].position(home(who, vid(who === 'u' ? e.u : e.v)));
        }
        at.u = e.u;
        at.v = e.v;
        qp = `lca(${e.u}, ${e.v}):   `;
        yield* all(roll(status, `${qp}u = ${e.u}   v = ${e.v}`, undefined, DUR.move), state(e.u, e.v), tok.u.opacity(1, DUR.move), tok.v.opacity(1, DUR.move), table.light([]));
        break;
      }
      case 'depths':
        if (e.swap) {
          const [pu, pv] = [at.u, at.v];
          at.u = pv;
          at.v = pu;
          yield* all(roll(status, `${qp}u = ${e.u}   v = ${e.v}`, undefined, DUR.move), arc(tok.u.position(), home('u', vid(pv)), p => tok.u.position(p), DUR.travel), arc(tok.v.position(), home('v', vid(pu)), p => tok.v.position(p), DUR.travel));
        }
        yield* table.light([[e.u, 1], [e.v, 1]]);
        break;
      case 'lift':
        if (e.ok) {
          yield* table.light([[e.u, 1], [e.v, 1], [e.u, 2 + e.k]], 'update');
          yield* all(moveTo(e.to, at.v, e.k), table.light([[e.to, 1], [e.v, 1]], 'frontier'));
        } else yield* table.light([[e.u, 1], [e.v, 1]], 'reject');
        break;
      case 'same':
        yield* table.light([]);
        if (e.eq) yield* ring(tree.fx, tree.pos(vid(e.u)), tree.r, T.final);
        break;
      case 'down':
        if (e.differ) {
          yield* table.light([[e.u, 2 + e.k], [e.v, 2 + e.k]], 'update');
          yield* moveTo(e.to[0], e.to[1], e.k);
        } else yield* table.light([[e.u, 2 + e.k], [e.v, 2 + e.k]], 'reject');
        break;
      case 'answer':
        yield* all(table.light([]), tree.setNode(vid(e.lca), 'final'), ring(tree.fx, tree.pos(vid(e.lca)), tree.r, T.final));
        break;
      case 'done':
        yield* all(tok.u.opacity(0, DUR.move), tok.v.opacity(0, DUR.move));
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, title(e)) ? DUR.key : DUR.quick);
  }
}

const SAY_LCA = (d: number[]): PerEvent<LcaEvent, {}, string> => ({
  build: () => 'The tree and its lifting table: column k holds the ancestor at distance 2^k, and the root is its own ancestor.',
  query: e => `lca(${e.u}, ${e.v}): the tokens u and v start on ${e.u} and ${e.v}.`,
  depths: e => (e.swap ? `The first vertex is shallower, so u and v swap: u = ${e.u} is the deeper one.`
    : `d(${e.u}) = ${d[e.u - 1]}, d(${e.v}) = ${d[e.v - 1]}: u is at least as deep as v, no swap.`),
  lift: e => (e.ok ? `d(u) − 2^${e.k} = ${d[e.u - 1] - 2 ** e.k} ≥ d(v) = ${d[e.v - 1]}: u jumps up to A[${e.u}][${e.k}] = ${e.to}.`
    : `d(u) − 2^${e.k} = ${d[e.u - 1] - 2 ** e.k} < d(v) = ${d[e.v - 1]}: that jump would overshoot.`),
  same: e => (e.eq ? 'u = v: the shallower vertex is an ancestor of the other, so it is the answer.' : `u = ${e.u} and v = ${e.v} stand level but are different vertices.`),
  down: e => {
    const a = (v: number, k: number) => `A[${v}][${e.k}]`;
    return e.differ ? `${a(e.u, e.k)} ≠ ${a(e.v, e.k)}: both jump, to ${e.to[0]} and ${e.to[1]}, still below the answer.`
      : `${a(e.u, e.k)} = ${a(e.v, e.k)}: that jump lands on a common ancestor, so both stay.`;
  },
  answer: e => (e.viaParent ? `u and v are now two children of one vertex: lca = p(${e.u}) = ${e.lca}.` : `lca = ${e.lca}.`),
  done: () => 'Both queries answered from the same table.',
});
