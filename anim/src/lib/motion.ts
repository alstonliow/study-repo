import {easeInOutCubic, easeOutBack, easeOutCubic} from '@motion-canvas/core';

/**
 * The one table of timings and easings (meta/SPEC.md §18.4 item 4). Library
 * code and scenes use these names, never bare numbers, so the pace of every
 * animation changes in one place.
 */
export const DUR = {
  quick: 0.25, // a colour or opacity change
  move: 0.4, // a state change, a focus
  travel: 0.7, // a value flying, a pulse along an edge
  read: 1.1, // a pause to read a caption
  key: 1.2, // a pause on a key frame
  end: 2.5, // the last frame
};

export const EASE = {
  move: easeInOutCubic,
  out: easeOutCubic,
  pop: easeOutBack,
};
