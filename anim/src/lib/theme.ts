import {Color, useScene} from '@motion-canvas/core';
import './fonts';
import type {Roles} from './states.ts';
import {TOKENS, type Mode} from './tokens.gen';

/**
 * Colours by role, never raw: scenes ask for current, frontier, final, ...
 * so day and night stay in step. Values come from site/_assets/tokens.json
 * (run `make tokens` after editing it).
 */
export interface Theme extends Roles {
  name: Mode;
  bg: string;
  ink: string; // main ink
  sub: string; // secondary text
  faint: string; // idle strokes, grid lines
  panel: string; // code panel background
  current: string; // the element being processed
  frontier: string; // waiting candidates
  final: string; // settled results
  update: string; // a value just changed
  reject: string; // a test that failed
  rbred: string; // a red-black tree's red nodes
  highlight: string;
  glow: number; // shadow blur of lit objects (night only)
}

const make = (name: Mode, glow: number): Theme => ({name, ...TOKENS[name], glow});

export const DARK = make('dark', 28);
export const LIGHT = make('light', 0);

export function useTheme(): Theme {
  const v = useScene().variables.get('theme', 'dark')();
  return v === 'light' ? LIGHT : DARK;
}

export const alpha = (c: string, a: number) => new Color(c).alpha(a);

/** Canvas faces, all bundled and registered in fonts.ts: the site's serif (narration,
 * labels, pseudocode), Computer Modern upright (CMU: symbols the serif lacks, ∞ − → ≤)
 * and italic (CMUI: maths letters, Greek), JetBrains Mono. No system face is named,
 * so key frames are the same on every machine; `serif` is only the last resort for a
 * glyph none of them has. Pseudocode maths is MathJax paths (maths.tsx). */
export const FONT = {
  serif: 'SourceSerif, CMU, CMUI, serif',
  math: 'CMUI, CMU, SourceSerif, serif',
  mono: 'Mono, CMU, monospace',
};

/** Font sizes in px at 1080p. Nothing on the canvas is below FS.min (src/player/layout.ts
 * checks every key frame), so text stays readable on a phone. */
export const FS = {
  min: 28, // the floor: indices, field labels, line numbers
  small: 30, // secondary labels
  label: 34, // names, weights, keys
  body: 36, // values, table cells
  big: 44, // node names
  title: 50,
};
