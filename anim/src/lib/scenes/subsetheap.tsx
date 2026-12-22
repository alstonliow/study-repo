// K smallest subset sums: the heap of subsets as a tree, the array a under it with the subset being handled lit, and the output row.
import type {View2D} from '@motion-canvas/2d';
import {collect} from '../algo.ts';
import {type Beats} from '../beats';
import {useFrame} from '../frame';
import {SubsetHeap} from '../families/subsetheap';
import type {SubsetEvent} from '../families/subsetheap-events.ts';
import {playSubsets} from '../families/subsetheap-play';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';
import algorithm, {example} from '../../../scenes/fig-k-smallest-subset-sums-1.algo.ts';

const set = (s: number[]) => `{${s.join(',')}}`;

export function* subsetHeapScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: 232, speed: 0.6, codeSize: 28, minLine: 36, codeSlack: 24});
  const sh = new SubsetHeap(T, F.L.stage, F.L.aux!, example.a, example.k, (events[events.length - 1] as Extract<SubsetEvent, {t: 'done'}>).max);
  F.put('stage', sh.root);
  F.put('aux', sh.aux);
  yield* F.enter(sh.appear());
  yield* F.cap.say('A heap entry is a subset: its sum and the index of its last element. Popping gives the next sum in order.');

  const pushes = events.filter((e): e is Extract<SubsetEvent, {t: 'push'}> => e.t === 'push');
  const pops = events.filter((e): e is Extract<SubsetEvent, {t: 'pop'}> => e.t === 'pop');
  const end = events[events.length - 1] as Extract<SubsetEvent, {t: 'done'}>;
  const firstExtend = pushes.find(p => p.kind === 'extend')!, firstShift = pushes.find(p => p.kind === 'shift')!;
  const tie = pops.filter(p => p.entry.sum === 4);
  const key = new Map<SubsetEvent, string>([
    [events[0], 'The array a sorted, and the row of eight slots for the sums that will be output.'],
    [pushes[0], 'The heap starts with the empty set, sum 0, last index 0.'],
    [pops[0], 'Pop the least entry: the sum 0 is the first output.'],
    [firstExtend, `Extend: ${set(firstExtend.entry.subset)} adds the next element, so its sum is the parent's plus a${firstExtend.entry.last}.`],
    [firstShift, `Shift: ${set(firstShift.entry.subset)} replaces the last element by the next one, a larger sum by a${firstShift.entry.last} − a${firstShift.entry.last - 1}.`],
    [tie[1], `Two different subsets have the sum 4: ${set(tie[0].entry.subset)} and ${set(tie[1].entry.subset)}; both are popped, in the order they were pushed.`],
    [end, `Eight pops, the eight smallest sums; the heap held at most ${end.max} entries.`],
  ]);
  const sel = (e: SubsetEvent) => key.get(e) ?? null;
  const slow = (e: SubsetEvent) => key.has(e);
  const beats: Beats<SubsetEvent, {}> = {
    lines: {
      init: '$H\\gets\\{(0,0)\\}$',
      push: e => (e.kind === 'start' ? '$H\\gets\\{(0,0)\\}$' : e.kind === 'extend' ? 'push $(s+a_{j+1},' : 'push $(s+a_{j+1}-a_j'),
      pop: e => (e.rank === example.k ? ['pop the least', 'stop'] : 'pop the least'),
      done: 'stop',
    },
    say: {
      init: () => `a = ${example.a.join(', ')}, k = ${example.k}.`,
      push: e => `Push ${set(e.entry.subset)}, sum ${e.entry.sum}: ${e.kind === 'start' ? 'the empty set' : e.kind === 'extend' ? `extend by a${e.entry.last}` : `shift to a${e.entry.last}`}.`,
      pop: e => `Pop ${set(e.entry.subset)}, sum ${e.entry.sum}: output number ${e.rank}.`,
      done: e => `${e.sums.join(', ')}.`,
    },
    key: {init: sel, push: sel, pop: sel, done: sel},
    slow: {init: slow, push: slow, pop: slow, done: slow},
  };
  yield* playSubsets({view: sh, code: F.code, cap: F.cap}, events, beats);
}
