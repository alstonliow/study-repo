import {Circle, Node, Rect, Txt} from '@motion-canvas/2d';
import {Vector2, all, easeOutBack} from '@motion-canvas/core';
import {ring, roll} from '../fx';
import {arc, DUR} from '../motion.ts';
import {tint} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';

/**
 * The sets view (meta/SPEC.md §18.4 item 5, round 10): beside a node of a tree, a container with the elements of a set as small coloured
 * chips (a colour's number on a disc of its colour). A container is born with one chip; when two containers merge the chips of the
 * smaller fly into the larger, a chip whose colour is already there lands on its twin and dissolves, and the larger container takes the
 * place of the vertex's own. Containers are keyed by the vertex they currently belong to.
 */
export interface SetSpot {
  /** Centre of the container as placed beside its vertex, and its width and height. */
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Box {
  root: Node;
  rect: Rect;
  chips: {colour: number; n: Node}[];
  spot: SetSpot;
  tag?: Txt;
}

export class SetBoard {
  readonly root = (<Node />) as Node;
  private readonly boxes = new Map<string, Box>();
  readonly chip: number;
  private readonly pad = 10;
  private readonly gap = 8;

  constructor(private readonly T: Theme, private readonly o: {spots: Record<string, SetSpot>; chip: number; colours: (c: number) => string}) {
    this.chip = o.chip;
  }

  /** Width and height of a container for `cap` chips at the chip size `chip`. */
  static size(cap: number, chip: number): {w: number; h: number} {
    return {w: 2 * 10 + cap * chip + (cap - 1) * 8, h: chip + 2 * 10};
  }

  private slot(k: number) {
    return new Vector2(this.pad + this.chip / 2 + k * (this.chip + this.gap), 0);
  }

  private makeChip(colour: number, at: Vector2, opacity = 1) {
    const c = this.o.colours(colour);
    return (
      <Node position={at} opacity={opacity}>
        <Circle size={this.chip} fill={tint(c, 0.22)} stroke={c} lineWidth={4} />
        <Txt text={String(colour)} fontFamily={FONT.serif} fontSize={FS.min} fill={this.T.ink} />
      </Node>
    ) as Node;
  }

  /** Absolute position of a chip. */
  private at(b: Box, k: number) {
    return b.root.position().add(this.slot(k));
  }

  has(v: string) {
    return this.boxes.has(v);
  }

  *start(v: string, colour: number) {
    const spot = this.o.spots[v];
    const rect = (<Rect width={spot.w} height={spot.h} radius={spot.h / 4} fill={this.T.bg} stroke={this.T.sub} lineWidth={3} offset={[-1, 0]} />) as Rect;
    const root = (<Node position={[spot.x - spot.w / 2, spot.y]} opacity={0} scale={0.6}>{rect}</Node>) as Node;
    const chip = this.makeChip(colour, this.slot(0));
    root.add(chip);
    this.root.add(root);
    this.boxes.set(v, {root, rect, chips: [{colour, n: chip}], spot});
    yield* all(root.opacity(1, DUR.move), root.scale(1, DUR.move, easeOutBack));
  }

  /** The two containers about to merge get the letters A and B (the call's parameters). */
  *letters(a: string, b: string, swap: boolean) {
    const names: [string, string] = swap ? ['B', 'A'] : ['A', 'B'];
    for (const [k, v] of [a, b].entries()) {
      const bx = this.boxes.get(v)!;
      if (bx.tag) setText(bx.tag, names[k]);
      else {
        bx.tag = (<Txt text={names[k]} fontFamily={FONT.math} fontSize={FS.min} fill={this.T.sub} position={[this.pad + 4, -bx.spot.h / 2 - 18]} opacity={0} />) as Txt;
        bx.root.add(bx.tag);
      }
    }
    yield* all(...[a, b].map(v => this.boxes.get(v)!.tag!.opacity(1, DUR.quick)), ...[a, b].map(v => ring(this.root, this.boxes.get(v)!.root.position().add([this.boxes.get(v)!.spot.w / 2, 0]), this.boxes.get(v)!.spot.h / 2, this.T.frontier)));
  }

  /** The letters trade places: A is now the larger container. */
  *swap(a: string, b: string) {
    const A = this.boxes.get(a)!, B = this.boxes.get(b)!;
    yield* all(roll(A.tag!, 'B', this.T.update), roll(B.tag!, 'A', this.T.update));
  }

  /** One chip of `from`'s container goes into `into`'s: to a new slot if it is new there, else onto its twin, where it dissolves. */
  *insert(from: string, into: string, colour: number, fresh: boolean) {
    const src = this.boxes.get(from)!, dst = this.boxes.get(into)!;
    const idx = src.chips.findIndex(c => c.colour === colour);
    const chip = src.chips[idx];
    src.chips.splice(idx, 1);
    const from0 = chip.n.position().add(src.root.position());
    chip.n.remove();
    const flying = this.makeChip(colour, from0);
    this.root.add(flying);
    if (fresh) {
      const slot = dst.chips.length;
      const to = this.at(dst, slot);
      yield* arc(from0, to, p => flying.position(p), DUR.travel);
      flying.remove();
      const n = this.makeChip(colour, this.slot(slot));
      dst.root.add(n);
      dst.chips.push({colour, n});
    } else {
      const twin = dst.chips.find(c => c.colour === colour)!;
      const to = this.at(dst, dst.chips.indexOf(twin));
      yield* arc(from0, to, p => flying.position(p), DUR.travel);
      yield* all(flying.opacity(0, DUR.move), flying.scale(1.5, DUR.move), ring(this.root, to, this.chip / 2, this.o.colours(colour)));
      flying.remove();
    }
  }

  /** The merge is over: the smaller container is gone; with `swap` the larger one, which was c's, moves to v's place and grows to it. */
  *merged(v: string, c: string, swap: boolean) {
    const small = this.boxes.get(swap ? v : c)!, large = this.boxes.get(swap ? c : v)!;
    this.boxes.delete(swap ? v : c);
    yield* all(small.root.opacity(0, DUR.move), small.root.scale(0.7, DUR.move), large.tag?.opacity(0, DUR.move));
    small.root.remove();
    large.tag?.remove();
    large.tag = undefined;
    if (swap) {
      this.boxes.delete(c);
      const spot = this.o.spots[v];
      large.spot = spot;
      this.boxes.set(v, large);
      yield* all(large.root.position([spot.x - spot.w / 2, spot.y], DUR.move), large.rect.width(spot.w, DUR.move), large.rect.height(spot.h, DUR.move));
    } else {
      this.boxes.delete(c);
    }
  }

  chipsOf(v: string) {
    return this.boxes.get(v)?.chips.map(c => c.colour) ?? [];
  }
}

// a letter that is already drawn changes without a roll when it has no parent yet
function setText(t: Txt, text: string) {
  t.text(text);
}
