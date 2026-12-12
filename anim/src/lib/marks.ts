import {useScene, useThread} from '@motion-canvas/core';

/**
 * Marks are named moments in a scene. The player turns them into step
 * buttons and scrubber ticks; key marks become the static figures.
 * A scene calls resetMarks() first, then mark() at each moment.
 * They are kept per scene (its name is the block id), so several players
 * can share a page.
 */
export interface Mark {
  time: number; // seconds from scene start
  title: string;
  caption: string;
  key: boolean;
}

const all = new Map<string, Mark[]>();

export function marksOf(scene: string): Mark[] {
  return all.get(scene) ?? [];
}

export function resetMarks() {
  all.set(useScene().name, []);
}

export function mark(title: string, opts: {key?: boolean; caption?: string} = {}) {
  const list = all.get(useScene().name);
  if (!list) throw new Error('mark() before resetMarks()');
  list.push({time: useThread().time(), title, caption: opts.caption ?? '', key: !!opts.key});
}
