// Fibonacci with a memo, F(5): the calls go down (a call tree and the call stack), the memo M (a 1x6 table) fills as calls
// return, and a call whose index is already a key of M is answered from the memo at once.
import type {View2D} from '@motion-canvas/2d';
import {waitFor} from '@motion-canvas/core';
import {all} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {TableView} from '../families/table';
import {CallStackView} from '../families/callstack';
import {TreeView} from '../families/tree';
import type {TreeShape} from '../families/tree-events.ts';
import {resetMarks} from '../marks';
import {DUR} from '../motion.ts';
import {useTheme} from '../theme';
import {FS} from '../theme';
import {Flow, ROW, times} from './dag';
import algorithm, {example, type MemoEvent} from '../../../scenes/fig-recursive-algorithms-3.algo.ts';

const sub = (n: number) => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[Number(c)]).join('');

export function* memoScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 240, side: 440, speed: 0.6});
  const n = example.n;
  const tree = new TreeView(T, F.L.stage, {radius: 36, keyW: 72});
  const stack = new CallStackView(T, F.L.stage2!, {depth: 5, maxTier: 1});
  const memo = new TableView(T, F.L.aux!, {rows: 1, cols: n + 1, rowLabels: ['M'], colLabels: Array.from({length: n + 1}, (_, i) => String(i)), cellW: 100});
  const flow = new Flow(T, memo, 100, 1, n + 1);
  F.put('stage', tree.root);
  F.put('stage2', stack.root);
  F.put('aux', memo.root);
  F.stage.add(flow.layer);
  yield* F.enter(memo.appear(), stack.appear());
  yield* F.cap.say(`F(${n}) with a memo M: a call first looks i up in M; only a new i is computed, and its value is stored on return.`);

  // the call tree so far: node k is the k-th call
  const shape: TreeShape = {root: null, nodes: {}};
  const path: string[] = []; // the nodes of the calls on the stack
  let count = 0;
  const hitReturn = new Set<MemoEvent>();
  events.forEach((e, k) => { if (e.t === 'return' && events[k - 1].t === 'hit') hitReturn.add(e); });
  const firstOf = (t: MemoEvent['t']) => events.find(e => e.t === t)!;
  const deepest = events.find(e => e.t === 'call' && e.depth === n)!;
  const hits = events.filter(e => e.t === 'hit');
  const lastReturn = [...events].reverse().find(e => e.t === 'return')!;
  const stores = events.filter(e => e.t === 'store');
  const calls = events.filter(e => e.t === 'call').length;
  const key = new Map<MemoEvent, string>([
    [deepest, `The calls go down: F(${n}) → F(${n - 1}) → … → F(1), ${n} frames deep before anything is computed.`],
    [firstOf('base'), 'The base case: M[1] = 1 is stored, and the call returns it.'],
    [stores[0], 'Both sub-calls have returned: M[2] = 1 + 0 is stored in the memo.'],
    [hits[0], 'F(1) is already a key of M: its value comes straight from the memo, with no new calls under it.'],
    [hits[hits.length - 1], 'F(3) is a key too, so F(5) takes M[3] at once: the memo saves the whole subtree.'],
    [lastReturn, `F(${n}) = 5 after ${calls} calls: F(3) and F(2) were each computed once.`],
  ]);
  const sel = (e: MemoEvent) => key.get(e) ?? null;
  const slow = (e: MemoEvent) => key.has(e) || e === firstOf('call') || e === hits[0];
  const beats: Beats<MemoEvent, {}> = {
    lines: {
      call: 'is a key of',
      hit: 'return $M[i]$#1',
      base: '$M[i]\\gets i$',
      store: 'M[i]\\gets F(i-1)',
      return: e => (hitReturn.has(e) ? 'return $M[i]$#1' : 'return $M[i]$#2'),
    },
    say: {
      call: e => (e.depth === 1 ? `F(${e.i}) is called: is ${e.i} a key of M? Not yet.` : `F(${e.i}) is called${e.i > 1 ? ': not in M yet, so it calls F(i-1) first' : ''}.`),
      hit: e => `${e.i} is a key of M: return M[${e.i}] = ${e.value} without computing.`,
      base: e => `i = ${e.i} ≤ 1: M[${e.i}] = ${e.i}.`,
      store: e => `M[${e.i}] = F(${e.i - 1}) + F(${e.i - 2}) = ${e.a} + ${e.b} = ${e.value}.`,
      return: e => (e.into ? `F(${e.i}) returns ${e.value}, which becomes ${e.into === 'a' ? 'F(i-1)' : 'F(i-2)'} of its caller.` : `F(${e.i}) returns ${e.value}.`),
      done: () => `F(${n}) = ${lastReturn.t === 'return' ? lastReturn.value : ''}.`,
    },
    key: {call: sel, hit: sel, base: sel, store: sel, return: sel, done: sel},
    slow: {call: slow, hit: slow, base: slow, store: slow, return: slow, done: slow},
  };
  const B = beatsOf(beats, F.code, F.cap, {});
  const label = (i: number) => `F${sub(i)}`;
  for (const e of events) {
    const kind = ({call: 'Call', hit: 'Memo hit', base: 'Base case', store: 'Store', return: 'Return', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    const fast = e.t !== 'done' && e.t !== 'call' ? false : false;
    const {q} = times(fast);
    switch (e.t) {
      case 'call': {
        const id = `c${count++}`;
        const parent = path[path.length - 1];
        shape.nodes[id] = {keys: [label(e.i)], children: []};
        if (parent) shape.nodes[parent].children.push(id);
        else shape.root = id;
        path.push(id);
        yield* all(stack.push('F', [e.i], []), path.length > 1 ? tree.setNode(parent, 'idle') : undefined);
        yield* shape.root === id && count === 1 ? tree.build(shape) : tree.show(shape);
        yield* tree.setNode(id, 'current');
        break;
      }
      case 'hit': {
        const id = path[path.length - 1];
        yield* all(memo.setCell([[0, e.i]], 'frontier', q), tree.setNode(id, 'frontier'));
        const w = yield* flow.sum([memo.cellAt([0, e.i])], [String(e.value)], String(e.value), stack.at());
        yield* all(w.opacity(0, DUR.move));
        w.remove();
        yield* memo.setCell([[0, e.i]], 'idle', q);
        break;
      }
      case 'base': {
        const w = yield* flow.sum([stack.at()], [String(e.i)], String(e.i), memo.cellAt([0, e.i]));
        yield* flow.land(w, [0, e.i], e.i);
        yield* memo.setCell([[0, e.i]], 'idle', q);
        break;
      }
      case 'store': {
        const w = yield* flow.sum([stack.at(), stack.at()], [String(e.a), String(e.b)], String(e.value), memo.cellAt([0, e.i]));
        yield* flow.land(w, [0, e.i], e.value);
        yield* memo.setCell([[0, e.i]], 'idle', q);
        break;
      }
      case 'return': {
        const id = path.pop()!;
        const parent = path[path.length - 1];
        yield* all(stack.pop(e.value, e.into), tree.setNode(id, e.into || e.i === n ? 'final' : 'final'));
        if (parent) yield* tree.setNode(parent, 'current');
        break;
      }
      case 'done':
        yield* waitFor(DUR.end);
        break;
    }
    yield* waitFor(B.key(e, kind) ? DUR.key : DUR.quick);
  }
}
