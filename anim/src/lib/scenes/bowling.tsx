// Bowling on the pins 3, -2, 4, 4, -1, 2: the table B(i) filled from the last pin (each cell the largest of three
// candidates: skip the pin, hit it alone, hit it with the next pin), and under it the subproblem DAG whose edges are
// those candidates: a cell's edges are drawn when it is computed, the best throws are the heaviest path back from B(0).
import {Circle, Line, Node, QuadBezier, Txt, type View2D} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import type {TableEvent} from '../families/table-events.ts';
import type {TableCtx} from '../families/table-play';
import {type Box, centre} from '../layouts.ts';
import {mark, resetMarks} from '../marks';
import {DUR, EASE} from '../motion';
import {look, tint} from '../states.ts';
import {FONT, FS, useTheme, type Theme} from '../theme';
import {CandTable} from './interval';
import {valuesOf} from './dp';
import algorithm, {example} from '../../../scenes/fig-bowling-1.algo.ts';

const R = 38;

/** The subproblem DAG: nodes B0..Bn in a row, a straight edge i -> i+1 (pin i alone) and an arc i -> i+2 (two pins). */
class BowlDag {
  readonly root = (<Node />) as Node;
  private readonly nodes: Circle[] = [];
  private readonly straight: Line[] = [];
  private readonly arcs: QuadBezier[] = [];
  private readonly labels: Txt[] = [];
  private readonly pts: Vector2[] = [];

  constructor(private readonly T: Theme, box: Box, private readonly v: number[]) {
    const n = v.length;
    const [cx, cy] = centre(box);
    const step = Math.min(150, (box.w - 2 * R - 24) / n);
    const y = cy + 56;
    for (let i = 0; i <= n; i++) this.pts.push(new Vector2(cx + (i - n / 2) * step, y));
    const L = look(T, 'idle');
    this.root.opacity(0);
    for (let i = 0; i <= n; i++) {
      const c = (<Circle position={this.pts[i]} size={2 * R} fill={L.fill} stroke={L.stroke} lineWidth={L.width} />) as Circle;
      c.add(<Txt text={`B${i}`} fontFamily={FONT.serif} fontSize={FS.min} fill={T.ink} />);
      this.nodes.push(c);
    }
    const edgeCol = T.frontier;
    const lab = (text: string, p: Vector2) => {
      const t = (<Txt text={text} position={p} fontFamily={FONT.serif} fontSize={FS.min} fill={edgeCol} opacity={0} />) as Txt;
      this.labels.push(t);
      return t;
    };
    const items: Node[] = [];
    for (let i = 0; i < n; i++) {
      const a = this.pts[i], b = this.pts[i + 1];
      this.straight[i] = (<Line points={[a.addX(R), b.addX(-R)]} stroke={edgeCol} lineWidth={4} endArrow arrowSize={12} end={0} />) as Line;
      items.push(this.straight[i], lab(String(Math.max(v[i], 0)), a.add(b).scale(0.5).addY(34)));
      if (i + 2 <= n) {
        const c = this.pts[i + 2];
        const top = a.add(c).scale(0.5).addY(-132);
        this.arcs[i] = (<QuadBezier p0={a.addY(-R)} p1={top} p2={c.addY(-R)} stroke={edgeCol} lineWidth={4} endArrow arrowSize={12} end={0} />) as QuadBezier;
        items.push(this.arcs[i], lab(String(v[i] * v[i + 1]), a.add(c).scale(0.5).addY(-R - 62)));
      }
    }
    this.root.add([...items, ...this.nodes]);
  }

  private label(kind: 'straight' | 'arc', i: number) {
    // labels were added in the order: straight i, arc i (when it exists)
    let k = 0;
    for (let j = 0; j < i; j++) k += j + 2 <= this.v.length ? 2 : 1;
    return this.labels[kind === 'straight' ? k : k + 1];
  }

  *appear() {
    yield* this.root.opacity(1, DUR.travel);
  }
  *node(i: number, s: 'idle' | 'current' | 'final' | 'path') {
    const L = look(this.T, s);
    yield* all(this.nodes[i].fill(L.fill, DUR.quick), this.nodes[i].stroke(L.stroke, DUR.quick), this.nodes[i].lineWidth(L.width, DUR.quick));
  }
  /** The edges that leave B_i come in (they are the candidates of cell i). */
  *edges(i: number) {
    const n = this.v.length;
    const g: ThreadGenerator[] = [this.straight[i].end(1, DUR.move, EASE.move), this.label('straight', i).opacity(1, DUR.move)];
    if (i + 2 <= n) g.push(this.arcs[i].end(1, DUR.move, EASE.move), this.label('arc', i).opacity(1, DUR.move));
    yield* all(...g);
  }
  /** The chosen edge of the traceback: thick, in the walk's colour. */
  *take(a: number, b: number) {
    const e = b - a === 1 ? this.straight[a] : this.arcs[a];
    yield* all(e.stroke(this.T.current, DUR.move), e.lineWidth(9, DUR.move), this.node(a, 'path'), this.node(b, 'path'));
  }
}

