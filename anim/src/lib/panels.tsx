import {Code, CodeHighlighter, Line, Node, Rect, Txt, lines} from '@motion-canvas/2d';
import {
  BBox,
  Vector2,
  all,
  easeInOutCubic,
  easeOutCubic,
} from '@motion-canvas/core';
import {FONT, Theme, alpha} from './theme';
import {roll} from './fx';

/* ------------------------------------------------------------------ */
/* Pseudocode                                                          */
/* ------------------------------------------------------------------ */

/** Colours pseudocode: keywords, PROCEDURES, ∞/numbers, comments. */
class PseudoHighlighter implements CodeHighlighter<(string | null)[]> {
  constructor(private readonly T: Theme) {}
  initialize() {
    return true;
  }
  prepare(code: string) {
    const T = this.T;
    const colors: (string | null)[] = Array.from({length: code.length}, () => T.ink);
    const paint = (re: RegExp, c: string) => {
      for (const m of code.matchAll(re)) for (let i = 0; i < m[0].length; i++) colors[m.index! + i] = c;
    };
    paint(/\b(for|each|while|if|then|do|return|and|or|not|in|to)\b/g, T.current);
    paint(/\b[A-Z][A-Z]+(?:-[A-Z]+)*\b/g, T.update);
    paint(/[∞∅]|\b\d+\b|nil/g, T.frontier);
    paint(/[←<≠≤≥+]/g, T.sub);
    paint(/▷.*$/gm, T.sub);
    return colors;
  }
  highlight(index: number, cache: (string | null)[]) {
    let n = 1;
    while (index + n < cache.length && cache[index + n] === cache[index]) n++;
    return {color: cache[index], skipAhead: n};
  }
  tokenize(code: string) {
    return code.match(/[A-Za-z0-9_-]+|\s+|./gu) ?? [];
  }
}

export class CodePanel {
  readonly root: Rect;
  readonly code: Code;
  private readonly bar: Rect;

  constructor(
    private readonly T: Theme,
    src: string,
    o: {position: [number, number]; width: number; height: number; fontSize?: number},
  ) {
    this.root = (
      <Rect
        position={o.position}
        width={o.width}
        height={o.height}
        radius={20}
        fill={T.panel}
        stroke={T.name === 'light' ? T.faint : null}
        lineWidth={2}
        opacity={0}
        clip
      />
    ) as Rect;
    this.bar = (
      <Rect fill={alpha(T.frontier, 0.13)} radius={8} opacity={0} width={o.width - 32} height={10}>
        <Rect fill={T.frontier} width={6} radius={3} height={() => this.bar.height() - 10} x={() => -this.bar.width() / 2 + 3} />
      </Rect>
    ) as Rect;
    this.code = (
      <Code
        code={src}
        highlighter={new PseudoHighlighter(T)}
        fontFamily={FONT.mono}
        fontSize={o.fontSize ?? 27}
        offset={[-1, -1]}
        position={[-o.width / 2 + 44, -o.height / 2 + 32]}
      />
    ) as Code;
    this.root.add(this.bar);
    this.root.add(this.code);
  }

  private box(from: number, to: number) {
    const boxes = this.code.getSelectionBBox(lines(from, to));
    const m = this.code.localToParent();
    const pts = boxes.flatMap(b => [b.topLeft, b.bottomRight]).map(p => p.transformAsPoint(m));
    return BBox.fromPoints(...pts);
  }

  /** Highlight lines [from, to] (0-based): a bar slides there, other lines dim. */
  *focus(from: number, to = from, dur = 0.35) {
    const b = this.box(from, to);
    const first = this.bar.opacity() === 0;
    if (first) {
      this.bar.y(b.center.y);
      this.bar.height(b.height + 12);
    }
    yield* all(
      this.bar.opacity(1, dur),
      this.bar.y(b.center.y, dur, easeInOutCubic),
      this.bar.height(b.height + 12, dur, easeInOutCubic),
      this.code.selection(lines(from, to), dur),
    );
  }

  *clear(dur = 0.35) {
    yield* all(this.bar.opacity(0, dur), this.code.selection(lines(0, Infinity), dur));
  }
}

