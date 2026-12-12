import {Color, useScene} from '@motion-canvas/core';
import './fonts';
import {TOKENS, type Mode} from './tokens.gen';

/**
 * Colours by role, never raw: scenes ask for current, frontier, final, ...
 * so day and night stay in step. Values come from site/_assets/tokens.json
 * (run `make tokens` after editing it).
 */
export interface Theme {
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

/** Canvas faces registered in fonts.ts: the site's serif (narration, labels, pseudocode),
 * Computer Modern (maths letters, symbols the serif lacks), JetBrains Mono. */
export const FONT = {
  serif: 'SourceSerif, CMU, Georgia, serif',
  math: 'CMUI, CMU, Georgia, serif',
  mono: 'Mono, Menlo, monospace',
};
