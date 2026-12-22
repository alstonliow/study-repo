// Digit DP: the calls Count(i, t, p) of a number's digits as a call tree (a node per call, its result as a badge), and a strip of the
// digits 0..9 under it for the call being scanned: digits above the bound u are out, the digit equal to the previous one is rejected, the others
// pass and lead to the child calls (at the last digit they are the leaves, each worth 1).
import {Rect, Txt, Node, type View2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TreeView} from '../families/tree';
import type {TreeShape} from '../families/tree-events.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {look, tint, type State} from '../states.ts';
import {FONT, FS, useTheme, type Theme} from '../theme';
import {roll} from '../fx';
import algorithm, {example, pLabel, type DigitEvent} from '../../../scenes/fig-digit-dp-2.algo.ts';

/** The strip of the ten digits: one chip each, a state per chip, and a line saying how many pass. */
class DigitStrip {
  readonly root = (<Node />) as Node;
  private readonly bg: Rect[] = [];
  private readonly tx: Txt[] = [];
  private readonly note: Txt;

  constructor(private readonly T: Theme, box: {x: number; y: number; w: number; h: number}) {
    const w = Math.min(88, Math.floor((box.w - 9 * 12) / 10)), h = Math.min(88, w);
    const x0 = box.x + box.w / 2 - (10 * w + 9 * 12) / 2 + w / 2, y = box.y + box.h / 2 - 24;
    for (let c = 0; c < 10; c++) {
      const L = look(T, 'idle');
      const r = (<Rect width={w} height={h} radius={12} position={[x0 + c * (w + 12), y]} fill={tint(T.bg, 0)} stroke={T.sub} lineWidth={3} opacity={0.5} />) as Rect;
      const t = (<Txt text={String(c)} fontFamily={FONT.serif} fontSize={FS.body} fill={L.ink} position={[x0 + c * (w + 12), y]} opacity={0.5} />) as Txt;
      this.bg.push(r), this.tx.push(t);
      this.root.add(r), this.root.add(t);
    }
    this.note = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} position={[box.x + box.w / 2, y + h / 2 + 40]} opacity={0} />) as Txt;
    this.root.add(this.note);
  }

  private *style(c: number, s: State | 'out', dur = DUR.quick) {
    const T = this.T;
    if (s === 'out') yield* all(this.bg[c].opacity(0.25, dur), this.tx[c].opacity(0.25, dur), this.bg[c].stroke(T.sub, dur), this.bg[c].fill(tint(T.bg, 0), dur), this.tx[c].fill(T.sub, dur));
    else {
      const L = look(T, s);
      yield* all(this.bg[c].opacity(1, dur), this.tx[c].opacity(1, dur), this.bg[c].stroke(L.stroke, dur), this.bg[c].fill(L.fill, dur), this.tx[c].fill(L.ink, dur));
    }
  }

  /** Light the strip for a scan: the passing digits `frontier`, the rejected one `reject`, the digits above u out. */
  *scan(u: number, prev: number | null, ok: number[]) {
    yield* all(...Array.from({length: 10}, (_, c) => this.style(c, c > u ? 'out' : c === prev ? 'reject' : 'frontier')));
    yield* all(this.note.text(`${ok.length} pass`).opacity(1, DUR.quick));
  }

  /** The digit that leads to the child being called. */
  *pick(c: number) {
    yield* this.style(c, 'current');
  }

  *back(c: number) {
    yield* this.style(c, 'final');
  }

  *clear() {
    yield* all(...Array.from({length: 10}, (_, c) => all(this.bg[c].opacity(0.5, DUR.quick), this.tx[c].opacity(0.5, DUR.quick), this.bg[c].stroke(this.T.sub, DUR.quick), this.bg[c].fill(tint(this.T.bg, 0), DUR.quick), this.tx[c].fill(look(this.T, 'idle').ink, DUR.quick))), this.note.opacity(0, DUR.quick));
  }

  *appear() {
    yield* all(...this.bg.map(r => r.opacity(0.5, 0)));
  }
}

