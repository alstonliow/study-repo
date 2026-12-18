// Optimal binary search tree, five keys and six gaps: the table e(i,j) on the left, filled by the number of keys; for
// each cell the candidate roots are listed on the right (each root's two subtrees, a tie shown as a tie), the least
// one flies into the cell with the weight W added; afterwards the right side becomes the tree rebuilt from the roots.
import {Circle, Line, Node, Rect, Txt, type View2D} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import type {Cell, TableEvent} from '../families/table-events.ts';
import type {TableCtx} from '../families/table-play';
import type {Box} from '../layouts.ts';
import {mark, resetMarks} from '../marks';
import {DUR, EASE} from '../motion';
import {look} from '../states.ts';
import {FONT, FS, useTheme, type Theme} from '../theme';
import {valuesOf} from './dp';
import {CandTable} from './interval';
import algorithm, {example, type OCell, type OEvent, type TreeNode} from '../../../scenes/fig-optimal-bst-1.algo.ts';

const ROW = 52;

/** The candidate roots of the cell being computed, one row per root, and the weight line under them. */
class Strip {
  readonly root = (<Node />) as Node;
  private readonly head: Txt;
  private readonly rows: Txt[] = [];
  private readonly foot: Txt;

  constructor(private readonly T: Theme, private readonly box: Box) {
    const x = box.x + box.w / 2;
    const mk = (y: number, size: number = FS.body) =>
      (<Txt position={[x, y]} fontFamily={FONT.serif} fontSize={size} fill={T.ink} text="" opacity={0} />) as Txt;
    const top = box.y + box.h / 2 - 230;
    this.head = mk(top, FS.label);
    for (let k = 0; k < 5; k++) this.rows.push(mk(top + 90 + k * ROW));
    this.foot = mk(top + 90 + 5 * ROW + 24, FS.label);
    this.root.add([this.head, ...this.rows, this.foot]);
  }
  *show(head: string, rows: string[], foot: string) {
    this.head.text(head);
    this.rows.forEach((t, k) => {
      t.text(rows[k] ?? '').fill(this.T.ink);
    });
    this.foot.text(foot).opacity(0);
    yield* all(this.head.opacity(1, DUR.quick), ...this.rows.map((t, k) => t.opacity(k < rows.length ? 1 : 0, DUR.quick)));
  }
  *try(k: number, on: boolean) {
    yield* this.rows[k].fill(on ? this.T.frontier : this.T.ink, DUR.quick);
  }
  *pick(wins: number[], texts: string[]) {
    yield* all(...this.rows.map((t, k) => (k < texts.length ? (wins.includes(k) ? roll(t, texts[k], this.T.final) : t.fill(this.T.sub, DUR.quick)) : undefined)));
  }
  *weight(text: string) {
    yield* this.foot.text(text).opacity(1, DUR.quick);
  }
  *hide() {
    yield* all(this.head.opacity(0, DUR.move), this.foot.opacity(0, DUR.move), ...this.rows.map(t => t.opacity(0, DUR.move)));
  }
}
import {roll} from '../fx';

/** The tree read back: keys are circles, gaps squares; a node appears under its parent, joined by an edge. */
class TreeView {
  readonly root = (<Node />) as Node;
  private readonly at = new Map<string, Vector2>();
  private readonly depth = new Map<string, number>();

  constructor(private readonly T: Theme, private readonly box: Box, private readonly nodes: TreeNode[], private readonly keys: number) {
    const total = 2 * keys + 1;
    const order = (k: TreeNode) => (k.kind === 'gap' ? 2 * k.index : 2 * k.index - 1); // d0 k1 d1 k2 ...
    for (const nd of nodes) {
      const id = this.id(nd);
      this.depth.set(id, nd.parent === undefined ? 0 : (this.depth.get(`key${nd.parent}`) ?? 0) + 1);
      this.at.set(id, new Vector2(box.x + ((order(nd) + 0.5) * box.w) / total, box.y + 96 + this.depth.get(id)! * 118));
    }
  }
  private id(n: TreeNode) {
    return `${n.kind}${n.index}`;
  }
  *add(n: TreeNode) {
    const T = this.T, p = this.at.get(this.id(n))!;
    const L = look(T, n.kind === 'key' ? 'final' : 'idle');
    const shape = n.kind === 'key'
      ? (<Circle position={p} size={64} fill={L.fill} stroke={L.stroke} lineWidth={L.width} scale={0} />) as Circle
      : (<Rect position={p} width={56} height={48} radius={6} fill={L.fill} stroke={L.stroke} lineWidth={L.width} scale={0} />) as Rect;
    shape.add(<Txt text={n.kind === 'key' ? `k${n.index}` : `d${n.index}`} fontFamily={FONT.serif} fontSize={FS.min} fill={T.ink} />);
    const g: ThreadGenerator[] = [];
    if (n.parent !== undefined) {
      const q = this.at.get(`key${n.parent}`)!;
      const d = p.sub(q).normalized;
      const e = (<Line points={[q.add(d.scale(32)), p.sub(d.scale(n.kind === 'key' ? 32 : 28))]} stroke={T.current} lineWidth={5} end={0} />) as Line;
      this.root.add(e);
      g.push(e.end(1, DUR.move, EASE.move));
    }
    this.root.add(shape);
    g.push(shape.scale(1, DUR.move, EASE.out));
    yield* all(...g);
  }
}

