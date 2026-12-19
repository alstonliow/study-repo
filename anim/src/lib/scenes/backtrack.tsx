// Backtracking on the subsets of {1, 2, 3}: the state-space tree grows as choices are made (left: item taken, right: skipped),
// the call stack of Extend grows with each call and shrinks with each return, and every complete candidate is reported into
// the list at the bottom. A tree node shows the items taken so far (∅ for none). The note's example has no dead ends, so the
// pruning test never fails; a failing test would mark the new node as rejected (reject state) and skip the call.
import {Rect, Txt, type View2D} from '@motion-canvas/2d';
import {all, waitFor} from '@motion-canvas/core';
import {collect} from '../algo.ts';
import {beatsOf, type Beats} from '../beats';
import {useFrame} from '../frame';
import {CallStackView} from '../families/callstack';
import {TreeView} from '../families/tree';
import type {TreeShape} from '../families/tree-events.ts';
import {resetMarks} from '../marks';
import {DUR, EASE} from '../motion.ts';
import {FONT, FS, useTheme} from '../theme';
import algorithm, {example, type BtEvent} from '../../../scenes/fig-backtracking-2.algo.ts';

const nid = (id: string) => id || 'r';
const label = (set: string) => set.replace(/[{},]/g, '') || '∅';
const items = example.items;
const setOf = (id: string) => `{${items.filter((_, k) => id[k] === 'i').join(',')}}`;

export function* backtrackScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 110, side: 340, speed: 0.6, title: 'Backtracking'});
  const tree = new TreeView(T, F.L.stage, {radius: 30, keyW: 60});
  const stack = new CallStackView(T, F.L.stage2!, {depth: example.items.length + 1, maxTier: 1});
  const aux = F.L.aux!;
  // eight empty slots for the reported subsets (dashed), so the band keeps its shape while it fills
  const slotX = (k: number) => aux.x + 66 + k * 132;
  const slots = example.items.length ? Array.from({length: 1 << example.items.length}, (_, k) => (
    <Rect position={[slotX(k), aux.y + aux.h / 2]} width={120} height={64} radius={10} stroke={T.faint} lineWidth={3} lineDash={[10, 8]} opacity={0} />
  ) as Rect) : [];
  F.put('stage', tree.root);
  F.put('stage2', stack.root);
  F.put('aux', ...slots);
  yield* F.enter(stack.appear(), ...slots.map(r => r.opacity(1, DUR.move)));
  yield* F.cap.say('Extend(x) tries each choice in turn: add it, test, recurse, then take it back. Here each item is taken or skipped.');

  const shape: TreeShape = {root: null, nodes: {}};
  const path: string[] = []; // ids of the calls on the stack
  let nFound = 0;
  const calls = events.filter((e): e is Extract<BtEvent, {t: 'call'}> => e.t === 'call');
  const completes = events.filter((e): e is Extract<BtEvent, {t: 'complete'}> => e.t === 'complete');
  const undos = events.filter((e): e is Extract<BtEvent, {t: 'undo'}> => e.t === 'undo');
  const tests = events.filter(e => e.t === 'test');
  const chooses = events.filter((e): e is Extract<BtEvent, {t: 'choose'}> => e.t === 'choose');
  const done = events[events.length - 1] as Extract<BtEvent, {t: 'done'}>;
  const rootSecond = chooses.find(e => e.id === 'o')!;
  const key = new Map<BtEvent, string>([
    [calls[3], 'Three choices made: the stack is four frames deep, the first complete candidate is reached.'],
    [completes[0], 'x = {1,2,3} is complete: it is reported, and the frame returns.'],
    [tests.find(e => e.t === 'test' && e.id === 'io')!, 'The pruning test passes here and everywhere in this tree: every partial candidate can be extended.'],
    [undos[2], 'Both branches of {1,2} are done: its frame returns, and the stack shrinks back to {1}.'],
    [rootSecond, 'Everything with item 1 is reported (4 subsets); back at the root, the choice is undone and 1 is skipped.'],
    [done, `The stack is empty again: all ${done.found.length} subsets are reported, each once.`],
  ]);
  const sel = (e: BtEvent) => key.get(e) ?? null;
  const slow = (e: BtEvent) => key.has(e) || e === calls[0] || e === chooses[0] || e === completes[1];
  const beats: Beats<BtEvent, {}> = {
    lines: {
      call: e => (e.depth === 1 ? '^procedure' : '^Extend'),
      complete: ['if $x$ is complete', 'report $x$'],
      choose: 'append $c$',
      test: 'the pruning test',
      undo: 'remove $c$',
      return: '^end procedure',
      done: '^end procedure',
    },
    say: {
      call: e => `Extend(${e.set}) runs${e.depth === 1 ? '' : ': one frame deeper'}.`,
      complete: e => `${e.set} is complete: all three items are decided, so it is reported.`,
      choose: e => `Append the choice for item ${e.item}: ${e.c === 'in' ? 'take it' : 'skip it'}.`,
      test: () => 'The pruning test passes.',
      undo: e => `Remove the choice: back to the state before ${e.c === 'in' ? 'taking' : 'skipping'} the item.`,
      return: () => 'Return: the frame goes.',
      done: e => `All ${e.found.length} subsets, one per leaf.`,
    },
    key: {call: sel, complete: sel, choose: sel, test: sel, undo: sel, done: sel},
    slow: {call: slow, complete: slow, choose: slow, test: slow, undo: slow, done: slow, return: () => false},
  };
  const B = beatsOf(beats, F.code, F.cap, {});
  for (const e of events) {
    const kind = ({call: 'Call', complete: 'Report', choose: 'Choose', test: 'Test', undo: 'Undo', return: 'Return', done: 'Done'} as const)[e.t];
    B.step(e, kind);
    yield* all(B.focus(e), B.say(e));
    switch (e.t) {
      case 'call': {
        const id = nid(e.id);
        if (!shape.nodes[id]) {
          shape.nodes[id] = {keys: [label(e.set)], children: []};
          shape.root = id;
          yield* tree.build(shape);
        }
        path.push(id);
        yield* all(stack.push('Extend', [e.set], []), tree.setNode(id, 'current'));
        break;
      }
      case 'complete': {
        const id = nid(e.id);
        const k = nFound++;
        const chip = (<Txt text={e.set} position={tree.pos(id)} fontFamily={FONT.serif} fontSize={FS.body} fill={T.final} opacity={0} />) as Txt;
        F.stage.add(chip);
        yield* tree.setNode(id, 'final');
        yield* all(chip.opacity(1, DUR.quick), chip.position([slotX(k), aux.y + aux.h / 2], DUR.travel, EASE.move), chip.fontSize(FS.min, DUR.travel));
        break;
      }
      case 'choose': {
        const id = nid(e.id), parent = path[path.length - 1];
        shape.nodes[id] = {keys: [label(setOf(e.id))], children: []};
        shape.nodes[parent].children.push(id);
        yield* tree.show(shape);
        yield* tree.setNode(id, 'frontier');
        break;
      }
      case 'test':
        yield* waitFor(DUR.quick);
        break;
      case 'undo':
        yield* tree.setNode(nid(e.id), 'final');
        break;
      case 'return': {
        const id = path.pop()!;
        yield* all(stack.pop(), tree.setNode(id, 'final'));
        const parent = path[path.length - 1];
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
