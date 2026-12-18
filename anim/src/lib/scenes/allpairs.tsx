// The scene body of the all-pairs animations (Floyd–Warshall, shortest paths by squaring): the digraph beside the matrix of its
// shortest-path weights, which the algorithm rewrites entry by entry. Floyd–Warshall lights row k and column k of each round
// and flies the two entries of a detour u → k → v into the entry it improves; squaring shows a few entries in full (the sums along
// a row and a column, the minimum) and fills the other changed entries at once. Both share the digraph, the matrix and the
// motion of a value landing with the old one struck.
import {Node, Txt, type View2D} from '@motion-canvas/2d';
import {Vector2, all, sequence, waitFor} from '@motion-canvas/core';
import {type Algorithm, collect, fmt} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {GraphView} from '../families/graph';
import {TableView} from '../families/table';
import type {Cell} from '../families/table-events.ts';
import {ring, roll} from '../fx';
import {type Box, fitTier} from '../layouts.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {FONT, FS, useTheme} from '../theme';
import {type APEvent, type Digraph, weights} from './allpairs-events.ts';
import {CELL_W, cellH, cellW, cells, chip, connector, drawAll, flyAll, forget, indexLabels, mergeInto, put, removeAll, strikeOld} from './matops';

/** The digraph's drawing: TikZ-like coordinates (y up) of the five vertices, one edge crossing at most. */
const POS: Record<string, [number, number]> = {'1': [0, 4], '2': [1, 2], '3': [0, 0], '4': [3, 2], '5': [2, 4]};

export interface AllPairsOptions {
  algorithm: Algorithm<any, APEvent, unknown>;
  input: Digraph;
  kind: 'fw' | 'sq';
}

const paren = (x: number) => (x < 0 ? `(${fmt(x)})` : fmt(x));

