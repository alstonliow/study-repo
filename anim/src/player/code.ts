// The note's pseudocode as HTML beside the canvas (meta/SPEC.md §18.5 item 2),
// synced both ways: the lines the scene lights are lit here as it plays, and a
// click on a line seeks to the next event that runs it. The lines come from
// the scene's data (anim/gen/<id>.json, bundled with the scene); the maths is
// typeset by the runtime's own MathJax as SVG in currentColor, so the panel
// looks the same on the website and the viewer and never touches the page's
// MathJax (player.ts sets it aside while the runtime loads).
import {Latex} from '@motion-canvas/2d';
import type {AnimData, Part} from '../lib/data.ts';

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]!);

const cache = new Map<string, string>();
function tex(src: string): string {
  let svg = cache.get(src);
  if (svg === undefined) {
    try {
      svg = (Latex.prototype as any).singleTexToSVG.call({options: () => ({})}, src) as string;
      svg = svg.replace('<svg', '<svg aria-hidden="true" focusable="false"');
    } catch {
      svg = '';
    }
    cache.set(src, svg);
  }
  return svg ? `<span class="anim-m" role="math" aria-label="${esc(src)}">${svg}</span>` : `<span class="anim-m">${esc(src)}</span>`;
}

function parts(ps: Part[]): string {
  return ps
    .map(([k, s]) =>
      k === 'math' ? tex(s)
      : k === 'kw' ? `<b class="anim-kw">${esc(s)}</b>`
      : k === 'bold' ? `<b>${esc(s)}</b>`
      : k === 'fn' ? `<span class="anim-fn">${esc(s)}</span>`
      : k === 'comment' ? `<span class="anim-cm">▷ ${esc(s.replace(/^\s*▷\s*/, ''))}</span>`
      : esc(s))
    .join('');
}

export interface CodePanel {
  /** Light these lines (indices into algorithm.lines). */
  light(lines: number[]): void;
}

/**
 * Fill `box` with the pseudocode; `live` are the lines some event lights (the
 * others are not links); `go(i)` is called when line i is chosen.
 */
export function codePanel(box: HTMLElement, data: AnimData, live: Set<number>, go: (i: number) => void): CodePanel {
  const a = data.algorithm;
  const rows = a.lines
    .map((l, i) => {
      const body = `<span class="anim-ln-n" aria-hidden="true">${l.n ?? ''}</span><span class="anim-ln-t">${parts(l.parts)}</span>`;
      const attrs = `data-i="${i}" style="--d:${l.depth}"${l.n === null ? ' data-io' : ''}`;
      return live.has(i)
        ? `<li ${attrs}><button class="anim-ln" type="button" tabindex="-1" aria-label="${esc(`Line ${l.n ?? ''}: ${l.text.replace(/\$/g, '')}`)}">${body}</button></li>`
        : `<li ${attrs}><div class="anim-ln">${body}</div></li>`;
    })
    .join('');
  box.innerHTML = `<div class="anim-code-h">${a.title?.length ? parts(a.title) : esc(a.caption)}</div><ol class="anim-lines">${rows}</ol><div class="anim-code-mark" aria-hidden="true"></div>`;
  box.setAttribute('aria-label', 'Pseudocode');
  const items = [...box.querySelectorAll<HTMLLIElement>('li[data-i]')];
  const mark = box.querySelector<HTMLElement>('.anim-code-mark')!;
  const list = box.querySelector<HTMLElement>('.anim-lines')!;
  list.addEventListener('click', e => {
    const li = (e.target as HTMLElement).closest<HTMLLIElement>('li[data-i]');
    if (li && li.querySelector('button')) go(Number(li.dataset.i));
  });
  // arrow keys move between lines (one tab stop for the whole list)
  const buttons = () => [...box.querySelectorAll<HTMLButtonElement>('button.anim-ln')];
  buttons()[0]?.setAttribute('tabindex', '0');
  list.addEventListener('keydown', e => {
    const bs = buttons(), k = bs.indexOf(e.target as HTMLButtonElement);
    if (k < 0 || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    e.stopPropagation();
    const n = bs[(k + (e.key === 'ArrowDown' ? 1 : bs.length - 1)) % bs.length];
    bs.forEach(b => b.setAttribute('tabindex', b === n ? '0' : '-1'));
    n.focus();
  });

  let lit: number[] = [];
  const place = (): void => {
    const on = items.filter(li => lit.includes(Number(li.dataset.i)));
    if (!on.length) {
      mark.classList.remove('on');
      return;
    }
    const b = box.getBoundingClientRect();
    const top = on[0].getBoundingClientRect().top - b.top + box.scrollTop;
    const bottom = on[on.length - 1].getBoundingClientRect().bottom - b.top + box.scrollTop;
    mark.style.transform = `translateY(${top}px)`;
    mark.style.height = `${bottom - top}px`;
    mark.classList.add('on');
    // keep the lit lines in view inside the panel (never scroll the page)
    if (box.scrollHeight > box.clientHeight + 1) {
      const pad = 24;
      if (top - pad < box.scrollTop) box.scrollTo({top: top - pad, behavior: 'smooth'});
      else if (bottom + pad > box.scrollTop + box.clientHeight) box.scrollTo({top: bottom + pad - box.clientHeight, behavior: 'smooth'});
    }
  };
  new ResizeObserver(place).observe(box);
  return {
    light(lines) {
      if (lines.length === lit.length && lines.every((v, i) => v === lit[i])) return;
      lit = lines;
      for (const li of items) {
        const on = lines.includes(Number(li.dataset.i));
        li.classList.toggle('on', on);
        if (on) li.setAttribute('aria-current', 'step');
        else li.removeAttribute('aria-current');
      }
      place();
    },
  };
}
