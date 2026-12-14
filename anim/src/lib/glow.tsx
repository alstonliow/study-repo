import type {Node} from '@motion-canvas/2d';
import {type SimpleSignal, type ThreadGenerator, all, createSignal} from '@motion-canvas/core';
import {DUR, GLOW} from './motion';
import type {Theme} from './theme';

/**
 * The night glow (meta/SPEC.md §18.4 item 3): a soft WebGL halo on the one
 * focused element (state `current`), drawn by a fragment shader on that
 * node. By day GLOW is 0 and nothing is drawn. At most one element glows:
 * lighting a node dims the one lit before.
 */
const GLOW_FRAG = `#version 300 es
precision highp float;
in vec2 sourceUV;
out vec4 outColor;
uniform sampler2D sourceTexture;
uniform vec2 resolution;
uniform float strength;
uniform vec3 tint;
void main() {
  vec4 src = textureLod(sourceTexture, sourceUV, 0.0);
  float acc = 0.0, wsum = 0.0;
  vec2 px = 1.0 / resolution;
  for (int r = 1; r <= 4; r++) {
    for (int k = 0; k < 12; k++) {
      float a = 6.2831853 * float(k) / 12.0;
      float w = 1.0 / float(r);
      acc += w * textureLod(sourceTexture, sourceUV + vec2(cos(a), sin(a)) * px * float(r) * 6.0, 0.0).a;
      wsum += w;
    }
  }
  float halo = strength * acc / wsum;
  outColor = src + vec4(tint * halo, halo) * (1.0 - src.a);
}`;

const tints = new WeakMap<Node, SimpleSignal<number>>();
let lit: Node | null = null;

const rgb = (hex: string) => {
  const c = parseInt(hex.slice(1, 7), 16);
  return [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
};

function signalOf(n: Node, color: string) {
  let s = tints.get(n);
  if (!s) {
    s = createSignal(0);
    tints.set(n, s);
    n.cachePadding(48);
    n.shaders({fragment: GLOW_FRAG, uniforms: {strength: s, tint: rgb(color)}});
  }
  return s;
}

/** Light node `n` (on > 0, strength 0..1) in `color`, or put it out (0). */
export function* spot(n: Node, on: number, color: string, T: Theme, dur: number = DUR.move): ThreadGenerator {
  const top = GLOW[T.name] ?? 0;
  if (!top) return;
  if (!on && !tints.has(n)) return;
  const s = signalOf(n, color);
  if (on) {
    n.shaders({fragment: GLOW_FRAG, uniforms: {strength: s, tint: rgb(color)}});
    const before = lit && lit !== n ? lit : null;
    lit = n;
    yield* all(s(on * top, dur), before ? tints.get(before)!(0, dur) : undefined);
  } else {
    if (lit === n) lit = null;
    yield* s(0, dur);
  }
}
