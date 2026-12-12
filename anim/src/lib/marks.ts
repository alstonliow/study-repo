import {useThread} from '@motion-canvas/core';

/**
 * Marks are named moments in a scene. The viewer turns them into step
 * buttons and scrubber ticks; key marks become the static figures.
 * A scene calls resetMarks() first, then mark() at each moment.
 */
export interface Mark {
  time: number; // seconds from scene start
  title: string;
  caption: string;
  key: boolean;
}

const store = () => ((globalThis as any).__marks ??= []) as Mark[];

export function resetMarks() {
  (globalThis as any).__marks = [];
}

export function mark(title: string, opts: {key?: boolean; caption?: string} = {}) {
  store().push({
    time: useThread().time(),
    title,
    caption: opts.caption ?? '',
    key: !!opts.key,
  });
}
