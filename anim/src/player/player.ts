// Entry of the animation player (meta/SPEC.md §18.5). One build makes this file,
// one bundle per scene (scenes/<id>.js) and the runtime they share (Motion
// Canvas, MathJax, fonts, src/lib), so a page downloads the runtime once and
// each scene as a small file. The runtime is loaded on the first mount():
// its MathJax looks at a global `MathJax` while it loads, and the website has
// its own, which is set aside meanwhile.
import type {Controller, Theme} from './mount.ts';

export type {Controller, Theme};
export {TOKENS} from '../lib/tokens.gen.ts';

// The folder of this file (a variable: vite rewrites `new URL(…, import.meta.url)` literals).
const HERE = import.meta.url;
let runtime: Promise<typeof import('./mount.ts')> | null = null;

function load() {
  return (runtime ??= (async () => {
    const g = globalThis as any;
    const page = g.MathJax;
    delete g.MathJax;
    try {
      return await import('./mount.ts');
    } finally {
      if (page !== undefined) g.MathJax = page;
    }
  })());
}

export async function mount(root: HTMLElement, id: string, theme: Theme): Promise<Controller> {
  return (await load()).mount(root, id, theme, HERE);
}
