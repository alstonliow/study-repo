// Sum over subsets: the masks grid, the zeta transform round by round (bit 0, 1, 2), then the Möbius transform that undoes it.
import type {View2D} from '@motion-canvas/2d';
import {collect} from '../algo.ts';
import {type Beats} from '../beats';
import {useFrame} from '../frame';
import {MaskGrid} from '../families/masks';
import {type MaskEvent, bits} from '../families/masks-events.ts';
import {playMasks} from '../families/masks-play';
import {resetMarks} from '../marks';
import {useTheme} from '../theme';
import algorithm, {example} from '../../../scenes/fig-sos-dp-1.algo.ts';

export function* sosScene(view: View2D) {
  const T = useTheme();
  resetMarks();
  const {events} = collect(algorithm.run(example));
  view.fill(T.bg);
  const F = useFrame(T, view, 'A', {aux: false, speed: 0.6, codeSize: 28, minLine: 36, codeSlack: 24});
  const n = example.n;
  const grid = new MaskGrid(T, F.L.stage, n, example.a);
  F.put('stage', grid.root);
  yield* F.enter(grid.appear());
  yield* F.cap.say('Each mask is a subset of {0, 1, 2}; its value starts as the number of array elements equal to it.');

  const phases = events.filter((e): e is Extract<MaskEvent, {t: 'phase'}> => e.t === 'phase');
  const rounds = events.filter((e): e is Extract<MaskEvent, {t: 'round'}> => e.t === 'round');
  const pairs = events.filter((e): e is Extract<MaskEvent, {t: 'pair'}> => e.t === 'pair');
  const last = events[events.length - 1] as Extract<MaskEvent, {t: 'done'}>;
  const firstPair = pairs[0];
  const zetaDone = events[events.indexOf(phases[1]) - 1];
  const at = (S: number, sign: number, from?: number) => pairs.filter(p => p.sign === sign).find(p => p.mask === S && (from === undefined || p.from === from))!;
  const key = new Map<MaskEvent, string>([
    [events[0], 'Eight masks for three bits, the value of each the count of elements equal to it: 5 occurs twice.'],
    [rounds[0], 'Round for bit 0: only the masks with that bit take part; the digit of the bit is lit in every label.'],
    [firstPair, 'Mask 001 adds mask 000, the same mask without bit 0.'],
    [rounds[1], 'After bit 0 each mask counts the subsets that differ from it only in bit 0; bit 1 widens that to bits 0 and 1.'],
    [rounds[2], 'Round for bit 2: the masks 100 to 111 take the masks 000 to 011, a step to the other row.'],
    [at(7, 1, 3), `Mask 111 takes mask 011 (bit 2): ${at(7, 1, 3).old} + ${at(7, 1, 3).add} = ${at(7, 1, 3).value}, all six elements are submasks of 7.`],
    [phases[1], 'The Möbius transform: the same three rounds with subtraction, in the same order.'],
    [at(7, -1, 3), `Mask 111 gives back ${at(7, -1, 3).value}: the rounds are inverse to each other.`],
    [last, `The counts a are back: ${last.values.join(', ')}.`],
  ]);
  void zetaDone;
  const sel = (e: MaskEvent) => key.get(e) ?? null;
  const slow = (e: MaskEvent) => key.has(e) || (e.t === 'pair' && !e.fast);
  const beats: Beats<MaskEvent, {}> = {
    lines: {
      init: '$g\\gets a$',
      phase: '$g\\gets a$',
      round: 'for $b=0$ to',
      pair: '$g(S)\\gets g(S)+\\sigma',
      done: '^return',
    },
    say: {
      init: () => 'Start: g = a, one value per mask.',
      phase: e => (e.sign > 0 ? 'σ = +1: the zeta transform, the sum over the subsets of every mask.' : 'σ = −1: the Möbius transform, the inverse.'),
      round: e => `Round b = ${e.bit}: the masks with bit ${e.bit} set take part.`,
      pair: e => `g(${bits(e.mask, n)}) ${e.sign > 0 ? '+' : '−'}= g(${bits(e.from, n)}): ${e.old} ${e.sign > 0 ? '+' : '−'} ${e.add} = ${e.value}.`,
      done: () => 'g is a again.',
    },
    key: {init: sel, phase: sel, round: sel, pair: sel, done: sel},
    slow: {init: slow, phase: slow, round: slow, pair: slow, done: slow},
  };
  yield* playMasks({grid, code: F.code, cap: F.cap}, events, beats);
}
