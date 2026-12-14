import {CubicBezier, Node, Rect, Txt} from '@motion-canvas/2d';
import {Vector2, all, easeInOutCubic, sequence, tween} from '@motion-canvas/core';
import {fly, ring} from '../fx';
import {spot} from '../glow';
import {type Box, SPACE, UNIT, centre, tier} from '../layouts.ts';
import {DUR, EASE} from '../motion.ts';
import {inkOf, look, type State} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';
import {face} from '../widgets';
import {hexAddr, type Key} from './memory-events.ts';

/**
 * The memory view (meta/SPEC.md §18.4 item 6): words of memory in rows, each
 * with its byte address under it, as a C programmer pictures the heap. A free
 * word is dim and blank; `alloc` outlines a block of words and names it on
 * its border; `free` dashes the outline and lets it go. A pointer is a word
 * that holds an address, printed in it (0x148), with an arrow to the word it
 * names; re-pointing swings the arrow. Values fly when they are copied, so a
 * dynamic array's resize-and-copy is n flights from the old block to the new.
 *
 * Arrows leave a word on the side facing their target (under the address
 * when it is below or level, the top when above) and land on the target's
 * facing side, so they never cross the printed addresses.
 */
export type WordState = Extract<State, 'idle' | 'dim' | 'frontier' | 'current' | 'update' | 'final' | 'reject'>;

interface Word {
  g: Node;
  box: Rect;
  txt: Txt;
  addr: Txt;
  value: Key | null;
  ptr: number | null | undefined; // the word it points at (null: 0x0); undefined: not a pointer
  arrow?: CubicBezier;
  state: WordState;
}
interface Block {
  outline: Rect[];
  label?: Txt;
  at: number;
  n: number;
}

const W = 120; // a word's width (an address and a pointer fit at FS.small, mono)
const H = UNIT.cell;
const GAP = SPACE.xs;
const ADDR = 26 + H / 2; // an address's centre under the word's centre
const ROW = H + 56 + 104; // one row: the word, its address, room for arrows and block names
const DROP = ADDR + 30; // where an arrow leaves under the address

export class MemoryView {
  readonly root = (<Node />) as Node;
  readonly fx = (<Node />) as Node;
  private readonly arrows = (<Node />) as Node;
  private readonly cells = (<Node />) as Node;
  private readonly words: Word[] = [];
  private readonly blocks = new Map<string, Block>();
  readonly k: number;

  constructor(readonly T: Theme, readonly box: Box, private readonly o: {words: number; cols: number; base?: number; step?: number; maxTier?: number}) {
    const rows = Math.ceil(o.words / o.cols);
    const w = o.cols * (W + GAP), h = rows * ROW;
    this.k = tier(box, w, h, `memory of ${o.words} words`, o.maxTier);
    const [cx, cy] = centre(box);
    this.root.position([cx, cy]).scale(this.k);
    this.root.add([this.arrows, this.cells, this.fx]);
    for (let i = 0; i < o.words; i++) {
      const L = look(T, 'dim');
      const box = (<Rect width={W} height={H} radius={6} fill={L.fill} stroke={L.stroke} lineWidth={L.width} />) as Rect;
      const txt = (<Txt text="" fontFamily={FONT.serif} fontSize={FS.body} fill={L.ink} />) as Txt;
      const addr = (<Txt text={this.addr(i)} y={ADDR} fontFamily={FONT.mono} fontSize={FS.min} fill={T.sub} />) as Txt;
      const g = (<Node position={this.local(i)} opacity={0}>{box}{txt}{addr}</Node>) as Node;
      this.cells.add(g);
      this.words.push({g, box, txt, addr, value: null, ptr: undefined, state: 'dim'});
    }
  }

