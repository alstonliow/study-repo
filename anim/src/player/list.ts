// The list of steps (meta/SPEC.md §18.5): every narration of the run in one
// panel, in the place of the pseudocode, the key frames with their titles as
// landmarks, so a long run can be read and entered anywhere.
import type {Beat} from './steps.ts';

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]!);

export interface StepList {
  el: HTMLElement;
  /** Mark step k as the current one and keep it in the panel's view. */
  show(k: number): void;
}

/** `go(k)` is called when step k is chosen. */
export function stepList(steps: Beat[], go: (k: number) => void): StepList {
  const el = document.createElement('div');
  el.className = 'anim-list';
  el.innerHTML = `<ol>${steps.map((s, k) =>
    `<li><button type="button" class="anim-li${s.key ? ' key' : ''}" data-k="${k}" tabindex="-1"><span class="anim-li-n">${k + 1}</span>`
      + `<span class="anim-li-t">${s.key ? `<b>${esc(s.title)}</b>` : ''}${esc(s.say)}</span></button></li>`).join('')}</ol>`;
  const rows = [...el.querySelectorAll<HTMLButtonElement>('.anim-li')];
  rows[0]?.setAttribute('tabindex', '0');
  el.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.anim-li');
    if (b) go(Number(b.dataset.k));
  });
  // arrow keys move between rows (one tab stop for the whole list)
  el.addEventListener('keydown', e => {
    const k = rows.indexOf(e.target as HTMLButtonElement);
    if (k < 0 || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    e.stopPropagation();
    rows[Math.max(0, Math.min(rows.length - 1, k + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
  });
  return {
    el,
    show(k) {
      rows.forEach((b, i) => {
        b.classList.toggle('now', i === k);
        b.setAttribute('tabindex', i === Math.max(0, k) ? '0' : '-1');
        if (i === k) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
      const b = rows[k];
      if (!b || el.scrollHeight <= el.clientHeight + 1) return;
      const top = b.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop;
      const pad = 40;
      if (top - pad < el.scrollTop) el.scrollTop = top - pad;
      else if (top + b.offsetHeight + pad > el.scrollTop + el.clientHeight) el.scrollTop = top + b.offsetHeight + pad - el.clientHeight;
    },
  };
}
