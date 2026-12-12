import type {Vector2} from '@motion-canvas/core';

/**
 * Text that overlaps other text or leaves the canvas, at the current frame
 * (meta/SPEC.md §18.7 item 3). Text nodes are Txt (a `text` signal, no
 * children) and Latex (a `tex` signal); a node counts while it is visible.
 */
export function layoutProblems(scene: any, size: Vector2): string[] {
  type Box = {x0: number; y0: number; x1: number; y1: number; what: string};
  const boxes: Box[] = [];
  const visible = (n: any) => {
    let o = 1;
    for (let p = n; p; p = p.parent?.()) o *= p.opacity?.() ?? 1;
    return o > 0.05;
  };
  const walk = (n: any) => {
    const isTex = typeof n.tex === 'function';
    const isTxt = !isTex && typeof n.text === 'function' && !n.children?.().length;
    if (((isTxt && String(n.text()).trim()) || isTex) && visible(n)) {
      const s = n.size(), m: DOMMatrix = n.localToWorld();
      const pts = [[-s.x / 2, -s.y / 2], [s.x / 2, -s.y / 2], [-s.x / 2, s.y / 2], [s.x / 2, s.y / 2]]
        .map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
      const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
      const what = isTex ? `$${String(n.tex()).replace(/^\{\\color\{[^}]*\}\s*|\}$/g, '')}$` : `"${n.text()}"`;
      boxes.push({x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys), what});
    }
    if (!isTex) for (const c of n.children?.() ?? []) walk(c);
  };
  walk(scene.getView());
  const out: string[] = [];
  const slack = 4;   // world coordinates are canvas pixels, origin top left
  for (const b of boxes)
    if (b.x0 < -slack || b.x1 > size.x + slack || b.y0 < -slack || b.y1 > size.y + slack) out.push(`${b.what} leaves the canvas`);
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (ox > slack && oy > slack) out.push(`${a.what} overlaps ${b.what}`);
    }
  return out;
}