/* ------------------------------------------------------------------ */
/* Array table: one column per item, one row per field (d, π, ...)      */
/* ------------------------------------------------------------------ */

export class ArrayTable {
  readonly root: Node;
  private readonly cells = new Map<string, Txt>();
  private readonly flashes = new Map<string, Rect>();

  constructor(
    private readonly T: Theme,
    readonly cols: string[],
    readonly rows: string[],
    private readonly o: {position: [number, number]; cellW?: number; cellH?: number; headW?: number},
  ) {
    const cw = o.cellW ?? 100,
      ch = o.cellH ?? 64,
      hw = o.headW ?? 72;
    const W = hw + cw * cols.length;
    const H = ch * (rows.length + 1);
    this.root = (<Node position={o.position} opacity={0} />) as Node;
    const x0 = -W / 2,
      y0 = -H / 2;
    // grid: horizontal rules under the header and between rows
    for (let r = 1; r <= rows.length; r++) {
      this.root.add(
        <Line
          points={[
            [x0, y0 + r * ch],
            [x0 + W, y0 + r * ch],
          ]}
          stroke={T.faint}
          lineWidth={r === 1 ? 2.5 : 1.5}
        />,
      );
    }
    this.root.add(
      <Line points={[[x0 + hw, y0 + 10], [x0 + hw, y0 + H - 10]]} stroke={T.faint} lineWidth={1.5} />,
    );
    cols.forEach((c, i) => {
      this.root.add(
        <Txt
          text={c}
          position={[x0 + hw + cw * (i + 0.5), y0 + ch / 2]}
          fontFamily={FONT.math}
          fontSize={36}
          fill={T.sub}
        />,
      );
    });
    rows.forEach((r, j) => {
      const y = y0 + ch * (j + 1.5);
      this.root.add(
        <Txt text={r} position={[x0 + hw / 2, y]} fontFamily={FONT.math} fontSize={36} fill={T.sub} />,
      );
      cols.forEach((c, i) => {
        const x = x0 + hw + cw * (i + 0.5);
        const f = (<Rect position={[x, y]} width={cw - 8} height={ch - 10} radius={8} fill={T.update} opacity={0} />) as Rect;
        const t = (
          <Txt text="" position={[x, y]} fontFamily={FONT.serif} fontSize={36} fill={T.ink} />
        ) as Txt;
        this.root.add(f);
        this.root.add(t);
        this.cells.set(r + '|' + c, t);
        this.flashes.set(r + '|' + c, f);
      });
    });
  }

  cell(row: string, col: string) {
    return this.cells.get(row + '|' + col)!;
  }

  /** Cell centre in the parent's coordinates. */
  at(row: string, col: string) {
    return this.cell(row, col).position().add(this.root.position());
  }

  fillRow(row: string, text: string) {
    for (const c of this.cols) this.cell(row, c).text(text);
  }

  *set(row: string, col: string, text: string, color?: string, flash = true) {
    const f = this.flashes.get(row + '|' + col)!;
    if (flash) f.fill(alpha(this.T.update, 0.35)).opacity(1);
    yield* all(roll(this.cell(row, col), text, color), flash ? f.opacity(0, 1.1, easeOutCubic) : undefined);
  }

  *color(row: string, col: string, color: string, dur = 0.4) {
    yield* this.cell(row, col).fill(color, dur);
  }
}

/* ------------------------------------------------------------------ */
/* Priority queue: chips kept sorted by key                            */
/* ------------------------------------------------------------------ */

interface Chip {
  box: Rect;
  key: Txt;
}

export class QueueView {
  readonly root: Node;
  private readonly chips = new Map<string, Chip>();
  private readonly fmt: (k: number) => string;
  private readonly empty: Txt;

