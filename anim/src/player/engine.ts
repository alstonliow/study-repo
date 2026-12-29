// One scene running in the page (meta/SPEC.md §18.5): the Motion Canvas player
// and stage behind a small interface the player's chrome is built on. The main
// view and the compare partner are each an Engine.
// The contract (events and steps, src/lib/contract.ts) is computed here from
// the marks, with the same function the export writes events.json and
// steps.json with, so the website needs no second fetch.
import {Player, Project, Stage, Vector2} from '@motion-canvas/core';
import {contractDocs, type EventEntry, type Step, type StepMark} from '../lib/contract.ts';
import {type AnimData, dataOf} from '../lib/data.ts';
import {CODE_SPLIT} from '../lib/layouts.ts';
import {marksOf} from '../lib/marks.ts';
import {beats, type Beat, parts} from './steps.ts';

export type Theme = 'light' | 'dark';

export interface Engine {
  readonly id: string;
  readonly canvas: HTMLCanvasElement;
  readonly fps: number;
  readonly frames: number;
  /** Navigable steps (beats of the contract's steps). */
  readonly steps: Beat[];
  /** The marks behind them: a step may light other lines in its second half. */
  readonly parts: Step[];
  readonly events: EventEntry[];
  /** Every mark, unfiltered (scripts/export.mjs). */
  readonly marks: StepMark[];
  readonly data: AnimData;
  /** Fraction of the canvas width left of the pseudocode column (the web player crops there). */
  readonly split: number;
  readonly player: Player;
  readonly stage: Stage;
  readonly size: Vector2;
  frame(): number;
  playing(): boolean;
  onFrame(cb: (f: number) => void): void;
  seek(f: number): void;
  /** Play, optionally stopping at frame `until`. */
  play(on: boolean, until?: number): void;
  setSpeed(x: number): void;
  setTheme(t: Theme): void;
  setActive(on: boolean): void;
  render(): Promise<void>;
  /** Seek to f and resolve once it is drawn. */
  seekAndWait(f: number): Promise<void>;
}

export interface EngineOptions {
  /** Canvas pixels per scene pixel (1: 1920 × 1080). */
  scale?: number;
  /** Called when the scene logs an error (export.mjs reads the console). */
  log?: boolean;
}

/** `base` is the folder of player.js, which holds scenes/<id>.js. */
export async function createEngine(id: string, base: string, theme: Theme, o: EngineOptions = {}): Promise<Engine> {
  const t0 = performance.now();
  const project: Project = (await import(/* @vite-ignore */ new URL(`scenes/${id}.js`, base).href)).default;
  if (o.log !== false)
    project.logger.onLogged.subscribe(p => {
      if (p.level === 'error') console.error(`${id}: ${p.message}${p.stack ? `\n${p.stack}` : ''}`);
    });
  await document.fonts.ready;

  const rendering = project.meta.getFullRenderingSettings();
  const size = new Vector2(1920, 1080);
  const settings = {...rendering, fps: 60, size, resolutionScale: o.scale ?? 1};
  const fps = settings.fps;
  const stage = new Stage();
  stage.configure(settings);
  const player = new Player(project, settings, {paused: true, loop: false});
  const canvas = stage.finalBuffer;

  let frames = 0;
  let marks: StepMark[] = [];
  let playing = false;
  let until = -1;
  const subs: ((f: number) => void)[] = [];

  player.onRender.subscribe(async () => {
    await stage.render(player.playback.currentScene, player.playback.previousScene);
  });
  const ready = new Promise<void>(res => {
    player.onRecalculated.subscribe(() => {
      // marks are recorded as the scene runs; a seek back restarts it, so only a full list replaces the last
      const raw = marksOf(id).map(({time, ...m}) => ({...m, frame: Math.round(time * fps)}));
      if (raw.length >= marks.length) marks = raw;
      res();
    });
  });
  player.onDurationChanged.subscribe(d => (frames = d));
  player.onFrameChanged.subscribe(f => {
    if (playing && until >= 0 && f >= until) {
      const stop = until;
      play(false);
      if (f !== stop) player.requestSeek(stop);
    } else if (playing && f >= frames) play(false);
    for (const cb of subs) cb(f);
  });
  await player.configure(settings);
  player.setVariables({theme});
  await ready;

  const data = dataOf(id);
  const docs = contractDocs(id, marks, frames, fps, data.algorithm.lines);
  const play = (on: boolean, stop = -1) => {
    if (on && player.onFrameChanged.current >= frames) player.requestSeek(0);
    playing = on;
    until = on ? stop : -1;
    player.togglePlayback(on);
  };

  const engine: Engine = {
    id, canvas, fps, data, player, stage, size,
    split: CODE_SPLIT,
    get frames() { return frames; },
    get marks() { return marks; },
    steps: beats(docs.steps.steps),
    parts: parts(docs.steps.steps),
    events: docs.events.events,
    frame: () => player.onFrameChanged.current,
    playing: () => playing,
    onFrame: cb => void subs.push(cb),
    seek: f => player.requestSeek(Math.max(0, Math.min(frames, Math.round(f)))),
    play,
    setSpeed: x => player.setSpeed(x),
    setTheme(t) {
      player.setVariables({theme: t});
      player.requestSeek(player.onFrameChanged.current);
    },
    setActive: on => (on ? player.activate() : (play(false), player.deactivate())),
    render: () => stage.render(player.playback.currentScene, player.playback.previousScene),
    async seekAndWait(f) {
      player.requestSeek(f);
      for (let i = 0; i < 600; i++) {
        await new Promise(r => requestAnimationFrame(r));
        if (player.onFrameChanged.current === f) {
          await new Promise(r => requestAnimationFrame(r));
          return;
        }
      }
      throw new Error(`seek to ${f} timed out`);
    },
  };
  (engine as any).loadMs = performance.now() - t0;
  return engine;
}
