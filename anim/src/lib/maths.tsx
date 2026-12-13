import {Latex, SVG} from '@motion-canvas/2d';
import {Vector2} from '@motion-canvas/core';

/**
 * Inline maths that renders the same on every system (meta/SPEC.md §18.3
 * item 2). Motion Canvas's Latex takes MathJax's SVG, whose width, height and
 * baseline are in `ex`, which the browser resolves with the system's default
 * font (so Linux CI and macOS differed), and scales it by the computed font
 * size of a page element. Here both are fixed: `ex` becomes px at MathJax's
 * own x-height for its TeX fonts (0.442 em) of a 16 px em, and the scale is
 * fontSize / 16. The glyphs are MathJax's paths, so no font is involved.
 */
const EM = 16;
const EX = 0.442 * EM;

/** MathJax SVG with its ex sizes turned into px. */
export const pinEx = (svg: string) =>
  svg
    .replace(/(width|height)="(-?[\d.]+)ex"/g, (_, k, v) => `${k}="${(Number(v) * EX).toFixed(3)}px"`)
    .replace(/vertical-align:\s*(-?[\d.]+)ex/g, (_, v) => `vertical-align: ${(Number(v) * EX).toFixed(3)}px`);

export class Maths extends Latex {}

// Latex declares these private; they are replaced on the subclass only.
const L = Latex.prototype as any, P = Maths.prototype as any;
P.singleTexToSVG = function (tex: string) {
  return pinEx(L.singleTexToSVG.call(this, tex));
};
P.calculateWrapperScale = function (doc: Vector2, parent: Vector2) {
  if (parent.x || parent.y) return (SVG.prototype as any).calculateWrapperScale.call(this, doc, parent);
  return new Vector2(this.fontSize() / EM);
};
