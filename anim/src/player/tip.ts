// Tooltips and the step's text over the track, placed with CSS anchor positioning where the
// browser has it (Chrome 125+, Safari 26+): the hovered control gets this
// player's anchor name and the floating box is positioned against it, flipping
// below when there is no room above. Elsewhere the box is placed by script, in
// the same spot. The text of a tooltip is the control's aria-label: the
// controls carry no visible words (owner rule: the design shows what they do).
export const ANCHORS = typeof CSS !== 'undefined' && CSS.supports?.('anchor-name: --a');

let uid = 0;

export interface Floater {
  el: HTMLElement;
  show(at: HTMLElement): void;
  hide(): void;
}

/** A box inside `host` (positioned) that floats above an element of `host`. */
export function floater(host: HTMLElement, cls: string, role?: string): Floater {
  const el = document.createElement('div');
  el.className = cls;
  if (role) el.setAttribute('role', role);
  el.hidden = true;
  host.append(el);
  const name = `--anim-a${++uid}`;
  let at: HTMLElement | null = null;
  return {
    el,
    show(t) {
      if (at !== t) {
        at?.style.removeProperty('anchor-name');
        at = t;
      }
      el.hidden = false;
      if (ANCHORS) {
        t.style.setProperty('anchor-name', name);
        el.style.setProperty('position-anchor', name);
      } else {
        const h = host.getBoundingClientRect(), r = t.getBoundingClientRect();
        const below = r.top - h.top < el.offsetHeight + 12;
        el.classList.toggle('below', below);
        el.style.left = `${Math.max(el.offsetWidth / 2 + 4, Math.min(h.width - el.offsetWidth / 2 - 4, r.left - h.left + r.width / 2))}px`;
        el.style.top = `${below ? r.bottom - h.top : r.top - h.top}px`;
      }
    },
    hide() {
      el.hidden = true;
    },
  };
}

const esc = (s: string) => s.replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[c]!);

/** Tooltips for every control of `scope` with an aria-label and `data-tip` (its key in `data-key`). */
export function tooltips(scope: HTMLElement, host: HTMLElement) {
  const f = floater(host, 'anim-tip', 'tooltip');
  f.el.id = `anim-tip-${uid}`;
  const pick = (e: Event) => (e.target as HTMLElement).closest?.<HTMLElement>('[data-tip]');
  const open = (t: HTMLElement) => {
    const k = t.dataset.key;
    f.el.innerHTML = esc(t.getAttribute('aria-label') ?? '') + (k ? ` <kbd>${esc(k)}</kbd>` : '');
    f.show(t);
  };
  let timer = 0;
  scope.addEventListener('pointerover', e => {
    const t = pick(e);
    clearTimeout(timer);
    if (t && e instanceof PointerEvent && e.pointerType === 'mouse') timer = window.setTimeout(() => open(t), 350);
    else if (!t) f.hide();
  });
  scope.addEventListener('pointerleave', () => (clearTimeout(timer), f.hide()));
  scope.addEventListener('pointerdown', () => (clearTimeout(timer), f.hide()));
  scope.addEventListener('focusin', e => {
    const t = pick(e);
    if (t && t.matches(':focus-visible')) open(t);
    else f.hide();
  });
  scope.addEventListener('focusout', () => f.hide());
  return f;
}
