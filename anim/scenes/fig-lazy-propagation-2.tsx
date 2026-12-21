// Lazy propagation on a = (1, 2, 3, 4) (exm-lazy-propagation-1): update(0, 3, 5) stops at the root and leaves a tag; query(0, 1) pushes the
// tag to the two children before it descends, so their values are true.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {segScene} from '../src/lib/scenes/segtree';
import algorithm, {example} from './fig-lazy-propagation-2.algo.ts';
import {span} from './fig-segment-trees-2.algo.ts';

type Shape = Extract<TreeEvent, {t: 'shape'}>;
const range = (id: string) => `[${span(id).join(', ')}]`;
const disjoint = (id: string, [i, j]: number[]) => j < span(id)[0] || span(id)[1] < i;
const inside = (id: string, [i, j]: number[]) => i <= span(id)[0] && span(id)[1] <= j;

export default makeScene2D(function* (view) {
  yield* segScene(view, {
    algorithm, input: example,
    intro: 'A range change stops at the first node inside the range and leaves a tag there; the tag moves down only when a later walk needs the children.',
    procedures: [[1, 6], [7, 18], [19, 28]],
    vars: ['v', 'arg', 'res'],
    leaf: id => (span(id)[0] === span(id)[1] ? String(span(id)[0]) : null),
    after: ({F, tree}) => {
      let res = 0, last = '', querying = false, qArgs: number[] = [];
      return e => {
        const V = F.vars!;
        if (e.t === 'op')
          return (function* () {
            const a = e.op.args as number[];
            querying = e.op.op === 'query';
            qArgs = a;
            yield* tree.unmark();
            yield* V.set('arg', querying ? `[${a[0]}, ${a[1]}]` : `[${a[0]}, ${a[1]}] += ${a[2]}`);
            if (querying) yield* V.set('res', 0);
          })();
        if (e.t === 'visit')
          return (function* () {
            last = e.id;
            yield* V.set('v', range(e.id));
            if (querying && disjoint(e.id, qArgs)) yield* tree.mark([e.id], 'reject');
          })();
        if (e.t === 'found' && e.id)
          return (function* () {
            res += Number(tree.keys(e.id)[0]);
            yield* V.set('v', range(e.id));
            yield* tree.mark([e.id], 'final');
            yield* V.set('res', res);
          })();
        if (e.t === 'found' && last) return tree.setNode(last, 'idle');
        return undefined;
      };
    },
    beats: events => {
      const val = (e: TreeEvent, id: string) => (e as Shape).tree.nodes[id].keys[0];
      const shapes = events.filter((e): e is Shape => e.t === 'shape');
      const ui = events.findIndex(e => e.t === 'op'), qi = events.findIndex((e, k) => e.t === 'op' && k > ui);
      const pushShapes = shapes.filter(e => events.indexOf(e) > qi);
      const firstTag = events.find(e => e.t === 'field')!;
      const qOp = events[qi] as Extract<TreeEvent, {t: 'op'}>;
      const qa = qOp.op.args as number[];
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'The tree of sums over a = (1, 2, 3, 4): every node stores the sum of its interval, and every tag is 0.');
      keys.set(firstTag, `The root lies inside [0, 3]: add 5 · 4 to its sum, which is now ${val(shapes[0], 'n0_3')}, record t = 5 and stop. Nothing below changed.`);
      keys.set(events[qi], `query(${qa[0]}, ${qa[1]}): the root is only partly inside, and the children behind it are stale. Push the tag first.`);
      keys.set(pushShapes[pushShapes.length - 1], `The tag moved down: [0, 1] is now ${val(pushShapes[0], 'n0_1')} and [2, 3] is ${val(pushShapes[1], 'n2_3')}, both with t = 5; the root's tag is 0.`);
      keys.set(events.find((e, k) => e.t === 'found' && e.id && k > qi)!, 'The node [0, 1] lies inside the range and its stored value is true: it is the answer.');
      keys.set(events.find((e, k) => e.t === 'found' && !e.id && k > qi)!, 'The sum of positions 0 and 1 is 13 = 6 + 7, and the right half was never touched.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      const phase = (e: TreeEvent) => (events.indexOf(e) < qi ? 'update' : 'query');
      return {
        lines: {
          build: '^Input', op: e => (e.op.op === 'update' ? '#7' : '#19'),
          visit: e => {
            const a = phase(e) === 'update' ? [0, 3] : qa;
            if (phase(e) === 'update') return disjoint(e.id, a) ? ['#8', '#9'] : inside(e.id, a) ? '#11' : '#15';
            return disjoint(e.id, a) ? ['#20', '#21'] : '#26';
          },
          shape: e => (e.how === 'merge' ? '#17' : '#2'),
          field: e => (e.value === 't = 0' ? '#5' : '#2'),
          found: e => (e.id ? ['#23', '#24'] : '#27'), done: '#7',
        },
        say: {
          build: () => 'Sums of intervals, as in a segment tree.',
          op: e => (e.op.op === 'update' ? 'update(0, 3, 5): add 5 to every position.' : `query(${qa[0]}, ${qa[1]}): the sum of positions ${qa[0]} to ${qa[1]}.`),
          visit: e => (phase(e) === 'update' ? `${range(e.id)} lies inside [0, 3].` : disjoint(e.id, qa) ? `${range(e.id)} is disjoint from the range: it adds 0.` : `${range(e.id)} crosses the range: push, then ask both children.`),
          shape: e => (e.how === 'merge' ? `s${range(e.at!)} = sum of its children = ${val(e, e.at!)}.` : `Apply 5 to ${range(e.at!)}: its sum becomes ${val(e, e.at!)}.`),
          field: e => (e.value === 't = 0' ? 'The tag of the node is spent: t = 0.' : `${range(e.id)} keeps ${e.value} for its own children.`),
          found: e => (e.id ? `${range(e.id)} lies inside: take its sum ${val(shapes[shapes.length - 1], e.id)}.` : 'The query returns the sum taken.'),
        },
        key: {build: key, op: key, field: key, shape: key, found: key},
        slow: {build: slow, op: slow, field: slow, shape: slow, found: slow},
      };
    },
  });
});
