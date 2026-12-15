// Counting keys in [a, b] by subtree sizes: the search tree with a size in every node, and under it the sorted keys as a strip
// whose cells take the state of the walk's counted keys; the two calls and their difference in the row below.
import {Line, Node, Rect, Txt} from '@motion-canvas/2d';
import type {View2D} from '@motion-canvas/2d';
import {all, type ThreadGenerator} from '@motion-canvas/core';
import {roll} from '../fx';
import type {TreeEvent, TreeShape} from '../families/tree-events.ts';
import {DUR} from '../motion.ts';
import {look, type State} from '../states.ts';
import {FONT, FS, type Theme} from '../theme';
import {augScene} from './augtree';
import {AugView} from './augview';
import algorithm, {example, keysOf} from '../../../scenes/fig-range-trees-1.algo.ts';

const num = (id: string) => id.slice(1);

class Strip {
  readonly root = (<Node />) as Node;
  private readonly cell = new Map<string, Rect>();
  private readonly counters: Txt[];
  constructor(private readonly T: Theme, private readonly box: {x: number; y: number; w: number; h: number}) {
    this.counters = [0, 1, 2].map(i => (
      <Txt fontFamily={FONT.serif} fontSize={FS.body} fill={T.ink} offset={[-1, 0]} opacity={0}
           position={[box.x + 8 + [0, 372, 740][i], box.y + box.h - 34]} />) as Txt);
    this.root.add(this.counters);
  }
  style(c: Rect, s: State, dur = DUR.move) {
    const L = look(this.T, s);
    c.lineDash(L.dash);
    return all(c.stroke(L.stroke, dur), c.fill(L.fill, dur), c.lineWidth(L.width, dur), (c.children()[0] as Txt).fill(L.ink, dur));
  }
  /** One cell per key, centred under its node. */
  *build(at: Record<string, number>, a: number, b: number, hi: number) {
    const T = this.T, y = this.box.y + 34;
    for (const [id, x] of Object.entries(at)) {
      const L = look(T, 'idle');
      const c = (<Rect width={64} height={60} radius={10} position={[x, y]} fill={L.fill} stroke={L.stroke} lineWidth={L.width} opacity={0}>
        <Txt text={num(id)} fontFamily={FONT.serif} fontSize={FS.label} fill={L.ink} /></Rect>) as Rect;
      this.cell.set(id, c);
      this.root.add(c);
    }
    // the range [a, b] as a bracket under the cells; b may fall between two keys
    const xs = Object.entries(at).map(([id, x]) => [Number(num(id)), x] as const).sort((p, q) => p[0] - q[0]);
    const x0 = xs.find(p => p[0] >= a)![1] - 34;
    const last = xs.filter(p => p[0] <= b).pop()!, next = xs.find(p => p[0] > b);
    const x1 = next ? (last[1] + next[1]) / 2 : last[1] + 34;
    const by = y + 46;
    const br = (<Line points={[[x0, by - 12], [x0, by], [x1, by], [x1, by - 12]]} stroke={T.sub} lineWidth={4} lineCap="round" lineJoin="round" opacity={0} />) as Line;
    const lab = (<Txt text={`[${a}, ${b}]`} fontFamily={FONT.serif} fontSize={FS.min} fill={T.sub} position={[(x0 + x1) / 2, by + 26]} opacity={0} />) as Txt;
    this.root.add(br);
    this.root.add(lab);
    yield* all(...[...this.cell.values()].map(c => c.opacity(1, DUR.move)), br.opacity(1, DUR.move), lab.opacity(1, DUR.move));
  }
  *state(ids: string[], s: State) {
    yield* all(...ids.map(id => this.style(this.cell.get(id)!, s)));
  }
  *counter(i: number, text: string) {
    const t = this.counters[i];
    if (t.opacity() === 0) {
      t.text(text);
      yield* t.opacity(1, DUR.quick);
    } else yield* roll(t, text, undefined, DUR.move);
  }
}