  /** The address of word i, as printed: 0x108. */
  addr(i: number) {
    return hexAddr(i, this.o.base ?? 0x100, this.o.step ?? 8);
  }
  private local(i: number) {
    const rows = Math.ceil(this.o.words / this.o.cols);
    const [r, c] = [Math.floor(i / this.o.cols), i % this.o.cols];
    return new Vector2((c - (this.o.cols - 1) / 2) * (W + GAP), (r - (rows - 1) / 2) * ROW + 28);
  }
  private toCanvas(p: Vector2) {
    return this.root.position().add(p.scale(this.k));
  }
  /** Canvas centre of word i. */
  at(i: number) {
    return this.toCanvas(this.local(i));
  }
  value(i: number) {
    return this.words[i].value;
  }

  *appear() {
    yield* sequence(DUR.stagger * 0.5, ...this.words.map(w => w.g.opacity(1, DUR.move)));
  }

  private *paint(w: Word, s: WordState, dur: number = DUR.quick) {
    const L = look(this.T, s);
    w.state = s;
    w.box.lineDash(L.dash);
    yield* all(w.box.stroke(L.stroke, dur), w.box.fill(L.fill, dur), w.box.lineWidth(L.width, dur),
               w.txt.fill(w.ptr !== undefined && s === 'idle' ? inkOf(this.T, 'frontier') : L.ink, dur), // an address at rest in the pointer colour
               spot(w.g, L.glow, L.stroke, this.T, dur));
  }

  *setWord(i: number | number[], s: WordState, dur: number = DUR.quick) {
    yield* all(...[i].flat().map(k => this.paint(this.words[k], s, dur)));
  }

  /** The block's outline, one rectangle per row it spans, a little outside its words. */
  private outlines(at: number, n: number) {
    const out: Rect[] = [];
    for (let i = at; i < at + n;) {
      const end = Math.min(at + n, (Math.floor(i / this.o.cols) + 1) * this.o.cols);
      const a = this.local(i), b = this.local(end - 1);
      out.push((<Rect position={a.add(b).scale(0.5)} width={b.x - a.x + W + 2 * SPACE.xs} height={H + 2 * SPACE.xs} radius={12}
                      stroke={this.T.ink} lineWidth={3} opacity={0} />) as Rect);
      i = end;
    }
    return out;
  }

  /** A block of n words from word `at` is allocated: its outline draws, its words turn from free to in use; its name sits on the border. */
  *alloc(id: string, at: number, n: number, label?: string) {
    const outline = this.outlines(at, n);
    this.cells.add(outline);
    let tag: Txt | undefined;
    if (label) {
      const p = this.local(at);
      tag = (<Txt text={label} x={p.x - W / 2} y={p.y - H / 2 - SPACE.xs - 26} offset={[-1, 0]} fontFamily={face(label)} fontSize={FS.label}
                  fill={this.T.ink} opacity={0} />) as Txt;
      this.cells.add(tag);
    }
    this.blocks.set(id, {outline, label: tag, at, n});
    const ids = [...Array(n).keys()].map(k => at + k);
    yield* all(
      ...outline.map(r => all(r.opacity(1, DUR.move), r.scale(0.94).scale(1, DUR.move, EASE.pop))),
      tag?.opacity(1, DUR.move),
      sequence(DUR.stagger * 0.5, ...ids.map(i => this.paint(this.words[i], 'idle', DUR.move))),
    );
  }

  /** A block is freed: its outline dashes and fades, its words go blank and dim (free again), their arrows go. */
  *free(id: string) {
    const b = this.blocks.get(id);
    if (!b) throw new Error(`memory: no block ${id}`);
    const R = look(this.T, 'reject');
    for (const r of b.outline) r.lineDash(R.dash);
    yield* all(...b.outline.map(r => r.stroke(R.stroke, DUR.quick)), b.label?.fill(R.stroke, DUR.quick));
    const ids = [...Array(b.n).keys()].map(k => b.at + k);
    yield* all(
      ...b.outline.map(r => r.opacity(0, DUR.move)), b.label?.opacity(0, DUR.move),
      ...ids.map(i => all(this.words[i].txt.opacity(0, DUR.move), this.words[i].arrow?.opacity(0, DUR.move), this.paint(this.words[i], 'dim', DUR.move))),
    );
    for (const i of ids) {
      const w = this.words[i];
      w.value = null;
      w.ptr = undefined;
      w.txt.text('').opacity(1);
      w.arrow?.remove();
      w.arrow = undefined;
    }
    for (const r of b.outline) r.remove();
    b.label?.remove();
    this.blocks.delete(id);
  }