  constructor(
    private readonly T: Theme,
    private readonly o: {position: [number, number]; label?: string; gap?: number; chipW?: number; fmt?: (k: number) => string},
  ) {
    this.fmt = o.fmt ?? (k => (k === Infinity ? '∞' : String(k)));
    this.root = (<Node position={o.position} opacity={0} />) as Node;
    this.root.add(
      <Txt text={o.label ?? 'Q'} x={-20} offset={[1, 0]} fontFamily={FONT.math} fontSize={40} fill={T.sub} />,
    );
    this.empty = (<Txt text="= ∅" x={10} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={40} fill={T.sub} opacity={0} />) as Txt;
    this.root.add(this.empty);
  }

  private slot(i: number) {
    return new Vector2(18 + (this.o.chipW ?? 96) / 2 + i * ((this.o.chipW ?? 96) + (this.o.gap ?? 14)), 0);
  }

  chipAt(id: string) {
    const c = this.chips.get(id);
    return c ? c.box.position().add(this.root.position()) : null;
  }

  private style(k: number, first: boolean) {
    const T = this.T;
    if (k === Infinity) return {stroke: T.faint, fill: alpha(T.faint, 0.0), ink: T.sub};
    if (first) return {stroke: T.current, fill: alpha(T.current, 0.16), ink: T.ink};
    return {stroke: T.frontier, fill: alpha(T.frontier, 0.12), ink: T.ink};
  }

  /** Show exactly these (id, key) pairs, sorted by key; chips slide to their slots. */
  *update(entries: [string, number][], dur = 0.5) {
    const sorted = [...entries].sort((a, b) => a[1] - b[1]);
    const anims = [];
    const live = new Set(sorted.map(e => e[0]));
    for (const [id, c] of this.chips) {
      if (!live.has(id)) {
        this.chips.delete(id);
        anims.push(
          (function* () {
            yield* all(c.box.opacity(0, dur * 0.6), c.box.scale(0.6, dur * 0.6));
            c.box.remove();
          })(),
        );
      }
    }
    sorted.forEach(([id, k], i) => {
      const st = this.style(k, i === 0);
      let c = this.chips.get(id);
      if (!c) {
        const key = (
          <Txt text={this.fmt(k)} x={20} fontFamily={FONT.serif} fontSize={32} fill={st.ink} />
        ) as Txt;
        const box = (
          <Rect
            position={this.slot(i).addY(30)}
            width={this.o.chipW ?? 96}
            height={56}
            radius={28}
            stroke={st.stroke}
            fill={st.fill}
            lineWidth={3}
            opacity={0}
          >
            <Txt text={id} x={-20} fontFamily={FONT.math} fontSize={34} fill={this.T.ink} />
            {key}
          </Rect>
        ) as Rect;
        this.root.add(box);
        c = {box, key};
        this.chips.set(id, c);
      }
      const cc = c;
      anims.push(
        all(
          cc.box.position(this.slot(i), dur, easeInOutCubic),
          cc.box.opacity(1, dur),
          cc.box.stroke(st.stroke, dur),
          cc.box.fill(st.fill, dur),
          cc.key.text() === this.fmt(k) ? undefined : roll(cc.key, this.fmt(k), st.ink, dur),
        ),
      );
    });
    anims.push(this.empty.opacity(sorted.length ? 0 : 1, dur));
    yield* all(...anims);
  }
}

/* ------------------------------------------------------------------ */
/* Caption: one line of narration, cross-faded                         */
/* ------------------------------------------------------------------ */

export class Caption {
  readonly root: Node;
  private cur: Txt;

  constructor(private readonly T: Theme, private readonly o: {position: [number, number]; size?: number; width?: number}) {
    this.root = (<Node position={o.position} />) as Node;
    this.cur = this.make('');
  }

  private make(text: string) {
    const t = (
      <Txt
        text={text}
        fontFamily={FONT.serif}
        fontSize={this.o.size ?? 38}
        fill={this.T.ink}
        opacity={0}
        textAlign="center"
      />
    ) as Txt;
    this.root.add(t);
    return t;
  }

  *say(text: string, dur = 0.35) {
    const old = this.cur;
    const next = this.make(text);
    next.y(14);
    this.cur = next;
    yield* all(
      old.opacity(0, dur),
      old.y(-14, dur),
      next.opacity(1, dur),
      next.y(0, dur, easeOutCubic),
    );
    old.remove();
  }
}
