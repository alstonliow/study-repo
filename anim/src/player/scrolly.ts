// Scrollytelling (meta/SPEC.md §18.5): the steps of the scene (steps.json:
// title, narration, key-frame caption) become a column of beats that scroll
// past a sticky stage, and the animation follows the reader. The beat that
// crosses the reading line below the stage is the current one: moving on by
// one plays that step's motion and stops where it settles; a jump (scrolling
// fast, or back) shows the step settled at once, as reduced motion always does.
// An alternative view the reader switches to; the default stays the player.
import type {Engine} from './engine.ts';
import {settle, stepAt} from './steps.ts';

export interface ModeContext {
  root: HTMLElement;
  stage: HTMLElement;
  engine: Engine;
  seek(f: number): void;
  setPlaying(on: boolean): void;
  touch(): void;
  onStep(cb: (k: number) => void): void;
  reduced(): boolean;
}

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]!);

export function scrolly(c: ModeContext): () => void {
  const {root, stage, engine: E} = c;
  const S = E.steps;
  root.classList.add('anim-scrolly');
  const list = document.createElement('ol');
  list.className = 'anim-story';
  list.setAttribute('aria-label', 'Steps');
  list.innerHTML = S.map(
    (s, k) => `<li class="anim-beat${s.key ? ' key' : ''}" data-k="${k}"><span class="anim-beat-n" aria-hidden="true">${k + 1}</span>`
      + `<h4 class="anim-beat-t">${esc(s.title)}</h4>${s.say ? `<p class="anim-beat-s">${esc(s.say)}</p>` : ''}`
      + `${s.key ? `<p class="anim-beat-c">${esc(s.caption)}</p>` : ''}</li>`).join('');
  stage.after(list);
  const beats = [...list.children] as HTMLElement[];
  let alive = true;
  let at = stepAt(S, E.frame());
  const show = (k: number) => beats.forEach((b, i) => b.classList.toggle('now', i === k));
  c.onStep(k => alive && show(k));

  // the reading line: two fifths down the part of the window below the sticky stage
  const readingLine = () => {
    const top = Math.min(innerHeight * 0.7, stage.getBoundingClientRect().height + 16);
    return top + (innerHeight - top) * 0.4;
  };
  let io: IntersectionObserver | null = null;
  const observe = () => {
    io?.disconnect();
    const line = readingLine();
    io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting || !alive) continue;
        const k = Number((e.target as HTMLElement).dataset.k);
        if (k === at) continue;
        c.touch();
        c.setPlaying(false);
        if (k === at + 1 && !c.reduced()) {
          c.seek(S[k].frame);
          E.play(true, settle(S, k, E.frames));
        } else c.seek(settle(S, k, E.frames));
        at = k;
        show(k);
      }
    }, {rootMargin: `-${Math.round(line - 48)}px 0px -${Math.max(0, Math.round(innerHeight - line - 48))}px 0px`});
    beats.forEach(b => io!.observe(b));
  };
  observe();
  addEventListener('resize', observe);
  list.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.anim-beat');
    if (!b) return;
    const r = b.getBoundingClientRect();
    scrollBy({top: r.top + r.height / 2 - readingLine(), behavior: c.reduced() ? 'auto' : 'smooth'});
  });
  root.scrollIntoView({behavior: 'auto', block: 'start'});
  show(at);

  return () => {
    alive = false;
    io?.disconnect();
    removeEventListener('resize', observe);
    list.remove();
    root.classList.remove('anim-scrolly');
  };
}
