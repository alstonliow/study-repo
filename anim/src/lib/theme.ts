import {Color, useScene} from '@motion-canvas/core';
import './fonts';

/**
 * Two palettes with the same roles. Scenes never use raw colours: they ask
 * for a role (frontier, current, final, ...) so day and night stay in step.
 */
export interface Theme {
  name: 'dark' | 'light';
  bg: string;
  fg: string; // main ink
  sub: string; // secondary text
  faint: string; // idle strokes, grid lines
  panel: string; // code panel background
  blue: string;
  teal: string;
  yellow: string;
  green: string;
  red: string;
  glow: number; // shadow blur used for "lit" objects
}

export const DARK: Theme = {
  name: 'dark',
  bg: '#121419',
  fg: '#ECEBE6',
  sub: '#8B8F99',
  faint: '#3B3F4A',
  panel: '#1B1E25',
  blue: '#58C4DD',
  teal: '#5CD0B3',
  yellow: '#F4D345',
  green: '#83C167',
  red: '#FC6255',
  glow: 28,
};

export const LIGHT: Theme = {
  name: 'light',
  bg: '#FBFAF6',
  fg: '#1F2027',
  sub: '#7D7A72',
  faint: '#D8D4CA',
  panel: '#F1EEE6',
  blue: '#1E7FB0',
  teal: '#14967A',
  yellow: '#D08A0E',
  green: '#3D9A3B',
  red: '#D7443A',
  glow: 0,
};

export function useTheme(): Theme {
  const v = useScene().variables.get('theme', 'dark')();
  return v === 'light' ? LIGHT : DARK;
}

export const alpha = (c: string, a: number) => new Color(c).alpha(a);

export const FONT = {
  serif: 'CMU, "Latin Modern Roman", Georgia, serif',
  math: 'CMUI, CMU, Georgia, serif',
  mono: 'Mono, Menlo, monospace',
};
