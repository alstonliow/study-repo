// Interval search: the interval tree with the max of every subtree inside its node, and under it a number line with the query
// bar and the bar of the interval at x, so the overlap test is seen as two bars that touch or do not.
import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import {all} from '@motion-canvas/core';
import type {TreeEvent} from '../families/tree-events.ts';
import {DUR, EASE} from '../motion.ts';
import {look, type State} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';
import type {Box} from '../layouts.ts';
import {augScene} from './augtree';
import {AugView} from './augview';
import algorithm, {example, id, label, maxOf, overlaps, type I} from '../../../scenes/fig-interval-trees-1.algo.ts';

const flat = (n?: I): I[] => (n ? [...flat(n.l), n, ...flat(n.r)] : []);
const byId = new Map(flat(example.tree).map(n => [id(n), n]));
const parent = new Map<string, string>(flat(example.tree).flatMap(n => [n.l, n.r].filter((c): c is I => !!c).map(c => [id(c), id(n)] as [string, string])));

class Line30 {
  readonly root = (<Node />) as Node;
  private readonly q: Rect;
  private readonly x: Rect;
  private readonly u: number;
  private readonly x0: number;
  private readonly rowQ: number;
  private readonly rowX: number;
  constructor(private readonly T: Theme, box: Box) {
    this.x0 = box.x + 96;
    this.u = (box.w - 150) / 30;
    this.rowQ = box.y + 30;
    this.rowX = box.y + 82;
    const axis = box.y + 128;
    this.root.add(<Line points={[[this.x0, axis], [this.x0 + 30 * this.u, axis]]} stroke={T.sub} lineWidth={3} />);
    for (let t = 0; t <= 30; t += 5) {
      this.root.add(<Line points={[[this.x0 + t * this.u, axis - 7], [this.x0 + t * this.u, axis + 7]]} stroke={T.sub} lineWidth={3} />);
      if (t % 10 === 0) this.root.add(<Txt text={String(t)} fontFamily={FONT.serif} fontSize={FS.min} fill={T.sub} position={[this.x0 + t * this.u, axis + 28]} />);
    }
    this.root.add(<Txt text="i" fontFamily={FONT.serif} fontStyle="italic" fontSize={FS.label} fill={T.ink} position={[box.x + 40, this.rowQ]} />);
    this.root.add(<Txt text="x" fontFamily={FONT.serif} fontStyle="italic" fontSize={FS.label} fill={T.ink} position={[box.x + 40, this.rowX]} />);
    const bar = (y: number) => (<Rect height={30} radius={8} offset={[-1, 0]} position={[this.x0, y]} width={10} opacity={0} lineWidth={4} />) as Rect;
    this.q = bar(this.rowQ);
    this.x = bar(this.rowX);
    this.root.add(this.q);
    this.root.add(this.x);
  }
  private paint(r: Rect, s: State, dur = DUR.move) {
    const L = look(this.T, s);
    r.lineDash(L.dash);
    return all(r.stroke(L.stroke, dur), r.fill(L.bar, dur), r.lineWidth(L.width * 0.6, dur));
  }
  private place(r: Rect, lo: number, hi: number, dur: number) {
    return all(r.x(this.x0 + lo * this.u, dur, EASE.move), r.width(Math.max(12, (hi - lo) * this.u), dur, EASE.move));
  }
  *query(lo: number, hi: number) {
    this.x.opacity(0);
    if (this.q.opacity() === 0) {
      yield* this.paint(this.q, 'frontier', 0);
      this.q.x(this.x0 + lo * this.u).width(Math.max(12, (hi - lo) * this.u));
      yield* this.q.opacity(1, DUR.quick);
    } else yield* this.place(this.q, lo, hi, DUR.move);
  }
  *at(lo: number, hi: number, verdict: State) {
    yield* this.paint(this.x, 'current', 0);
    if (this.x.opacity() === 0) {
      this.x.x(this.x0 + lo * this.u).width(Math.max(12, (hi - lo) * this.u));
      yield* this.x.opacity(1, DUR.quick);
    } else yield* this.place(this.x, lo, hi, DUR.move);
    yield* this.paint(this.x, verdict);
  }
}

