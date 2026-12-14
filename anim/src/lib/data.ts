import {useScene} from '@motion-canvas/core';

/**
 * What a scene gets from its note (meta/SPEC.md §18.3), written by
 * build/anim_data.py to gen/<id>.json. The generated project entry
 * (.projects/<id>.ts, see vite.config.ts) provides it before the scene runs.
 */
export type PartKind = 'kw' | 'text' | 'math' | 'fn' | 'bold' | 'comment';
export type Part = [PartKind, string];

export interface PseudoLine {
  n: number | null; // line number, null for Input/Output
  depth: number;
  parts: Part[];
  text: string; // plain text with maths as TeX source: what scenes match
}

export interface AnimData {
  id: string;
  note: string;
  caption: string;
  algorithm: {caption: string; title: Part[]; file: string; line: number; source: string; lines: PseudoLine[]};
}

// Keyed by the scene's name, which is its block id: one page may hold several
// animations, each with its own data.
const store = new Map<string, AnimData>();

export function provide(data: AnimData) {
  store.set(data.id, data);
}

/** A scene's data by its id, outside the scene (the player's HTML pseudocode). */
export function dataOf(id: string): AnimData {
  const data = store.get(id);
  if (!data) throw new Error(`no animation data for ${id}`);
  return data;
}

export function useData(): AnimData {
  const data = store.get(useScene().name);
  if (!data) throw new Error('no animation data: run `make anim-data` and build through vite.config.ts');
  return data;
}
