// Segment tree of a = (5, 3, 8, 1, 4, 7, 2, 6) for min (exm-segment-trees-1): the build, query(2, 6) with its three maximal nodes,
// then update(3, 9) and the recomputation along the path. A node's interval is in the variables dock while the walk stands on it.
import {makeScene2D} from '@motion-canvas/2d';
import type {TreeEvent} from '../src/lib/families/tree-events.ts';
import {segScene} from '../src/lib/scenes/segtree';
import algorithm, {example, span} from './fig-segment-trees-2.algo.ts';

type Shape = Extract<TreeEvent, {t: 'shape'}>;
const range = (id: string) => `[${span(id).join(', ')}]`;
const disjoint = (id: string, [i, j]: number[]) => j < span(id)[0] || span(id)[1] < i;
const inside = (id: string, [i, j]: number[]) => i <= span(id)[0] && span(id)[1] <= j;

export default makeScene2D(function* (view) {
  yield* segScene(view, {
    algorithm, input: example,
    intro: 'Every node stores the minimum of its interval: a query takes whole nodes, an update repairs one path.',
    procedures: [[1, 8], [9, 16], [17, 25]],
    vars: ['v', 'arg', 'res'],
    leaf: id => (span(id)[0] === span(id)[1] ? String(span(id)[0]) : null),
    after: ({F, tree}) => {
      let res = Infinity, q: number[] = [], querying = false, last = '';
      return e => {
        const V = F.vars!;
        if (e.t === 'shape' && e.at) return V.set('v', range(e.at));
        if (e.t === 'shape') return V.hide('v');
        if (e.t === 'op') {
          q = e.op.args as number[];
          querying = e.op.op === 'query';
          res = Infinity;
          return (function* () {
            yield* tree.unmark();
            yield* V.set('arg', e.op.op === 'query' ? `[${q[0]}, ${q[1]}]` : `${q[0]} ← ${q[1]}`);
            if (e.op.op === 'query') yield* V.set('res', '∞');
            else yield* V.hide('res');
          })();
        }
        if (e.t === 'visit')
          return (function* () {
            last = e.id;
            yield* V.set('v', range(e.id));
            if (querying && disjoint(e.id, q)) yield* tree.mark([e.id], 'reject');
          })();
        if (e.t === 'found' && e.id)
          return (function* () {
            res = Math.min(res, Number(tree.keys(e.id)[0]));
            yield* V.set('v', range(e.id));
            yield* tree.mark([e.id], 'final');
            yield* V.set('res', res);
          })();
        if (e.t === 'found' && querying && last) return tree.setNode(last, 'idle');
        return undefined;
      };
    },
    beats: events => {
      const ops = events.filter(e => e.t === 'op') as Extract<TreeEvent, {t: 'op'}>[];
      const qa = ops[0].op.args as number[];
      const upd = ops[1].op.args as number[];
      const qi = events.indexOf(ops[0]), ui = events.indexOf(ops[1]);
      const phase = (e: TreeEvent) => {
        const k = events.indexOf(e);
        return k < qi ? 'build' : k < ui ? 'query' : 'update';
      };
      const founds = events.filter((e, k) => e.t === 'found' && e.id && k > qi && k < ui);
      const levelOf = (e: Shape) => built.indexOf(e);
      const shapes = events.filter((e): e is Shape => e.t === 'shape');
      const built = shapes.filter(e => phase(e) === 'build');
      const upShapes = shapes.filter(e => phase(e) === 'update');
      const val = (e: TreeEvent, id: string) => (e as Shape).tree.nodes[id].keys[0];
      const full = built[built.length - 1];
      const keys = new Map<TreeEvent, string>();
      keys.set(events[0], 'The leaves hold a; every node is named by the interval it covers. The inner nodes are still empty.');
      keys.set(built[built.length - 1], `Each inner node is the min of its two children, bottom up: the root stores ${val(full, 'n0_7')}.`);
      keys.set(events[qi], `query(${qa[0]}, ${qa[1]}): descend from the root, splitting only the nodes that cross an end of the range.`);
      keys.set(founds[0], `[0, 1] was disjoint, nothing to take. [2, 3] lies inside [${qa[0]}, ${qa[1]}], so its stored value ${val(full, 'n2_3')} answers for those two positions.`);
      keys.set(founds[2], 'Three maximal nodes, [2, 3], [4, 5] and [6, 6], tile the range exactly.');
      keys.set(events.find((e, k) => e.t === 'found' && !e.id && k > qi)!, 'min(1, 4, 2) = 1: nine nodes visited, at most four per level.');
      keys.set(upShapes[0], `update(${upd[0]}, ${upd[1]}): walk down to the leaf and write ${upd[1]}.`);
      keys.set(upShapes[upShapes.length - 1], 'Back up the same path, each node recomputed from its children: 8, 3 and a root of 2. Nothing off the path changed.');
      const key = (e: TreeEvent) => keys.get(e) ?? null;
      const slow = (e: TreeEvent) => keys.has(e);
      const lineOf = (e: Extract<TreeEvent, {t: 'visit'}>): string | [string, string] => {
        const [i, j] = phase(e) === 'query' ? qa : [0, 0];
        if (phase(e) === 'update') return span(e.id)[0] === span(e.id)[1] ? ['#10', '#11'] : '#13';
        return disjoint(e.id, [i, j]) ? ['#18', '#19'] : inside(e.id, [i, j]) ? '#21' : '#24';
      };
      return {
        lines: {
          build: '#2', shape: e => (phase(e) === 'build' ? '#6' : span(e.at!)[0] === span(e.at!)[1] ? '#11' : '#14'),
          op: e => (e.op.op === 'query' ? '#17' : '#9'), visit: lineOf, found: e => (e.id ? ['#21', '#22'] : '#24'), done: '#9',
        },
        say: {
          build: () => 'The array is the bottom row; each leaf is one position.',
          shape: e => {
            const id = e.at!, [l, r] = id ? span(id) : [0, 0];
            if (phase(e) === 'build') return built.indexOf(e) === built.length - 1 ? `s[0, 7] = min of its two children = ${val(e, 'n0_7')}.` : `The nodes of this level take the min of their two children.`;
            return l === r ? `The leaf ${l} is set to ${val(e, id)}.` : `s${range(id)} = min of its two children = ${val(e, id)}.`;
          },
          op: e => (e.op.op === 'query' ? `query(${qa[0]}, ${qa[1]}): the minimum of positions ${qa[0]} to ${qa[1]}.` : `update(${upd[0]}, ${upd[1]}): set position ${upd[0]} to ${upd[1]}.`),
          visit: e => {
            if (phase(e) === 'update') return `The interval ${range(e.id)} contains position ${upd[0]}: go down.`;
            return disjoint(e.id, qa) ? `${range(e.id)} is disjoint from [${qa[0]}, ${qa[1]}]: it gives e.` : inside(e.id, qa) ? `${range(e.id)} lies inside the range.` : `${range(e.id)} crosses an end of the range: ask both children.`;
          },
          found: e => (e.id ? `Take the stored value ${val(full, e.id)}.` : 'The query returns the smallest value taken.'),
        },
        key: {build: key, shape: key, op: key, found: key},
        slow: {build: slow, shape: slow, op: slow, found: slow},
      };
    },
  });
});
