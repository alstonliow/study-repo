// The website loads MathJax 4 from a CDN as the global `MathJax`. The runtime
// bundles another one (mathjax-full 3, for Motion Canvas's Latex), which looks
// for that global while it loads and takes the page's for its own
// (`MathJax.loader.preLoad is not a function`). This build plugin makes the name
// a local of every mathjax-full module that uses it, which nothing sets: the two
// never meet, whichever script loads first (meta/SPEC.md §18.5).
export const ownMathJax = () => ({
  name: 'own-mathjax',
  enforce: 'pre' as const,
  transform(code: string, id: string): string | null {
    if (!id.includes('/node_modules/mathjax-full/') || !/\bMathJax\b/.test(code)) return null;
    // at the end: `var` is hoisted over the whole module and "use strict" stays first
    return `${code}\n;var MathJax;\n`;
  },
});