export function* optbstScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {p, q} = example;
  const n = p.length;
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36, codeSize: 28});
  const S = F.L.stage;
  const left: Box = {...S, w: 560};
  const right: Box = {...S, x: S.x + 576, w: S.w - 576};
  const tb = new CandTable(T, left, {rows: n + 1, cols: n + 1, rowLabels: Array.from({length: n + 1}, (_, i) => `i=${i + 1}`), colLabels: Array.from({length: n + 1}, (_, j) => `j=${j}`), cellW: 68, expr: false});
  const strip = new Strip(T, right);
  const nodes = events.filter((e): e is TreeNode => e.t === 'node');
  const tree = new TreeView(T, right, nodes, n);
  F.put('stage', tb.root, strip.root, tree.root);

  const tev = events.filter((e): e is Exclude<OEvent, TreeNode> => e.t !== 'node') as TableEvent[];
  const val = valuesOf(tev);
  const E = (e: TableEvent, i: number, j: number) => Number(val(e)[i - 1][j]); // e(i,j), after event e
  const cells = events.filter((e): e is OCell => e.t === 'cell');
  const W = (i: number, j: number) => {
    let s = q[i - 1];
    for (let k = i; k <= j; k++) s += p[k - 1] + q[k];
    return s;
  };
  const candTexts = (e: OCell) => {
    const i = e.at[0] + 1, j = e.at[1];
    return Array.from({length: j - i + 1}, (_, k) => {
      const r = i + k, a = E(e, i, r - 1), b = E(e, r + 1, j);
      return {r, a, b, sum: a + b, cells: [[i - 1, r - 1], [r, j]] as Cell[], text: `r=${r}:  ${a} + ${b} = ${a + b}`};
    });
  };
  for (const e of cells) {
    const c = candTexts(e), w = c.find(x => x.r === e.roots[0])!;
    tb.plan(e.at, {chips: [String(w.a), String(w.b)], mode: 'sum', mid: String(w.sum)});
  }
  const firstOne = cells[0];
  const firstMany = cells.find(e => e.roots.length === 1 && e.at[1] - e.at[0] >= 2);
  const firstTie = cells.find(e => e.roots.length > 1);
  const last = cells[cells.length - 1];
  const total = E(tev[tev.length - 1], 1, n);
  const rootKey = nodes[0].index;
  const key = new Map<OEvent, string>([
    [events[0], 'An empty range is one gap, so e(i,i−1) is that gap\'s weight q (without misses it would be 0).'],
    [firstOne, 'One key is the root, with two gaps below it: its cost is the weight W plus the gaps.'],
    [firstMany!, 'Every key is tried as the root: its two ranges cost e(i,r−1) + e(r+1,j); the least sum wins, then add W.'],
    [firstTie!, 'A tie: two roots give the same sum; the first one found is kept as R(i,j).'],
    [last, `The corner: e(1,${n}) = ${total}, an expected ${total / 100} comparisons. All ${n} roots were tried.`],
    [nodes[0], `The recorded root R(1,${n}) = ${rootKey} becomes the root of the tree; its two ranges are its subtrees.`],
    [events[events.length - 1], 'The optimal tree: every key sits where the table said, and the six gaps are its empty children.'],
  ]);
  const sel = (e: OEvent) => key.get(e) ?? null;
  const beats: Beats<OEvent, TableCtx> = {
    lines: {
      base: '$e(i,i-1)\\gets0$',
      cell: ['for $r=i$ to $j$ do', 'e(i,j)\\gets e(i,j)+W(i,j)'],
      node: '^return',
      done: '^return',
    } as never,
    say: {
      base: (e: any) => `e(${(e as any).cells[0][0] + 1},${(e as any).cells[0][0]}) = q(${(e as any).cells[0][0]}) = ${(e as any).value}: the gap alone.`,
      cell: (e0: any) => {
        const e = e0 as OCell, i = e.at[0] + 1, j = e.at[1], c = candTexts(e), w = c.find(x => x.r === e.roots[0])!;
        if (e.fast) return `e(${i},${j}): root k${w.r}, ${w.a} + ${w.b} = ${w.sum}, plus W = ${e.plus}: ${e.value}.`;
        if (c.length === 1) return `Only k${i}: ${w.a} + ${w.b} = ${w.sum} from its two gaps, plus W(${i},${j}) = ${e.plus}: ${e.value}.`;
        return `e(${i},${j}): the least sum is ${w.sum} at ${e.roots.map(r => `k${r}`).join(' and ')}; add W(${i},${j}) = ${e.plus}: ${e.value}.`;
      },
      node: (e0: any) => {
        const e = e0 as TreeNode;
        if (e.kind === 'gap') return `The range is empty: gap d${e.index} hangs here as a leaf.`;
        return e.parent === undefined ? `The whole range 1..${n} has root k${e.index}.` : `The ${e.side} range ${e.range[0]}..${e.range[1]} of k${e.parent} has root k${e.index}.`;
      },
      done: () => 'The tree is complete: root k2 over k1 and the subtree on k3..k5.',
    } as never,
    key: {base: sel, cell: sel, node: sel, done: sel} as never,
    slow: {base: (e: OEvent) => key.has(e), cell: (e: OEvent) => key.has(e) || !(e as OCell).fast, node: (e: OEvent) => key.has(e), done: (e: OEvent) => key.has(e)} as never,
  };

  yield* F.enter(tb.appear());
  yield* F.cap.say('e(i,j) is the least weighted cost of a search tree on keys i to j and the gaps around them; each cell tries every root.');
  const ctx: TableCtx = {vars: {}};
  const bt = beatsOf(beats as never, F.code, F.cap, ctx, {});
  let used: Cell[] = [];
  let inTree = false;
  for (const e of events) {
    const title = ({base: 'Base case', cell: 'Cell', node: 'Rebuild', done: 'Done'} as Record<string, string>)[e.t];
    bt.step(e as never, title);
    const tidy = e.t !== 'cell' && used.length ? all(tb.clear(), tb.setCell(used, 'idle')) : undefined;
    if (e.t !== 'cell') used = [];
    yield* all(bt.focus(e as never), bt.say(e as never), tidy);
    if (e.t === 'base') {
      yield* tb.set(e.cells[0], e.value, T.ink);
    } else if (e.t === 'cell') {
      const c = candTexts(e), wins = c.filter(x => e.roots.includes(x.r)).map(x => c.indexOf(x));
      yield* strip.show(`e(${e.at[0] + 1},${e.at[1]}): roots k${e.at[0] + 1}..k${e.at[1]}`, c.map(x => x.text), '');
      if (!e.fast && c.length > 1) {
        for (let k = 0; k < c.length; k++) {
          yield* all(strip.try(k, true), tb.setCell(c[k].cells, 'frontier', DUR.quick));
          yield* waitFor(DUR.quick);
          yield* all(strip.try(k, false), tb.setCell(c[k].cells, 'idle', DUR.quick));
        }
      }
      yield* strip.pick(wins, c.map((x, k) => (wins.includes(k) ? `${x.text}   least${wins.length > 1 ? ' (tie)' : ''}` : x.text)));
      yield* all(tb.compute(e.at, e.value, e.from, e.expr, used, {fast: e.fast, labels: e.labels, plus: e.plus}), strip.weight(`+ W(${e.at[0] + 1},${e.at[1]}) = ${e.plus}`));
      used = e.from;
    } else if (e.t === 'node') {
      if (!inTree) {
        inTree = true;
        yield* all(strip.hide(), tb.clear());
      }
      yield* all(tb.setCell(e.cell, 'path'), tree.add(e));
    } else if (e.t === 'done') {
      yield* waitFor(DUR.end);
    }
    yield* waitFor(bt.key(e as never, title) ? DUR.key : DUR.quick);
  }
}
