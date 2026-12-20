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
  slack?: number; // px kept free at the right of each row when wrapping (maths widths are estimates)
  minLineHeight?: number; // the rows tighten to this (default 40)
  /** The column's height: long lines wrap, and rows tighten (down to 40 px) until the block fits. */
  height?: number;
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
  private span: [number, number][] = []; // per line: its first visual row and how many rows it has

  constructor(private readonly T: Theme, o: PseudoOptions) {
    const data = useData();
    this.lines = data.algorithm.lines;
    const fs = o.fontSize ?? 30;
    let lh = o.lineHeight ?? Math.round(fs * 1.6);
    const indent = o.indent ?? Math.round(fs * 1.25);
    const numW = Math.round(fs * 1.6); // line-number column
    const W = o.width;
    this.root = (<Node position={o.position} opacity={0} />) as Node;
    // long lines wrap at part boundaries; the rows tighten until the block fits its column
    const wrapped = this.lines.map(ln => this.wrap(ln.parts, fs, W - 16 - (o.slack ?? 0) - (ln.n === null ? 0 : numW + ln.depth * indent)));
    const total = wrapped.reduce((a, w) => a + w.length, 0);
    if (o.height) while (lh > (o.minLineHeight ?? 40) && (total + 2) * lh + lh * 0.55 > o.height) lh -= 8;
    this.lh = lh;
    this.span = [];
    let acc = 0;
    for (const w of wrapped) (this.span.push([acc, w.length]), (acc += w.length));

    // caption between two rules
    const capH = Math.round(lh * 1.1);
    // (the caption wraps too; its extra rows are not counted in the fit below, the code column has room)
    this.root.add(<Line points={[[0, 0], [W, 0]]} stroke={T.ink} lineWidth={2.5} />);
    const capRows = this.wrap([['bold', `Algorithm ${o.number ?? 1} `], ...data.algorithm.title], fs, W - 16);
    capRows.forEach((parts, k) => {
      const cap = this.row(parts, fs, false);
      cap.position([k ? indent : 0, capH / 2 + k * lh]);
      this.root.add(cap);
    });
    const capBottom = capH + (capRows.length - 1) * lh;
    this.root.add(<Line points={[[0, capBottom], [W, capBottom]]} stroke={T.ink} lineWidth={1.5} />);
    this.top = capBottom + Math.round(lh * 0.25);

    this.bar = (
      <Rect fill={alpha(T.highlight, 0.12)} radius={6} opacity={0} x={W / 2} width={W + 16} height={lh}>
        <Rect fill={T.highlight} width={5} radius={2.5} height={() => this.bar.height() - 8} x={() => -this.bar.width() / 2 + 2.5} />
      </Rect>
    ) as Rect;
    this.root.add(this.bar);

    this.lines.forEach((ln, i) => {
      const [first, count] = this.span[i];
      const y = this.top + first * lh + lh / 2;
      const io = ln.n === null;
      const x = io ? 0 : numW + ln.depth * indent;
      const group = (<Node />) as Node;
      wrapped[i].forEach((parts, k) => {
        const r = this.row(parts, fs, true);
        r.position([x + (k ? indent : 0), y + k * lh]);
        group.add(r);
      });
      this.rows.push(group);
      this.root.add(group);
      if (!io) {
        this.root.add(
          <Txt text={String(ln.n)} x={numW - fs * 0.6} y={y} offset={[1, 0]} fontFamily={FONT.serif}
               fontSize={Math.max(FS.min, fs * 0.72)} fill={T.sub} />,
        );
      }
      // scope lines: one short rule per nesting level, joined line to line
      for (let d = 1; d <= ln.depth; d++) {
        const sx = numW + (d - 1) * indent + indent * 0.3;
        this.root.add(<Line points={[[sx, y - lh / 2], [sx, y + (count - 0.5) * lh]]} stroke={alpha(T.sub, 0.45)} lineWidth={1.5} />);
      }
    });
    const bottom = this.top + total * lh + Math.round(lh * 0.3);
    this.root.add(<Line points={[[0, bottom], [W, bottom]]} stroke={T.ink} lineWidth={2.5} />);
  }

  /** Height of the whole block. */
  get height() {
    const [f, c] = this.span[this.span.length - 1] ?? [0, 0];
    return this.top + (f + c) * this.lh + Math.round(this.lh * 0.3);
  }

  /**
   * One line split into visual rows of at most `room` px: breaks fall between
   * words and between parts (a formula never breaks). Widths are measured for
   * text and estimated for maths.
   */
  private wrap(parts: Part[], fs: number, room: number): Part[][] {
    const ctx = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
    const width = (kind: string, text: string) => {
      if (kind === 'math') {
        // a binary operator or relation carries a space on each side in maths: 0.4 em more than its glyph
        const ops = (text.match(/[+\-=<>]|\\(?:le|ge|leq|geq|ne|leftarrow|gets|to|times|cdot|bmod|mod|in|cup|cap)(?![a-zA-Z])/g) ?? []).length;
        return text.replace(/\\[a-zA-Z]+/g, 'm').replace(/[{}\s]/g, '').length * fs * 0.62 + fs * 0.2 + ops * fs * 0.4;
      }
      const size = kind === 'fn' ? Math.max(FS.min, fs * 0.8) : fs;
      if (kind === 'comment' && text.includes(MARK)) return MARK_W * fs + (text.trim() === MARK ? 0 : text.replace(MARK, '').length * size * 0.45);
      if (ctx) {
        ctx.font = `${kind === 'kw' || kind === 'bold' ? 600 : 400} ${size}px ${FONT.serif}`;
        return ctx.measureText(kind === 'fn' ? text.toUpperCase() : text).width;
      }
      return text.length * size * 0.5;
    };
    const rows: Part[][] = [[]];
    let used = 0;
    const put = (kind: Part[0], text: string) => {
      const w = width(kind, text);
      if (used + w > room && rows[rows.length - 1].length) (rows.push([]), (used = 0));
      rows[rows.length - 1].push([kind, text]);
      used += w;
    };
    for (const [kind, text] of parts) {
      if (kind === 'math' && width(kind, text) > room) for (const piece of mathPieces(text)) put(kind, piece); // a formula too long for a row breaks at safe points
      else if (kind === 'math') put(kind, text);
      else for (const word of text.match(/\S+\s*|\s+/g) ?? []) put(kind, word);
    }
    return rows.map(r => r.filter((p, k) => !(k === 0 && p[0] !== 'math' && !p[1].trim() && r.length > 1)));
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
      if (kind === 'comment' && text.includes(MARK)) {
        // the ▷ is in no bundled font: it would fall back to whatever the machine has, so it is drawn as maths (MathJax paths, the same everywhere)
        const [pre, post] = text.split(MARK);
        if (pre) r.add(<Txt text={pre} textWrap="pre" fontFamily={FONT.serif} fontSize={fs} fill={T.sub} />);
        r.add(<Maths tex={`{\\color{${T.sub}} \\triangleright}`} fontSize={fs * 1.02} />);
        if (post) r.add(<Txt text={post} textWrap="pre" fontFamily={FONT.serif} fontSize={fs} fill={T.sub} />);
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
    const r0 = this.span[i][0], r1 = this.span[j][0] + this.span[j][1];
    const y = this.top + ((r0 + r1) / 2) * this.lh;
    const h = (r1 - r0) * this.lh;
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

const MARK = '▷';
const MARK_W = 1.1; // the drawn marker's width in font sizes, with its space

/** A formula cut after `\gets`, `:`, `;` and spaces outside any `{}` group: every piece is valid TeX on its own (`\{` is a symbol, not a group). */
export function mathPieces(tex: string): string[] {
  const out: string[] = [];
  let depth = 0, from = 0;
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i];
    if (c === '\\') {
      if (tex.startsWith('\\gets', i) && depth === 0) {
        out.push(tex.slice(from, i + 5));
        from = i + 5;
      }
      if (!/[a-zA-Z]/.test(tex[i + 1] ?? 'a')) i++; // an escaped symbol (`\{`, `\ `) is not a group or a break
      continue;
    }
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if ((c === ':' || c === ';') && depth === 0) {
      out.push(tex.slice(from, i + 1));
      from = i + 1;
    }
  }
  out.push(tex.slice(from));
  return out.map(x => x.trim()).filter(Boolean);
}
