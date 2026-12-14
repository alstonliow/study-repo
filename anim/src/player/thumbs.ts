// Thumbnails of any moment, for the minimap's peek (meta/SPEC.md §18.5): a
// second, small engine of the same scene (a fifth of the size, never on
// screen) seeks to the frame and draws it; results are kept per theme and
// frame. Until it is ready, and if it fails, the nearest key frame before the
// moment stands in (the exported PNG already in the page).
import {createEngine, type Engine, type Theme} from './engine.ts';

export interface Thumbs {
  /** A picture of frame f (the whole canvas); `draw` may be called twice (stand-in, then the real one). */
  get(f: number, theme: Theme, draw: (src: CanvasImageSource) => void): void;
}

export function thumbs(id: string, base: string, standIn: (f: number, theme: Theme) => HTMLImageElement | null): Thumbs {
  let engine: Promise<Engine | null> | null = null;
  let engineTheme: Theme | null = null;
  const done = new Map<string, HTMLCanvasElement>();
  let busy = false;
  let next: {f: number; theme: Theme; draw: (c: CanvasImageSource) => void} | null = null;

  async function run() {
    if (busy || !next) return;
    busy = true;
    const job = next;
    next = null;
    try {
      engine ??= createEngine(id, base, job.theme, {scale: 0.2, log: false}).catch((): null => null);
      const e = await engine;
      if (e) {
        if (engineTheme !== job.theme) e.setTheme(job.theme), (engineTheme = job.theme);
        e.setActive(true);
        await e.seekAndWait(job.f);
        await e.render();
        e.setActive(false);
        const c = document.createElement('canvas');
        c.width = e.canvas.width;
        c.height = e.canvas.height;
        c.getContext('2d')!.drawImage(e.canvas, 0, 0);
        done.set(`${job.theme}:${job.f}`, c);
        if (!next || next.f === job.f) job.draw(c);
      }
    } catch {
      /* the stand-in stays */
    }
    busy = false;
    run();
  }

  return {
    get(f, theme, draw) {
      const hit = done.get(`${theme}:${f}`);
      if (hit) return draw(hit);
      const img = standIn(f, theme);
      if (img?.complete && img.naturalWidth) draw(img);
      next = {f, theme, draw};
      run();
    },
  };
}
