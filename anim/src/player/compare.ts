// Compare mode (meta/SPEC.md §18.5): a second scene beside the first, kept in
// step. Pairs are configured in anim/compare.yml (`by`: step, key or time);
// the website puts the partner's id on the player (data-compare). The reader
// drives the first scene; the second follows through a time warp (steps.ts,
// `warp`): step i of one plays against step i of the other, each at its own
// pace, so two algorithms line up move by move.
import {codePanel} from './code.ts';
import type {Engine, Theme} from './engine.ts';
import {anchors, settle, stepAt, type SyncBy, warp} from './steps.ts';

export async function compare(
  c: {root: HTMLElement; stage: HTMLElement; engine: Engine; theme: Theme;
      transition(change: () => void): Promise<void>; onTheme(cb: (t: Theme) => void): void},
  load: (t: Theme) => Promise<Engine>,
  by: SyncBy,
): Promise<() => void> {
  const {root, stage, engine: A} = c;
  const twin = document.createElement('div');
  twin.className = 'anim-view anim-twin';
  twin.innerHTML = '<div class="anim-screen anim-wait"></div><p class="anim-say"></p><div class="anim-code"></div>';
  await c.transition(() => {
    root.classList.add('anim-comparing');
    stage.querySelector('.anim-view')!.after(twin);
  });
  let alive = true;
  const B = await load((root.dataset.theme as Theme) || c.theme);
  if (!alive) return () => {};
  B.canvas.className = 'anim-canvas';
  B.canvas.setAttribute('aria-hidden', 'true');
  const screen = twin.querySelector<HTMLElement>('.anim-screen')!;
  screen.append(B.canvas);
  screen.classList.remove('anim-wait');
  twin.style.setProperty('--split', String(B.split));
  const code = codePanel(twin.querySelector('.anim-code')!, B.data, new Set(), () => {});
  const an = anchors({steps: A.steps, frames: A.frames}, {steps: B.steps, frames: B.frames}, by);
  B.setActive(true);
  const said = twin.querySelector<HTMLElement>('.anim-say')!;
  B.onFrame(f => {
    const s = B.steps[stepAt(B.steps, f)];
    code.light(s?.lines ?? []);
    said.textContent = s?.say ?? '';
  });
  A.onFrame(f => alive && B.seek(warp(f, an)));
  c.onTheme(t => alive && B.setTheme(t));
  // before the first is started (its poster shows its first key frame), the second shows its own
  const poster = B.steps.findIndex(s => s.key);
  B.seek(root.classList.contains('anim-on') || poster < 0 ? warp(A.frame(), an) : settle(B.steps, poster, B.frames));
  return () => {
    alive = false;
    B.setActive(false);
    twin.remove();
    root.classList.remove('anim-comparing');
  };
}
