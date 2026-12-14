import {noteLines} from './marks';
import {Layout, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import type {Part, PseudoLine} from './data.ts';
import {useData} from './data.ts';
import {line} from './lines.ts';
import {Maths} from './maths';
import {DUR, EASE} from './motion.ts';
import {FONT, FS, Theme, alpha} from './theme';

/**
 * The note's algorithm block, typeset as on the website (pseudocode.js with the
 * site's options): rules above and below, the caption, line numbers in one
 * column, keywords in bold in the definition colour, maths by MathJax, scope
 * lines for nested blocks (meta/SPEC.md §18.3). Lines are found by text:
 * `code.focus('delete_min')`, `code.focus('if', 'decrease_key')`.
 */
export interface PseudoOptions {
  position: [number, number]; // top-left corner
  width: number;
  fontSize?: number;
  lineHeight?: number;
  indent?: number;
  number?: number; // the algorithm's number on the page, shown in the caption
}

export class Pseudocode {
  readonly root: Node;
  readonly lines: PseudoLine[];
  private readonly rows: Node[] = [];
  private readonly bar: Rect;
  private readonly lh: number;
  private readonly top: number; // y of the first code line's top
  private focused: [number, number] | null = null;

  constructor(private readonly T: Theme, o: PseudoOptions) {
    const data = useData();
    this.lines = data.algorithm.lines;
    const fs = o.fontSize ?? 30;
    const lh = (this.lh = o.lineHeight ?? Math.round(fs * 1.6));
    const indent = o.indent ?? Math.round(fs * 1.25);
    const numW = Math.round(fs * 1.6); // line-number column
    const W = o.width;
    this.root = (<Node position={o.position} opacity={0} />) as Node;

    // caption between two rules
    const capH = Math.round(lh * 1.1);
    this.root.add(<Line points={[[0, 0], [W, 0]]} stroke={T.ink} lineWidth={2.5} />);
    const cap = this.row([['bold', `Algorithm ${o.number ?? 1}`], ['text', ' '], ...data.algorithm.title], fs, false);
    cap.position([0, capH / 2]);
    this.root.add(cap);
    this.root.add(<Line points={[[0, capH], [W, capH]]} stroke={T.ink} lineWidth={1.5} />);
    this.top = capH + Math.round(lh * 0.25);

    this.bar = (
      <Rect fill={alpha(T.highlight, 0.12)} radius={6} opacity={0} x={W / 2} width={W + 16} height={lh}>
        <Rect fill={T.highlight} width={5} radius={2.5} height={() => this.bar.height() - 8} x={() => -this.bar.width() / 2 + 2.5} />
      </Rect>
    ) as Rect;
    this.root.add(this.bar);

    this.lines.forEach((ln, i) => {
      const y = this.top + i * lh + lh / 2;
      const io = ln.n === null;
      const x = io ? 0 : numW + ln.depth * indent;
      const r = this.row(ln.parts, fs, true);
      r.position([x, y]);
      this.rows.push(r);
      this.root.add(r);
      if (!io) {
        this.root.add(
          <Txt text={String(ln.n)} x={numW - fs * 0.6} y={y} offset={[1, 0]} fontFamily={FONT.serif}
               fontSize={Math.max(FS.min, fs * 0.72)} fill={T.sub} />,
        );
      }
      // scope lines: one short rule per nesting level, joined line to line
      for (let d = 1; d <= ln.depth; d++) {
        const sx = numW + (d - 1) * indent + indent * 0.3;
        this.root.add(<Line points={[[sx, y - lh / 2], [sx, y + lh / 2]]} stroke={alpha(T.sub, 0.45)} lineWidth={1.5} />);
      }
    });
    const bottom = this.top + this.lines.length * lh + Math.round(lh * 0.3);
    this.root.add(<Line points={[[0, bottom], [W, bottom]]} stroke={T.ink} lineWidth={2.5} />);
  }

  /** Height of the whole block. */
  get height() {
    return this.top + this.lines.length * this.lh + Math.round(this.lh * 0.3);
  }

  /** One line of parts, left-aligned at its position. */
  private row(parts: Part[], fs: number, code: boolean): Layout {
    const T = this.T;
    const r = (<Layout layout direction="row" alignItems="center" offset={[-1, 0]} />) as Layout;
    for (const [kind, text] of parts) {
      if (kind === 'math') {
        r.add(<Maths tex={`{\\color{${T.ink}} ${text}}`} fontSize={fs * 1.02} />);
        continue;
      }
      const t = kind === 'fn' ? text.toUpperCase() : text;
      r.add(
        <Txt
          text={t}
          textWrap="pre"
          fontFamily={FONT.serif}
          fontSize={kind === 'fn' ? Math.max(FS.min, fs * 0.8) : fs}
          fontWeight={kind === 'kw' || kind === 'bold' ? 600 : 400}
          letterSpacing={kind === 'fn' ? fs * 0.04 : 0}
          fill={kind === 'kw' && code ? T.current : kind === 'comment' ? T.sub : T.ink}
        />,
      );
    }
    return r;
  }

  /** Index of the line matching `text` (throws if none or several). */
  at(text: string) {
    return line(this.lines, text);
  }

  /** Highlight the lines from `from` to `to` (texts, see `at`); others dim. */
  *focus(from: string, to = from, dur = DUR.move) {
    const a = this.at(from), b = this.at(to);
    const [i, j] = a <= b ? [a, b] : [b, a];
    const y = this.top + ((i + j + 1) / 2) * this.lh;
    const h = (j - i + 1) * this.lh;
    if (!this.focused) {
      this.bar.y(y);
      this.bar.height(h);
    }
    this.focused = [i, j];
    noteLines(Array.from({length: j - i + 1}, (_, k) => i + k));
    yield* all(
      this.bar.opacity(1, dur),
      this.bar.y(y, dur, EASE.move),
      this.bar.height(h, dur, EASE.move),
      ...this.rows.map((r, k) => r.opacity(k >= i && k <= j ? 1 : 0.45, dur)),
    );
  }

  *clear(dur = DUR.move) {
    this.focused = null;
    noteLines([]);
    yield* all(this.bar.opacity(0, dur), ...this.rows.map(r => r.opacity(1, dur)));
  }
}