export function* allPairsScene(view: View2D, o: AllPairsOptions) {
  const T = useTheme();
  resetMarks();
  const n = o.input.n, fw = o.kind === 'fw';
  const {events} = collect(o.algorithm.run(o.input));
  const W = weights(o.input);
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, minLine: 36});
  const S = F.L.stage;

  // the digraph on the left, the matrix on the right (index labels around it, the title above, the strip under it)
  const gBox: Box = {x: S.x, y: S.y, w: 480, h: S.h};
  const mReg: Box = {x: S.x + 496, y: S.y, w: S.w - 496, h: S.h};
  const mBox: Box = {x: mReg.x + 56, y: mReg.y + 104, w: mReg.w - 56, h: mReg.h - 104 - 96};
  const {at, scale} = fitTier(gBox, POS);
  const g = new GraphView(T, {nodes: at, scale, edges: o.input.edges.map(([u, v, w]): [string, string, number] | [string, string, number, number] | [string, string, number, number, number] =>
      u === 4 && v === 1 ? [String(u), String(v), w, 0, 0.62] : u === 2 && v === 5 ? [String(u), String(v), w, 0, 0.2] : [String(u), String(v), w])});
  const tb = new TableView(T, mBox, {rows: n, cols: n, matrix: true});
  const layer = (<Node />) as Node; // flying values, in canvas coordinates
  const labels = (<Node opacity={0} />) as Node;
  const title = (<Txt text="" position={[mReg.x + 16, mReg.y + 28]} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.label} fill={T.sub} />) as Txt;
  labels.add(indexLabels(T, tb, n, n, r => String(r + 1), c => String(c + 1)));
  labels.add(title);
  const stripY = tb.cellAt([n - 1, 0]).y + cellH(tb) / 2 + 52;
  const expr = (<Txt text="" position={[mReg.x + mReg.w / 2, stripY]} fontFamily={FONT.serif} fontSize={FS.small} fill={T.frontier} opacity={0} />) as Txt;
  const strip: Txt[] = [];
  for (let k = 0; k < n; k++)
    strip.push((<Txt text="" position={[tb.cellAt([0, k]).x, stripY]} fontFamily={FONT.serif} fontSize={FS.body * 0.9} fill={T.sub} opacity={0} />) as Txt);
  labels.add(expr);
  const sumsLabel = (<Txt text="sums" opacity={0} position={[tb.cellAt([0, 0]).x - cellW(tb) / 2 - 32, stripY]} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} />) as Txt;
  labels.add(sumsLabel);
  for (const s of strip) labels.add(s);
  F.put('stage', g.root, tb.root, labels, layer);
  yield* F.enter(g.appear(), tb.appear(), labels.opacity(1, DUR.travel));

  // ---- what is lit and drawn, to be put back
  let trail: ReturnType<typeof connector>[] = [];
  let litNodes: string[] = [];
  let litEdges: [string, string][] = [];
  const cell = (u: number, v: number): Cell => [u - 1, v - 1];
  const everything = cells(n, n);

  function* resetGraph(keep?: string, dur = DUR.quick) {
    const ns = litNodes.filter(v => v !== keep), es = litEdges;
    litNodes = litNodes.filter(v => v === keep);
    litEdges = [];
    yield* all(...ns.map(v => g.setNode(v, 'idle', dur)), ...es.map(([a, b]) => g.setEdge(a, b, 'idle', dur)));
  }
  const lightNode = (v: number, s: 'frontier' | 'current' | 'final', dur = DUR.move) => {
    const id = String(v);
    if (!litNodes.includes(id)) litNodes.push(id);
    return g.setNode(id, s, dur);
  };
  const lightWalk = (walk: number[], s: 'path' | 'chosen', dur = DUR.move) => {
    const out = [];
    for (let i = 0; i + 1 < walk.length; i++) {
      const a = String(walk[i]), b = String(walk[i + 1]);
      litEdges.push([a, b]);
      out.push(g.setEdge(a, b, s, dur));
    }
    return all(...out);
  };
  function* tidy(dur: number) {
    const old = trail;
    trail = [];
    yield* all(removeAll(old, dur), expr.opacity(0, dur), sumsLabel.opacity(0, dur), ...strip.map(s => s.opacity(0, dur)));
  }
  const say = (text: string, dur: number) => all(expr.text(text).opacity(0).opacity(1, dur));
  const setTitle = (text: string) => roll(title, text, undefined, DUR.move);

  // ---- the motions of the events
  const pace = (fast: boolean) => {
    const f = fast ? 0.4 : 1;
    return {q: DUR.quick * f, mv: DUR.move * f, tr: DUR.travel * f};
  };
  const centre = (c: Cell) => tb.cellAt(c);
  const localOf = (p: Vector2) => p.sub(tb.root.position()).scale(1 / tb.k);

  /** The value of `X` is replaced by `value`: the old one struck and slid aside, the chips (at slots near X) merge into the new one. */
  function* land(X: Cell, chips: Txt[], value: number, dur: {mv: number; q: number}) {
    const to = centre(X);
    const oldNode: {n?: Node} = {};
    yield* all(
      (function* () { oldNode.n = yield* strikeOld(T, tb, X, dur.mv); })(),
      mergeInto(chips, to, fmt(value), T.update, FS.body * tb.k, dur.mv * 1.4),
    );
    put(tb, X, fmt(value));
    chips[0].remove();
    yield* all(ring(tb.fx, localOf(to), CELL_W / 2, T.update, dur.mv), tb.setCell(X, 'update', dur.q), forget(oldNode.n, dur.mv));
  }

  const slotsAt = (X: Cell, count: number) =>
    Array.from({length: count}, (_, i) => centre(X).add(new Vector2((i - (count - 1) / 2) * 56 * tb.k, 0)));

  function* detour(e: Extract<APEvent, {t: 'update' | 'keep'}>) {
    const keep = e.t === 'keep';
    const f = keep ? 1 : (e as Extract<APEvent, {t: 'update'}>).fast ? 0.4 : 1;
    const dur = {mv: DUR.move * f, q: DUR.quick * f, tr: DUR.travel * f};
    yield* all(tidy(dur.q), resetGraph(String(e.k), dur.q));
    const A = cell(e.u, e.k), B = cell(e.k, e.v), X = cell(e.u, e.v);
    trail = [connector(tb, A, X, T.frontier), connector(tb, B, X, T.frontier)];
    const sum = e.a + e.b;
    const text = `d(${e.u},${e.k}) + d(${e.k},${e.v}) = ${fmt(e.a)} + ${paren(e.b)} = ${fmt(sum)}${keep ? `, not below ${fmt(e.value)}` : `, was ${fmt((e as Extract<APEvent, {t: 'update'}>).old)}`}`;
    yield* all(tb.setCell(X, 'current', dur.q), drawAll(trail, dur.mv), say(text, dur.q),
               lightNode(e.u, 'frontier', dur.q), lightNode(e.v, 'frontier', dur.q),
               e.t === 'update' ? lightWalk(e.walk, 'path', dur.mv) : undefined);
    const chips = [chip(T, layer, fmt(e.a), centre(A), FS.body * tb.k, T.frontier), chip(T, layer, fmt(e.b), centre(B), FS.body * tb.k, T.frontier)];
    yield* flyAll(chips, slotsAt(X, 2), FS.min * tb.k, dur.tr);
    if (!keep) {
      yield* land(X, chips, e.value, dur);
      return;
    }
    // a detour that does not help: the sum is struck and the entry stays
    yield* mergeInto(chips, centre(X).add(new Vector2(0, -cellH(tb) * 0.9)), fmt(sum), T.reject, FS.body * tb.k, dur.mv);
    yield* all(tb.setCell(X, 'reject', dur.q), forget(chips[0], dur.mv * 2));
    chips[0].remove();
  }

  /** One entry in full: the sums along row u and column v appear under their columns, the minimum flies into the entry. */
  function* sample(e: Extract<APEvent, {t: 'sample'}>) {
    const dur = pace(e.fast);
    yield* all(tidy(dur.q), resetGraph(undefined, dur.q));
    const X = cell(e.u, e.v);
    const cross = everything.filter(([r, c]) => (r === e.u - 1 || c === e.v - 1) && !(r === X[0] && c === X[1]));
    const rest = everything.filter(([r, c]) => r !== e.u - 1 && c !== e.v - 1);
    const kept = rest.filter(([r, c]) => !changedCells.has(`${r},${c}`));
    yield* all(tb.setCell(kept, 'idle', dur.q), tb.setCell(cross, 'frontier', dur.mv), tb.setCell(X, 'current', dur.mv),
               lightNode(e.u, 'frontier', dur.q), lightNode(e.v, 'frontier', dur.q));
    for (const s of strip) s.fill(T.sub);
    sumsLabel.opacity(1);
    // the pair D(u,k), D(k,v) of each k flies under column k and becomes its sum
    const k = e.sums.length;
    const size = FS.min * tb.k;
    const pairs = Array.from({length: k}, (_, j) => {
      const a = chip(T, layer, fmt(W0(e.u, j + 1)), centre(cell(e.u, j + 1)), FS.body * tb.k, T.frontier);
      const b = chip(T, layer, fmt(W0(j + 1, e.v)), centre(cell(j + 1, e.v)), FS.body * tb.k, T.frontier);
      return [a, b];
    });
    yield* sequence(dur.q * 0.5, ...pairs.map(([a, b], j) => (function* () {
      const to = strip[j].position();
      yield* flyAll([a, b], [to.add(new Vector2(-20 * tb.k, -6)), to.add(new Vector2(20 * tb.k, 6))], size, dur.tr);
      strip[j].text(fmt(e.sums[j])).opacity(1);
      a.remove();
      b.remove();
    })()));
    const win = e.sums.map((x, j) => (x === e.value ? j : -1)).filter(j => j >= 0);
    yield* all(...strip.map((s, j) => (win.includes(j) ? s.fill(T.final, dur.mv) : s.opacity(0.5, dur.mv))));
    const best = strip[e.best - 1];
    const c = chip(T, layer, fmt(e.value), best.position(), FS.body * tb.k, T.final);
    yield* all(lightNode(e.best, 'current', dur.mv), lightWalk(e.walk, 'path', dur.mv));
    yield* flyAll([c], [centre(X)], FS.body * tb.k, dur.tr);
    yield* land(X, [c], e.value, dur);
    changedCells.add(`${X[0]},${X[1]}`);
  }

  // the matrix as it is now (for the sums of a sample), and the cells changed in this round
  let D = W.map(r => [...r]);
  const W0 = (u: number, v: number) => D[u - 1][v - 1];
  const changedCells = new Set<string>();

  // ---- narration
  const firstOf = (t: APEvent['t']) => events.find(e => e.t === t);
  const maxRound = events.filter((e): e is Extract<APEvent, {t: 'round'}> => e.t === 'round').reduce((a, b) => (b.changes > a.changes ? b : a), {t: 'round', k: 0, changes: -1} as Extract<APEvent, {t: 'round'}>);
  const updates = events.filter((e): e is Extract<APEvent, {t: 'update'}> => e.t === 'update');
  const samples = events.filter((e): e is Extract<APEvent, {t: 'sample'}> => e.t === 'sample');
  const sqEnd = events.filter(e => e.t === 'again');

  const key = new Map<APEvent, string>();
  if (fw) {
    key.set(events[0], 'The matrix d(u,v,0) of the digraph: edge weights, 0 on the diagonal, ∞ where there is no edge.');
    key.set(firstOf('round')!, 'k = 1: paths may now pass through vertex 1. Only row 1 and column 1 matter: d(u,1) + d(1,v).');
    key.set(updates[0], `d(${updates[0].u},${updates[0].v}): the detour ${updates[0].u} → ${updates[0].k} → ${updates[0].v} costs ${updates[0].a} + ${updates[0].b} = ${updates[0].value}, better than ∞; the old value is struck.`);
    const kp = firstOf('keep') as Extract<APEvent, {t: 'keep'}> | undefined;
    if (kp) key.set(kp, `A detour that does not help: ${kp.a} + ${kp.b} = ${kp.a + kp.b} is worse than ${fmt(kp.value)}, so d(${kp.u},${kp.v}) stays.`);
    key.set(maxRound, `k = ${maxRound.k}: every other vertex now reaches ${maxRound.k} and ${maxRound.k} reaches some of them, so ${maxRound.changes} entries improve at once.`);
    key.set(events.find(e => e.t === 'finish')!, 'After k = 5 the matrix holds all shortest-path weights; the diagonal is still 0, so there is no negative cycle.');
    const pe = events.find(e => e.t === 'path') as Extract<APEvent, {t: 'path'}>;
    key.set(pe, `δ(${pe.u},${pe.v}) = ${pe.weight} along ${pe.nodes.join(' → ')}: each vertex of the path joined the allowed stops in turn.`);
  } else {
    key.set(events[0], 'The weight matrix W: the lightest walks with at most one edge.');
    key.set(samples[0], `Entry (${samples[0].u},${samples[0].v}) in full: the sums D(${samples[0].u},k) + D(k,${samples[0].v}) along row ${samples[0].u} and column ${samples[0].v}; the minimum ${fmt(samples[0].value)} comes from k = ${samples[0].best}.`);
    key.set(firstOf('rest')!, 'First squaring done: D holds the lightest walks with at most 2 edges; the entries not shown were computed the same way.');
    const s2 = samples.find(s => s.value === -3 && s.sums.filter(x => x === s.value).length > 1);
    if (s2) key.set(s2, `Second squaring, entry (${s2.u},${s2.v}): the minimum ${fmt(s2.value)} occurs twice, k = 4 and k = 5; the walk ${s2.walk.join(' → ')} beats the edge of weight 8.`);
    key.set(sqEnd[sqEnd.length - 1], 'm = 4 is no longer below n − 1 = 4: walks of up to 4 edges cover every shortest path, so the loop ends.');
    key.set(events.find(e => e.t === 'finish')!, 'After two squarings D is the matrix of shortest-path weights; the diagonal stays 0, so there is no negative cycle.');
  }
  const sel = (e: APEvent) => key.get(e) ?? null;

  const sumList = (xs: number[]) => xs.map(x => fmt(x)).join(', ');
  const beats: Beats<APEvent, {}> = {
    lines: {
      init: fw ? ['for $u=1$ to $n$ do#1', '$d(u,v)\\gets0$ if'] : '$D\\gets W$',
      round: 'for $k=1$ to $n$',
      update: '\\min\\{d(u,v)',
      keep: '\\min\\{d(u,v)',
      square: 'while $m<n-1$',
      sample: '$D\\gets D\\otimes D$',
      rest: '$D\\gets D\\otimes D$',
      again: '$m\\gets2m$',
      path: 'return $d$',
      finish: fw ? 'return $d$' : 'return $D$',
    },
    say: {
      init: () => (fw
        ? 'The matrix of the digraph: d(u,v,0) is the weight of the edge u → v, 0 on the diagonal, ∞ where there is no edge.'
        : 'The weight matrix W: entry (u,v) is the weight of the edge u → v (walks of at most 1 edge), 0 on the diagonal, ∞ for no edge.'),
      round: e => `Vertex ${e.k} becomes an allowed stop. A detour u → ${e.k} → v uses only row ${e.k} and column ${e.k}; ${e.changes} ${e.changes === 1 ? 'entry improves' : 'entries improve'}.`,
      update: e => (e.fast
        ? `d(${e.u},${e.v}) = ${fmt(e.a)} + ${paren(e.b)} = ${fmt(e.value)}, was ${fmt(e.old)}.`
        : `d(${e.u},${e.v}): the detour ${e.u} → ${e.k} → ${e.v} costs d(${e.u},${e.k}) + d(${e.k},${e.v}) = ${fmt(e.a)} + ${paren(e.b)} = ${fmt(e.value)}, below ${fmt(e.old)}: the new value replaces the old.`),
      keep: e => `d(${e.u},${e.v}): the detour via ${e.k} costs ${fmt(e.a)} + ${paren(e.b)} = ${fmt(e.a + e.b)}, not below ${fmt(e.value)}: the entry stays.`,
      square: e => `Squaring ${e.i}: D ← D ⊗ D. Entry (u,v) becomes the smallest D(u,k) + D(k,v) over all k: a walk of at most ${2 * e.m} edges, cut at k.`,
      sample: e => {
        const ties = e.sums.filter(x => x === e.value).length;
        return e.fast
          ? `(${e.u},${e.v}): the sums are ${sumList(e.sums)}; the minimum ${fmt(e.value)} comes from k = ${e.best}${ties > 1 ? ' (tied)' : ''}.`
          : `Entry (${e.u},${e.v}): row ${e.u} and column ${e.v} of D give one sum D(${e.u},k) + D(k,${e.v}) for each k; the smallest, ${fmt(e.value)}, is at k = ${e.best}.`;
      },
      rest: e => `The other ${e.entries.length} entries that change are found the same way, all from the old D, and fill in at once.`,
      again: e => (e.m < e.n - 1 ? `m doubles to ${e.m}; ${e.m} < ${e.n - 1}, so square again.` : `m doubles to ${e.m}; ${e.m} is no longer below ${e.n - 1}, so the loop ends.`),
      finish: () => (fw
        ? 'All rounds are done: entry (u,v) is the shortest-path weight from u to v. The diagonal is 0, so there is no negative cycle.'
        : 'D holds the shortest-path weights, the same matrix Floyd–Warshall gives. The diagonal is 0: no negative cycle.'),
      path: e => `One shortest path, read off the detours: ${e.nodes.join(' → ')}, weight ${e.nodes.slice(1).map((v, i) => paren(o.input.edges.find(([a, b]) => a === e.nodes[i] && b === v)![2])).join(' + ')} = ${e.weight}.`,
    },
    key: {init: sel, round: sel, update: sel, keep: sel, sample: sel, rest: sel, again: sel, finish: sel, path: sel},
    slow: {
      init: () => true, round: () => true, keep: () => true, finish: () => true, path: () => true, again: () => false,
      update: e => !e.fast || key.has(e),
      sample: e => !e.fast || key.has(e),
      rest: e => key.has(e),
      square: () => false,
    },
  };

  yield* F.cap.say(fw
    ? 'Each round k allows vertex k as one more stop: d(u,v) keeps the better of its value and d(u,k) + d(k,v).'
    : 'Squaring D ⊗ D doubles the number of edges a walk may use: each entry is the least sum D(u,k) + D(k,v).');
  const B = beatsOf(beats, F.code, F.cap, {});
  const pendingSamples: Extract<APEvent, {t: 'sample'}>[] = [];
  for (const e of events) {
    const title = ({init: 'Matrix', round: 'Round', update: 'Detour', keep: 'Detour', square: 'Squaring', sample: 'Entry', rest: 'Other entries', again: 'Test', path: 'Path', finish: 'Done'} as const)[e.t];
    B.step(e, title);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'init':
        yield* tb.fill(e.d.map(r => r.map(x => fmt(x))));
        yield* setTitle(fw ? 'd(u,v,k),  k = 0' : 'D = W,  m = 1');
        break;
      case 'round': {
        const cross = everything.filter(([r, c]) => r === e.k - 1 || c === e.k - 1);
        const others = everything.filter(([r, c]) => r !== e.k - 1 && c !== e.k - 1);
        yield* all(tidy(DUR.quick), resetGraph(undefined, DUR.quick), tb.setCell(others, 'idle', DUR.quick), setTitle(`d(u,v,k),  k = ${e.k}`));
        yield* all(tb.setCell(cross, 'frontier', DUR.move), lightNode(e.k, 'current'));
        break;
      }
      case 'update':
      case 'keep':
        yield* detour(e);
        if (e.t === 'keep') yield* all(tb.setCell(cell(e.u, e.v), 'idle', DUR.quick));
        break;
      case 'square':
        D = D.map(r => [...r]);
        changedCells.clear();
        yield* all(tidy(DUR.quick), resetGraph(undefined, DUR.quick), tb.setCell(everything, 'idle', DUR.quick), setTitle(`D ← D ⊗ D,  at most ${2 * e.m} edges`));
        break;
      case 'sample':
        yield* sample(e);
        break;
      case 'rest': {
        yield* all(tidy(DUR.quick), resetGraph(undefined, DUR.quick), tb.setCell(everything.filter(([r, c]) => !changedCells.has(`${r},${c}`)), 'idle', DUR.quick));
        const motion = e.entries.map(x => all(tb.set(cell(x.u, x.v), fmt(x.value), T.update), tb.setCell(cell(x.u, x.v), 'update', DUR.move)));
        yield* sequence(DUR.stagger, ...motion);
        break;
      }
      case 'again':
        yield* setTitle(e.m < e.n - 1 ? `D = D⊗D done,  m = ${e.m}` : `m = ${e.m} ≥ n − 1`);
        break;
      case 'finish':
        yield* all(tidy(DUR.quick), resetGraph(undefined, DUR.quick), tb.setCell(everything.filter(([r, c]) => r !== c), 'idle', DUR.quick),
                   tb.setCell(everything.filter(([r, c]) => r === c), 'final', DUR.move), setTitle(fw ? 'd(u,v) = δ(u,v)' : 'D = δ'));
        break;
      case 'path': {
        const X = cell(e.u, e.v);
        yield* all(tb.setCell(everything.filter(([r, c]) => r === c), 'idle', DUR.quick), tb.setCell(X, 'path', DUR.move),
                   ...e.nodes.map(v => lightNode(v, 'final')), lightWalk(e.nodes, 'chosen'), say(`δ(${e.u},${e.v}) = ${e.nodes.slice(1).map((v, i) => paren(o.input.edges.find(([a, b]) => a === e.nodes[i] && b === v)![2])).join(' + ')} = ${e.weight}`, DUR.move));
        break;
      }
    }
    // the matrix as it is after the event (the sums of the next sample read it)
    if (e.t === 'init') D = e.d.map(r => [...r]);
    if (e.t === 'rest') {
      const nd = D.map(r => [...r]);
      for (const x of e.entries) nd[x.u - 1][x.v - 1] = x.value;
      D = nd;
    }
    if (e.t === 'sample') pendingSamples.push(e);
    if (e.t === 'again') {
      for (const s of pendingSamples) D[s.u - 1][s.v - 1] = s.value;
      pendingSamples.length = 0;
    }
    yield* waitFor(B.key(e, title) ? DUR.key : DUR.quick);
  }
}