export function* intervalScene(view: View2D) {
  yield* augScene(view, {
    algorithm, input: example, aux: 200,
    intro: 'Search for an interval that overlaps i: test the node, then follow the stored max to the side that can still reach i.',
    setup: ({T, F}) => {
      const st = F.L.stage;
      const tree = new AugView(T, {...st, x: st.x + 90, w: st.w - 110}, {boxed: true, radius: 48, keyW: 128, keyH: 96});
      const bars = new Line30(T, F.L.aux!);
      F.put('stage', tree.root).put('aux', bars.root);
      let q: [number, number] = example.queries[0];
      let last = '';
      return {
        tree,
        after: e => {
          if (e.t === 'op') {
            q = [Number(e.op.args[0]), Number(e.op.args[1])];
            return (function* () {
              yield* tree.reset();
              yield* bars.query(q[0], q[1]);
            })();
          }
          if (e.t === 'visit') {
            last = e.id;
            const n = byId.get(e.id)!;
            return bars.at(n.lo, n.hi, overlaps(n, q) ? 'final' : 'reject');
          }
          if (e.t === 'compare') return tree.mark([e.id], 'reject');
          if (e.t === 'found' && !e.id) return (function* () { yield* tree.mark([last], 'reject'); yield* tree.setNode(last, 'reject'); })();
          return undefined;
        },
      };
    },
    beats: events => {
      // per event: its query, the node count of the walk, how it arrived
      const qOf = new Map<TreeEvent, [number, number]>(), steps = new Map<TreeEvent, number>(), first = new Set<TreeEvent>();
      let q: [number, number] = example.queries[0], n = 0, prev: TreeEvent | null = null;
      for (const e of events) {
        if (e.t === 'op') (q = [Number(e.op.args[0]), Number(e.op.args[1])]), (n = 0);
        if (e.t === 'visit') {
          n++;
          if (prev?.t === 'op') first.add(e);
        }
        qOf.set(e, q);
        steps.set(e, n);
        prev = e;
      }
      const node = (e: TreeEvent) => byId.get((e as {id: string}).id)!;
      const test = (x: I, qq: [number, number]) => {
        const a = `${x.lo} ≤ ${qq[1]}`, b = `${qq[0]} ≤ ${x.hi}`;
        const ok = (c: boolean, t: string) => `${t} ${c ? 'holds' : 'fails'}`;
        return `${ok(x.lo <= qq[1], a)}, ${ok(qq[0] <= x.hi, b)}`;
      };
      const keys = new Map<TreeEvent, string>();
      const maxes = events.filter(e => e.t === 'field');
      const compares = events.filter(e => e.t === 'compare'), founds = events.filter(e => e.t === 'found');
      keys.set(events[0], 'The interval tree of the example: search by the interval\'s low end, every node also stores the largest high end below it.');
      keys.set(maxes[maxes.length - 1], 'The max of a node is the largest of its own high end and the max of its children; the root stores 30.');
      keys.set(compares[0], 'No overlap at 16: the left subtree reaches up to 23, which is at least 22, so an overlap may be there. Go left.');
      keys.set(compares[1], 'At 8–9 the left subtree reaches only 10, less than 22: nothing there can overlap. Go right, to 15–23.');
      keys.set(founds[0], `[15,23] overlaps [22,25]: found after ${steps.get(founds[0])} nodes.`);
      keys.set(compares.filter(e => qOf.get(e)![0] === 11)[1], 'For [11, 14] the left max is 10, below 11: again the right side.');
      keys.set(founds[1], 'At [15,23] the test fails and there is no left child: x becomes nil. No stored interval overlaps [11, 14].');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {
          build: '^Input', field: '^Input', op: '#1',
          visit: e => (first.has(e) ? ['#1', '#2'] : '#2'),
          compare: e => ((e as {result: string}).result === '>' ? ['#5', '#6'] : ['#3', '#4']),
          found: e => ((e as {id: string | null}).id ? '#9' : ['#6', '#9']), done: '#9',
        },
        say: {
          field: e => {
            const x = node(e), parts = [x.hi, ...[x.l, x.r].filter((c): c is I => !!c).map(c => maxOf(c))];
            return `max of ${label(x)} = max{${parts.join(', ')}} = ${(e as {value: number}).value}.`;
          },
          op: e => `Search for an interval overlapping [${(e as {op: {args: number[]}}).op.args.join(', ')}].`,
          visit: e => {
            const x = node(e), qq = qOf.get(e)!, ok = overlaps(x, qq);
            return `x = ${label(x)}: ${test(x, qq)}${ok ? ': the bars touch, overlap.' : ': the bars miss each other.'}`;
          },
          compare: e => {
            const x = node(e), m = maxOf(x.l), qq = qOf.get(e)!;
            return m >= qq[0] ? `Left max ${m} ≥ low ${qq[0]}: go left.` : `Left max ${m} < low ${qq[0]}: nothing on the left reaches ${qq[0]}, go right.`;
          },
          found: e => {
            const x = (e as {id: string | null}).id;
            const qq = qOf.get(e)!;
            return x ? `Return ${label(byId.get(x)!)}, after ${steps.get(e)} nodes.` : `x is nil: return nil. No interval overlaps [${qq[0]}, ${qq[1]}].`;
          },
          done: () => 'Two searches: one hit, one nil.',
        },
        key: {build: key, field: key, compare: key, found: key},
        slow: {build: slow, field: slow, compare: slow, found: slow},
      };
    },
  });
}