  /** A value lands in word i, flying from word `from` (a copy) or from a canvas point. */
  *write(i: number, v: Key, from?: number | Vector2, color = this.T.update) {
    const w = this.words[i], text = String(v);
    if (from !== undefined) {
      const p = typeof from === 'number' ? this.local(from) : from.sub(this.root.position()).scale(1 / this.k);
      yield* fly(this.fx, text, p, w.g.position(), {font: face(text), size: FS.body, color}, DUR.travel);
    }
    w.value = v;
    w.ptr = undefined;
    w.txt.text(text).fontFamily(face(text)).fontSize(FS.body).fill(look(this.T, w.state).ink);
    yield* ring(this.fx, w.g.position(), W / 2, color, DUR.move);
  }

  /** Word i copies word j's value: it flies across. */
  *copy(j: number, i: number) {
    const v = this.words[j].value;
    if (v === null) throw new Error(`memory: word ${j} holds nothing to copy`);
    yield* this.write(i, v, j, this.T.ink);
  }

  /** The arrow's ends: out of word i on the side facing word j, into j's facing side. */
  private ends(i: number, j: number): [Vector2, Vector2, Vector2, Vector2] {
    const a = this.local(i), b = this.local(j);
    const down = b.y > a.y + 1, up = b.y < a.y - 1;
    const p0 = up ? a.addY(-H / 2 - 4) : a.addY(DROP);
    const p3 = down ? b.addY(-H / 2 - 4) : b.addY(DROP);
    const bow = up || down ? Math.abs(b.y - a.y) * 0.45 : 56 + Math.abs(b.x - a.x) * 0.08;
    return [p0, p0.addY(up ? -bow : bow), p3.addY(down ? -bow : bow), p3];
  }

  /** Word i holds the address of word j (null: 0x0, no arrow): the address is printed in it, and an arrow draws or swings to j. */
  *point(i: number, j: number | null) {
    const w = this.words[i];
    const text = j === null ? '0x0' : this.addr(j);
    const ink = inkOf(this.T, 'frontier');
    w.value = text;
    w.ptr = j;
    w.txt.text(text).fontFamily(FONT.mono).fontSize(FS.small).fill(ink);
    const anims = [ring(this.fx, w.g.position(), W / 2, this.T.frontier, DUR.move)];
    if (j === null) {
      if (w.arrow) {
        const a = w.arrow;
        w.arrow = undefined;
        anims.push((function* () {
          yield* a.end(0, DUR.move, easeInOutCubic);
          a.remove();
        })());
      }
    } else if (!w.arrow) {
      const [p0, p1, p2, p3] = this.ends(i, j);
      w.arrow = (<CubicBezier p0={p0} p1={p1} p2={p2} p3={p3} stroke={look(this.T, 'frontier').stroke} lineWidth={4} endArrow arrowSize={14} end={0} />) as CubicBezier;
      this.arrows.add(w.arrow);
      anims.push(w.arrow.end(1, DUR.travel, easeInOutCubic));
    } else {
      const a = w.arrow, from = [a.p0(), a.p1(), a.p2(), a.p3()], to = this.ends(i, j);
      anims.push(tween(DUR.travel, x => {
        const e = EASE.move(x);
        a.p0(Vector2.lerp(from[0], to[0], e)).p1(Vector2.lerp(from[1], to[1], e)).p2(Vector2.lerp(from[2], to[2], e)).p3(Vector2.lerp(from[3], to[3], e));
      }));
    }
    yield* all(...anims);
  }

  /** The words a block holds, for focus. */
  blockWords(id: string) {
    const b = this.blocks.get(id)!;
    return [...Array(b.n).keys()].map(k => b.at + k);
  }
}