export function* rangeScene(view: View2D) {
  yield* augScene(view, {
    algorithm, input: example, aux: 200,
    intro: 'Counting the keys in [5, 12]: two walks down, each adding whole subtrees from their stored sizes.',
    setup: ({T, F, events}) => {
      const st = F.L.stage;
      const tree = new AugView(T, {...st, w: st.w - 20}, {radius: 48, skip: ['r']});
      const strip = new Strip(T, F.L.aux!);
      F.put('stage', tree.root).put('aux', strip.root);
      const shape = (events[0] as Extract<TreeEvent, {t: 'build'}>).tree;
      const kidsOf = (id: string): string[] => {
        const n = shape.nodes[id];
        return [id, ...n.children.flatMap(c => (c ? kidsOf(c) : []))];
      };
      const left = (id: string) => (shape.nodes[id].children[0] ? kidsOf(shape.nodes[id].children[0]!) : []);
      let call = 0;
      const ops = events.filter(e => e.t === 'op');
      return {
        tree,
        after: e => {
          if (e.t === 'build') {
            const at = Object.fromEntries(Object.keys(shape.nodes).map(id => [id, tree.pos(id).x]));
            return strip.build(at, example.a, example.b, 0);
          }
          if (e.t === 'op') {
            call++;
            const [x, op] = e.op.args;
            return (function* () {
              yield* tree.unmark();
              yield* strip.counter(call - 1, `below(${x}, ${op}) = 0`);
            })();
          }
          if (e.t === 'field' && e.name === 'r') {
            const ids = [e.id, ...left(e.id)];
            const s = call === 1 ? 'final' : 'reject';
            const [x, op] = (ops[call - 1] as Extract<TreeEvent, {t: 'op'}>).op.args;
            return (function* () {
              yield* all(tree.mark(ids, s), strip.state(ids, s), strip.counter(call - 1, `below(${x}, ${op}) = ${e.value}`));
            })();
          }
          return undefined;
        },
      };
    },
    beats: events => {
      const shape = (events[0] as Extract<TreeEvent, {t: 'build'}>).tree;
      const ops = events.filter((e): e is Extract<TreeEvent, {t: 'op'}> => e.t === 'op');
      // per event: its call, and whether a compare went on to count
      const callOf = new Map<TreeEvent, number>(), counted = new Set<TreeEvent>(), firstVisit = new Set<TreeEvent>(), afterNo = new Set<TreeEvent>();
      const finalR: number[] = [0, 0];
      let call = -1, prev: TreeEvent | null = null;
      events.forEach((e, i) => {
        if (e.t === 'op') call++;
        callOf.set(e, call);
        if (e.t === 'compare' && events[i + 1]?.t === 'field') counted.add(e);
        if (e.t === 'visit' && prev?.t === 'op') firstVisit.add(e);
        if (e.t === 'visit' && prev?.t === 'compare' && !counted.has(prev)) afterNo.add(e);
        if (e.t === 'field' && e.name === 'r') finalR[call] = e.value as number;
        prev = e;
      });
      const arg = (e: TreeEvent) => ops[callOf.get(e)!].op.args as [number, string];
      const sizeOf = (id: string) => {
        const f = events.find(q => q.t === 'field' && q.name === 'size' && q.id === id) as Extract<TreeEvent, {t: 'field'}>;
        return Number(f.value);
      };
      const leftSize = (id: string) => {
        const l = shape.nodes[id].children[0];
        return l ? sizeOf(l) : 0;
      };
      const keys = new Map<TreeEvent, string>();
      const lastSize = events.filter(e => e.t === 'field' && e.name === 'size').pop()!;
      keys.set(events[0], 'The search tree of the figure: 14 keys, no 12.');
      keys.set(lastSize, 'Every node stores the size of its subtree, itself included: the root stores 14.');
      const rs = events.filter(e => e.t === 'field' && e.name === 'r');
      const founds = events.filter(e => e.t === 'found');
      keys.set(rs[0], 'First step right: the node 8 and its whole left subtree are at most 12, 8 keys at once from the stored size 7.');
      keys.set(founds[0], `The walk for b ended: ${finalR[0]} keys are at most 12, the nodes marked in green.`);
      keys.set(rs.filter(e => callOf.get(e) === 1)[0], 'The walk for a counts the keys below 5: the left subtree of 4 and 4 itself.');
      keys.set(founds[1], `${finalR[1]} keys are below 5: they are subtracted, dashed red.`);
      const done = events[events.length - 1];
      keys.set(done, `${finalR[0]} − ${finalR[1]} = ${finalR[0] - finalR[1]}: the keys 5 to 11 lie in [5, 12].`);
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      return {
        lines: {
          build: '^Input', field: e => (e.name === 'size' ? '^Input' : '#6'), op: '#1',
          visit: e => (firstVisit.has(e) ? '#3' : afterNo.has(e) ? '#8' : '#4'),
          compare: '#5', found: '#11', done: '#1',
        },
        say: {
          field: e => {
            if (e.name === 'size') {
              const n = shape.nodes[e.id].children;
              const part = (c: string | null) => (c ? sizeOf(c) : 0);
              return `size of ${num(e.id)} = ${part(n[0])} + ${part(n[1])} + 1 = ${e.value}.`;
            }
            const l = leftSize(e.id);
            return `Count the left subtree of ${num(e.id)} (${l} ${l === 1 ? 'key' : 'keys'}) and ${num(e.id)} itself: r becomes ${e.value}. Then go right.`;
          },
          op: e => {
            const [x, op] = arg(e);
            return `below(${x}, ${op}): the number of keys ${op} ${x}, found by one walk from the root.`;
          },
          visit: e => (firstVisit.has(e) ? `r = 0; X is the root ${num(e.id)}.` : `X is now ${num(e.id)}.`),
          compare: e => {
            const [x, op] = arg(e);
            const yes = counted.has(e);
            return `${num(e.id)} ${op} ${x}? ${yes ? 'Yes: it and all keys left of it count.' : `No: ${num(e.id)} and everything right of it is too big, go left.`}`;
          },
          found: e => `X is none: return r = ${finalR[callOf.get(e)!]}.`,
          done: () => `below(12, ≤) − below(5, <) = ${finalR[0]} − ${finalR[1]} = ${finalR[0] - finalR[1]}.`,
        },
        key: {build: key, field: key, found: key, done: key},
        slow: {build: slow, field: slow, found: slow, done: slow},
      };
    },
  });
}