export function* bowlingScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {v} = example;
  const n = v.length;
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'C', {speed: 0.6, minLine: 36});
  const tb = new CandTable(T, F.L.stage, {rows: 2, cols: n + 1, rowLabels: ['v', 'B'], colLabels: Array.from({length: n + 1}, (_, i) => String(i))});
  const dag = new BowlDag(T, F.L.stage2!, v);
  F.put('stage', tb.root).put('stage2', dag.root);

  const val = valuesOf(events);
  const B = (e: TableEvent, i: number) => Number(val(e)[1][i]);
  const cells = events.filter((e): e is Extract<TableEvent, {t: 'cell'}> => e.t === 'cell');
  const walks = events.filter((e): e is Extract<TableEvent, {t: 'walk'}> => e.t === 'walk');
  for (const e of cells) {
    const i = e.at[1], b1 = B(e, i + 1);
    const opt = [b1, v[i] + b1, ...(i + 1 < n ? [v[i] * v[i + 1] + B(e, i + 2)] : [])];
    tb.plan(e.at, {chips: opt.map(String), win: opt.indexOf(e.value as number) === 0 && new Set(opt).size === 1 ? undefined : opt.indexOf(e.value as number)});
  }
  // a cell with equal candidates keeps both; the cell in `plan` strikes the others
  const firstPair = cells.find(e => e.from.length === 3 && e.value === v[e.at[1]] * v[e.at[1] + 1] + B(e, e.at[1] + 2));
  const last = cells[cells.length - 1];
  const done = events[events.length - 1];
  const total = Number(val(last)[1][0]);
  const key = new Map<TableEvent, string>([
    [events[0], 'The base: with no pin left the score is 0, so B(n) = 0.'],
    [cells[0], 'The last pin has two choices, skip or hit alone; each is an edge of the DAG, and the larger candidate lands.'],
    [last, `B(0) = ${total}: the best score of all the pins.`],
    [walks[0], `The best throws are the heaviest path from B0 to B${n}: from B0 take the edge that gave the maximum.`],
    [done, `Heaviest path: the throws score ${walks.map(w => w.take!.replace(' + ', '')).join(' + ')} = ${total}.`],
  ]);
  if (firstPair) key.set(firstPair, 'Two pins hit together: the arc to B(i+2) is worth the product of the two pins, plus B(i+2).');
  tb.finish = `S = ${total}`;
  const sel = (e: TableEvent) => key.get(e) ?? null;
  const beats: Beats<TableEvent, TableCtx> = {
    lines: {
      base: '$B(n)\\gets0$',
      cell: e => (e.from.length === 3 ? ['B(i)\\gets\\max\\{B(i+1),\\ v_i+B(i+1)\\}', 'B(i)\\gets\\max\\{B(i),\\ v_iv_{i+1}+B(i+2)\\}'] : 'B(i)\\gets\\max\\{B(i+1),\\ v_i+B(i+1)\\}'),
      walk: '^return',
      done: '^return',
    },
    say: {
      base: () => 'Past the last pin nothing is left to score: B(6) = 0.',
      cell: e => {
        const i = e.at[1], b1 = B(e, i + 1);
        if (e.fast) return `B(${i}) = ${e.expr}.`;
        const pair = e.from.length === 3 ? `; with pin ${i + 1}: ${v[i]}·${v[i + 1]} + B(${i + 2}) = ${v[i] * v[i + 1] + B(e, i + 2)}` : '';
        return `Pin ${i} is worth ${v[i]}: skip, B(${i + 1}) = ${b1}; alone, ${v[i]} + ${b1} = ${v[i] + b1}${pair}. Largest: ${e.value}.`;
      },
      walk: e => {
        const i = e.from[1], j = e.to[1], g = e.take!.replace(' + ', '');
        if (j - i === 2) return `B(${i}) came from the pair: pins ${i} and ${i + 1} together score ${g}; the arc leads to B${j}.`;
        return Number(g) === 0 && v[i] !== 0 ? `B(${i}) came from skipping pin ${i} (${v[i]}): it scores 0, the edge leads to B${j}.` : `B(${i}) came from hitting pin ${i} alone: ${g}, the edge leads to B${j}.`;
      },
      done: () => `The path reaches B${n}: the throws scored ${walks.map(w => w.take!.replace(' + ', '')).join(' + ')} = ${total}.`,
    },
    key: {base: sel, cell: sel, walk: sel, done: sel},
    slow: {base: e => key.has(e), cell: e => key.has(e) || !e.fast, walk: e => key.has(e), done: e => key.has(e)},
  };

  yield* F.enter(tb.appear(), dag.appear());
  yield* tb.fill([v.map(String)]);
  yield* F.cap.say('B(i) is the best score from pins i to the end. A cell takes the largest of its edges: skip, hit alone, or hit with the next pin.');
  const ctx: TableCtx = {vars: {}};
  const bt = beatsOf(beats, F.code, F.cap, ctx, {});
  let used: [number, number][] = [];
  for (const e of events) {
    const title = ({base: 'Base case', cell: 'Cell', walk: 'Traceback step', done: 'Done'} as Record<string, string>)[e.t];
    bt.step(e, title);
    const tidy = e.t !== 'cell' && used.length ? all(tb.clear(), tb.setCell(used, 'idle')) : undefined;
    if (e.t !== 'cell') used = [];
    yield* all(bt.focus(e), bt.say(e), tidy);
    if (e.t === 'base') {
      yield* all(tb.set(e.cells[0], e.value, T.ink), dag.node(n, 'final'));
    } else if (e.t === 'cell') {
      yield* all(tb.compute(e.at, e.value, e.from, e.expr, used, {fast: e.fast, labels: e.labels}), dag.edges(e.at[1]), dag.node(e.at[1], 'current'));
      yield* dag.node(e.at[1], 'final');
      used = e.from;
    } else if (e.t === 'walk') {
      yield* all(tb.walk(e.from, e.to, e.take), dag.take(e.from[1], e.to[1]));
    } else if (e.t === 'done') {
      yield* tb.release();
      yield* waitFor(DUR.end);
    }
    yield* waitFor(bt.key(e, title) ? DUR.key : DUR.quick);
  }
}