export function* digitDpScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 232, speed: 0.6, codeSize: 28, minLine: 36, codeSlack: 24});
  const tree = new TreeView(T, {...F.L.stage, w: F.L.stage.w - 96}, {radius: 36, keyW: 168});
  const strip = new DigitStrip(T, F.L.aux!);
  F.put('stage', tree.root);
  F.put('aux', strip.root);
  yield* F.enter(strip.appear());
  yield* F.cap.say(`Count(i, t, p) counts the ways to choose the digits from i on: t says the digits so far equal those of ${example.n}, p is the previous digit.`);

  const calls = events.filter((e): e is Extract<DigitEvent, {t: 'call'}> => e.t === 'call');
  const scans = events.filter((e): e is Extract<DigitEvent, {t: 'scan'}> => e.t === 'scan');
  const rets = events.filter((e): e is Extract<DigitEvent, {t: 'return'}> => e.t === 'return');
  const byId = new Map(calls.map(c => [c.id, c]));
  const scanOf = new Map(scans.map(s => [s.id, s]));
  const root = rets[rets.length - 1];
  const key = new Map<DigitEvent, string>([
    [calls[0], `The first call: Count(0, true, none), no digit chosen yet and the bound still ${example.n}.`],
    [scans[0], `u = d₁ = ${scans[0].u}: the first digit is 0, 1 or 2; nothing is rejected, there is no previous digit.`],
    [scans[1], 'Free calls (t = false): every digit 0..9 may follow, and the leading 0 leaves p as none.'],
    [scans[2], 'Previous digit 1, free: the digit 1 is rejected, the other nine pass.'],
    [scans[3], 'The tight branch: u = d₂ = 5, so 6..9 are out; the digit 2 equals p and is rejected; 0, 1, 3, 4, 5 pass.'],
    [root, `The root returns ${root.value}: the numbers 0..${example.n} with no two equal adjacent digits. With two digits no state repeats; the memo starts to pay off from three digits.`],
  ]);
  const sel = (e: DigitEvent) => key.get(e) ?? null;
  const slow = (e: DigitEvent) => key.has(e);
  const beats: Beats<DigitEvent, {}> = {
    lines: {
      call: e => (e.parent ? 'Count($i+1' : 'Count($0,'),
      scan: ['$u\\gets d_{i+1}$', 'if $c\\ne p$ then'],
      return: e => (e.id === root.id ? '^return Count' : '$M(i,t,p)\\gets r$'),
      done: '^return Count',
    },
    say: {
      call: e => (e.parent ? `The digit ${e.via} leads to Count${e.label}: t = ${e.tight}, previous digit ${pLabel(e.prev)}.` : `Count${e.label}: no digit chosen, tight, no previous digit.`),
      scan: e => `u = ${e.u === 9 ? '9 (free)' : `d = ${e.u}`}: digits ${e.ok.join(', ')} pass${e.prev !== null ? `; ${e.prev} equals the previous digit` : ''}.`,
      return: e => `Count${byId.get(e.id)!.label} = ${e.value}${e.id === root.id ? '' : `: ${scanOf.get(e.id)!.ok.length} digits pass, each ends at i = L with 1.`}`,
      done: () => `${root.value} of the numbers 0..${example.n} have no equal adjacent digits.`,
    },
    key: {call: sel, scan: sel, return: sel, done: sel},
    slow: {call: slow, scan: slow, return: slow, done: slow},
  };
  const B = beatsOf(beats, F.code, F.cap, {});

  // the whole tree is drawn dim from the start (a call lights its node), so that every key frame shows the tree the run is about
  const shape: TreeShape = {root: calls[0].id, nodes: {}};
  for (const c of calls) shape.nodes[c.id] = {keys: [c.label], children: calls.filter(d => d.parent === c.id).map(d => d.id), box: true, edge: c.via !== undefined ? String(c.via) : undefined};
  yield* tree.build(shape);
  yield* all(...calls.map(c => tree.setNode(c.id, 'dim', 0)));
  const path: string[] = [];
  const vias: number[] = [];
  for (const e of events) {
    const kind = ({call: 'Call', scan: 'Scan', return: 'Return', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'call': {
        const parent = path[path.length - 1];
        if (e.via !== undefined) {
          vias.push(e.via);
          yield* all(strip.pick(e.via), tree.setNode(parent, 'idle'));
        }
        path.push(e.id);
        yield* tree.setNode(e.id, 'current');
        break;
      }
      case 'scan':
        yield* strip.scan(e.u, e.prev, e.ok);
        break;
      case 'return': {
        path.pop();
        const parent = path[path.length - 1];
        yield* all(tree.setNode(e.id, 'final'), tree.field(e.id, 'F', e.value));
        if (parent) {
          yield* all(tree.setNode(parent, 'current'), strip.clear());
          const c = vias.pop()!;
          void c;
          yield* strip.scan(scanOf.get(parent)!.u, scanOf.get(parent)!.prev, scanOf.get(parent)!.ok);
          yield* strip.back(vias.length ? vias[vias.length - 1] : c);
        }
        break;
      }
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, kind) ? DUR.key : DUR.quick);
  }
  void roll;
}
