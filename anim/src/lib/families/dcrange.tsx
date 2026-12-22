import {Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {type ThreadGenerator, Vector2, all} from '@motion-canvas/core';
import {ring, roll} from '../fx';
import type {Box} from '../layouts.ts';
import {DUR} from '../motion.ts';
import {look, tint} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';

/**
 * The dcrange view (round 8, `divide-and-conquer-dp`): the recursion of divide and conquer on a layer, drawn as intervals with ranges. One axis of
 * indices 0..n runs across the stage; a call is a pair of bars on the row of its depth: a wide bar over the indices [l, r] it solves (the middle
 * m marked) and, under it, a bar over the split points [lo, hi] it may scan, solid where it really scans. The best split is a dot on the lower
 * bar; the children's bars then start from it. Under the stage a line names the candidates' sums and a row of cells collects the layer's values.
 */
interface CallBars {
  top: Rect;
  low: Rect;
  scan?: Rect;
  mark?: Node;
  dot?: Node;
  tag: Txt;
}

export class DcRange {
  readonly root = (<Node />) as Node;
  readonly aux = (<Node />) as Node; // the line of sums and the layer's cells, for the aux region
  readonly fx = (<Node />) as Node;
  private readonly calls = new Map<string, CallBars>();
  private readonly slot: number;
  private readonly x0: number;
  private readonly y0: number;
  private readonly rowH: number;
  private readonly cells = new Map<number, {bg: Rect; txt: Txt}>();
  private readonly text: Txt;
  private readonly cellSize: number;
  private readonly cellY: number;

  constructor(private readonly T: Theme, stage: Box, aux: Box, readonly n: number, readonly first: number, readonly depths: number) {
    this.slot = Math.min(120, Math.floor((stage.w - 120) / (n + 1)));
    this.x0 = stage.x + stage.w / 2 - (n * this.slot) / 2;
    this.rowH = Math.min(150, Math.floor((stage.h - 70) / depths));
    this.y0 = stage.y + 70 + this.rowH / 2 - 10;
    for (let i = 0; i <= n; i++) {
      const x = this.x0 + i * this.slot;
      this.root.add(<Txt text={String(i)} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} position={[x, stage.y + 22]} />);
      this.root.add(<Line points={[[x, stage.y + 46], [x, stage.y + stage.h - 8]]} stroke={tint(T.sub, 0.35)} lineWidth={2} />);
    }
    this.text = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} position={[aux.x + aux.w / 2, aux.y + 18]} opacity={0} />) as Txt;
    this.aux.add(this.text);
    // the layer's cells under the stage
    const m = n - first + 1;
    this.cellSize = Math.min(this.slot, 96);
    this.cellY = aux.y + aux.h - 70;
    for (let i = first; i <= n; i++) {
      const x = this.xAt(i);
      const bg = (<Rect width={this.cellSize} height={64} radius={10} position={[x, this.cellY]} fill={tint(T.bg, 0)} stroke={T.sub} lineWidth={3} />) as Rect;
      const txt = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} position={[x, this.cellY]} />) as Txt;
      this.aux.add([bg, txt, <Txt text={String(i)} fontFamily={FONT.serif} fontSize={FS.small} fill={T.sub} position={[x, this.cellY - 52]} />]);
      this.cells.set(i, {bg, txt});
    }
    void m;
    this.root.add(this.fx);
    this.root.opacity(0);
    this.aux.opacity(0);
  }

  private xAt(i: number) {
    return this.x0 + i * this.slot;
  }

  *appear() {
    yield* all(this.root.opacity(1, DUR.travel), this.aux.opacity(1, DUR.travel));
  }

  /** A call: the bars of [l,r] and of the bounds [lo,hi] on the row of its depth. */
  *call(id: string, depth: number, l: number, r: number, lo: number, hi: number, label: string) {
    const T = this.T, y = this.y0 + depth * this.rowH, h = this.slot;
    const bar = (a: number, b: number, yy: number, hh: number, s: 'frontier' | 'current', dashed = false) => {
      const L = look(T, s);
      return (<Rect width={(b - a) * h + h * 0.7} height={hh} radius={hh / 2.4} position={[(this.xAt(a) + this.xAt(b)) / 2, yy]} fill={L.fill} stroke={L.stroke}
                    lineWidth={Math.round(L.width * 0.6)} lineDash={dashed ? [10, 8] : []} opacity={0} />) as Rect;
    };
    const top = bar(l, r, y - 16, 40, 'current');
    const low = bar(lo, hi, y + 32, 28, 'frontier', true);
    const tag = (<Txt text={label} fontFamily={FONT.serif} fontSize={FS.small} fill={T.ink} position={[this.xAt(l) - h * 0.35 + 8, y - 16 - 48]} offset={[-1, 0]} opacity={0} />) as Txt;
    this.root.add([top, low, tag]);
    this.calls.set(id, {top, low, tag});
    yield* all(top.opacity(1, DUR.move), low.opacity(1, DUR.move), tag.opacity(1, DUR.move));
  }

  /** The scan: the middle index marked, the part of the bounds really scanned drawn solid, the best split of it a dot. */
  *scan(id: string, depth: number, m: number, from: number, to: number, best: number | undefined, line: string) {
    const T = this.T, c = this.calls.get(id)!, y = this.y0 + depth * this.rowH, h = this.slot;
    const L = look(T, 'update');
    c.mark = (<Node position={[this.xAt(m), y - 16]} opacity={0}><Circle size={36} fill={T.current} /><Txt text={String(m)} fontFamily={FONT.serif} fontSize={FS.small} fill={T.bg} /></Node>) as Node;
    this.root.add(c.mark);
    const lowL = look(T, 'frontier');
    if (to >= from) {
      c.scan = (<Rect width={(to - from) * h + h * 0.7} height={28} radius={12} position={[(this.xAt(from) + this.xAt(to)) / 2, y + 32]} fill={lowL.fill} stroke={lowL.stroke} lineWidth={4} opacity={0} />) as Rect;
      this.root.add(c.scan);
    }
    this.text.text(line);
    yield* all(c.mark.opacity(1, DUR.move), c.scan?.opacity(1, DUR.move) ?? undefined, this.text.opacity(1, DUR.move));
    if (best !== undefined) {
      c.dot = (<Node position={[this.xAt(best), y + 32]} opacity={0}><Circle size={24} fill={L.stroke} /><Txt text={`p*=${best}`} fontFamily={FONT.serif} fontSize={FS.small} fill={T.ink} x={20} offset={[-1, 0]} /></Node>) as Node;
      this.root.add(c.dot);
      yield* all(c.dot.opacity(1, DUR.move), ring(this.fx, new Vector2(this.xAt(best), y + 32), 22, L.stroke, DUR.move));
    }
  }

  /** f_j(m) lands in its cell of the layer. */
  *fill(m: number, value: number) {
    const T = this.T, cell = this.cells.get(m)!, L = look(T, 'final');
    cell.txt.text(String(value));
    yield* all(cell.bg.stroke(L.stroke, DUR.quick), cell.bg.fill(L.fill, DUR.quick), ring(this.fx, new Vector2(this.xAt(m), this.cellY), this.cellSize / 2, T.update, DUR.move));
  }

  /** A finished call goes quiet: its bars keep their place but turn dim. */
  *settle(id: string) {
    const c = this.calls.get(id);
    if (!c) return;
    yield* all(c.top.opacity(0.45, DUR.quick), c.low.opacity(0.45, DUR.quick), c.scan?.opacity(0.45, DUR.quick) ?? undefined);
  }

  *say(text: string) {
    this.text.text(text);
    yield* this.text.opacity(1, DUR.quick);
  }
}
void roll;
void (null as unknown as ThreadGenerator);
