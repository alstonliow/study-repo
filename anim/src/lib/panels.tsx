import {noteSay} from './marks';
import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {
  Vector2,
  all,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
} from '@motion-canvas/core';
import {type Box, SPACE, UNIT, centre} from './layouts.ts';
import {watchEmpty} from './checks.ts';
import {look, tint} from './states.ts';
import {FONT, FS, Theme} from './theme';
import {roll} from './fx';
import {DUR} from './motion.ts';

/* ------------------------------------------------------------------ */
/* Array table: one column per item, one row per field (d, π, ...)      */
/* ------------------------------------------------------------------ */

/** Names (a vertex, a variable) are maths, set in italic like the graph; numbers, ∞ and – stay upright. */
const face = (text: string) => (/^[A-Za-z][A-Za-z0-9']*$/.test(text) ? FONT.math : FONT.serif);

export class ArrayTable {
  readonly root: Node;
  private readonly cells = new Map<string, Txt>();
  private readonly flashes = new Map<string, Rect>();

  constructor(
    private readonly T: Theme,
    readonly cols: string[],
    readonly rows: string[],
    private readonly o: {box: Box; cellW?: number; cellH?: number; headW?: number},
  ) {
    const cw = o.cellW ?? UNIT.cell + SPACE.s,
      ch = o.cellH ?? UNIT.row,
      hw = o.headW ?? UNIT.cell;
    const W = hw + cw * cols.length;
    const H = ch * (rows.length + 1);
    this.root = (<Node position={centre(o.box)} opacity={0} />) as Node;
    if (W > o.box.w || H > o.box.h) throw new Error(`table ${W}×${H} does not fit its region`);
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
          fontSize={FS.body}
          fill={T.sub}
        />,
      );
    });
    rows.forEach((r, j) => {
      const y = y0 + ch * (j + 1.5);
      this.root.add(
        <Txt text={r} position={[x0 + hw / 2, y]} fontFamily={FONT.math} fontSize={FS.body} fill={T.sub} />,
      );
      cols.forEach((c, i) => {
        const x = x0 + hw + cw * (i + 0.5);
        const f = (<Rect position={[x, y]} width={cw - 8} height={ch - 10} radius={8} fill={tint(T.update, 0.35)} opacity={0} />) as Rect;
        const t = (
          <Txt text="" position={[x, y]} fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} />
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
    for (const c of this.cols) this.cell(row, c).fontFamily(face(text)).text(text);
  }

  *set(row: string, col: string, text: string, color?: string, flash = true) {
    const f = this.flashes.get(row + '|' + col)!;
    if (flash) f.opacity(1);
    this.cell(row, col).fontFamily(face(text));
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
    private readonly o: {box: Box; label?: string; gap?: number; chipW?: number; fmt?: (k: number) => string},
  ) {
    this.fmt = o.fmt ?? (k => (k === Infinity ? '∞' : String(k)));
    this.root = (<Node position={[o.box.x + 2 * SPACE.l, o.box.y + o.box.h / 2]} opacity={0} />) as Node;
    this.root.add(
      <Txt text={o.label ?? 'Q'} x={-20} offset={[1, 0]} fontFamily={FONT.math} fontSize={FS.big} fill={T.sub} />,
    );
    // an empty queue says so
    watchEmpty(this.root, 'the queue', () => !this.chips.size && this.empty.opacity() < 0.5);
    this.empty = (<Txt text="= ∅" x={10} offset={[-1, 0]} fontFamily={FONT.serif} fontSize={FS.big} fill={T.sub} />) as Txt;
    this.root.add(this.empty);
  }

  private slot(i: number) {
    return new Vector2(18 + (this.o.chipW ?? 112) / 2 + i * ((this.o.chipW ?? 112) + (this.o.gap ?? SPACE.s)), 0);
  }

  chipAt(id: string) {
    const c = this.chips.get(id);
    return c ? c.box.position().add(this.root.position()) : null;
  }

  /** The first chip is the next to come out (current); keys of ∞ are idle; the rest wait (frontier). */
  private style(k: number, first: boolean) {
    const L = look(this.T, k === Infinity ? 'idle' : first ? 'current' : 'frontier');
    return {stroke: L.stroke, fill: L.fill, ink: L.ink};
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
            width={this.o.chipW ?? 112}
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
        fontSize={this.o.size ?? FS.body}
        fill={this.T.ink}
        opacity={0}
        textAlign="center"
        textWrap={this.o.width ? true : false}
        width={this.o.width ?? null}
      />
    ) as Txt;
    this.root.add(t);
    return t;
  }

  *say(text: string, dur = 0.35) {
    noteSay(text);
    const old = this.cur;
    const next = this.make(text);
    next.y(14);
    this.cur = next;
    yield* all(
      old.opacity(0, dur), // fades where it stands: the web player crops the canvas right above it
      next.opacity(1, dur),
      next.y(0, dur, easeOutCubic),
    );
    old.remove();
  }
}

/* ------------------------------------------------------------------ */
/* Dictionary strip: sorted lists of child ids → the id they were given */
/* ------------------------------------------------------------------ */

/**
 * The dictionary of canonical subtree ids (tree hashing, round 10): a row of entries `[0, 1, 2] → 3` that pop in as a new list gets
 * the next id; a lookup that succeeds lights the entry it found. One slot per entry, `max` slots across the region.
 */
export class DictStrip {
  readonly root: Node;
  private readonly entries: {id: number; pill: Rect}[] = [];
  private readonly w: number;

  constructor(private readonly T: Theme, private readonly o: {box: Box; max: number}) {
    this.root = (<Node position={centre(o.box)} />) as Node;
    this.w = o.box.w / o.max;
    const label = (<Txt text="dictionary" fontFamily={FONT.serif} fontSize={FS.min} fill={T.sub} y={-o.box.h / 2 + FS.min / 2 + 2} />) as Txt;
    this.root.add(label);
  }

  private at(k: number) {
    return -this.o.box.w / 2 + this.w * (k + 0.5);
  }

  *add(list: number[], id: number) {
    const k = this.entries.length;
    const pill = (
      <Rect x={this.at(k)} y={14} width={this.w - SPACE.s} height={UNIT.row} radius={14} fill={this.T.bg} stroke={this.T.frontier} lineWidth={3} opacity={0} scale={0.6}>
        <Txt text={`[${list.join(', ')}] → ${id}`} fontFamily={FONT.serif} fontSize={FS.min} fill={this.T.ink} />
      </Rect>
    ) as Rect;
    this.root.add(pill);
    this.entries.push({id, pill});
    yield* all(pill.opacity(1, DUR.move), pill.scale(1, DUR.move, easeOutBack));
    yield* pill.stroke(this.T.sub, DUR.move);
  }

  /** A lookup found the entry with this id. */
  *hit(id: number) {
    const e = this.entries.find(x => x.id === id)!;
    yield* e.pill.stroke(this.T.final, DUR.quick);
    yield* e.pill.stroke(this.T.sub, DUR.move);
  }
}
