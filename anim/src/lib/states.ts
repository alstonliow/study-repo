/**
 * The one table of visual states (meta/SPEC.md §18.4 item 1). Every family
 * draws an element in a state through `look` (nodes, cells, bars, chips) or
 * `linkLook` (edges, links, connectors), so a state is the same colour role,
 * and the same cue besides colour, everywhere. The cues keep states apart for
 * colour-blind readers and in greyscale print; tests/states.test.ts checks
 * that states told apart by colour alone stay apart under deuteranopia.
 *
 *   state     role       border            fill          cue besides colour
 *   idle      sub        3                 none
 *   dim       faint      3, dashed         none          faded ink: not in the current operation
 *   frontier  frontier   4                 light tint    waiting candidates
 *   current   current    5                 strong tint   being processed (glow at night)
 *   update    update     5                 light tint    a value just changed
 *   final     final      8                 tint          thick border: settled
 *   path      current    8                 strong tint   thick border: an answer read back
 *   reject    reject     4, dashed         faint tint    dashed: a test that failed
 *   red       rbred      3                 solid         a red-black tree's red (its own token)
 *   black     ink        3                 solid         a red-black tree's black
 *
 * Plain TS (no rendering imports): tested under node.
 */
export type State = 'idle' | 'dim' | 'frontier' | 'current' | 'update' | 'final' | 'path' | 'reject' | 'red' | 'black';

/** The colour roles a look is made of (a Theme has them all). */
export interface Roles {
  name: 'light' | 'dark';
  bg: string;
  ink: string;
  sub: string;
  faint: string;
  current: string;
  frontier: string;
  final: string;
  update: string;
  reject: string;
  rbred: string;
  glow: number;
}

export interface Look {
  stroke: string;
  fill: string; // a tint over the background, or the solid fill of red and black
  bar: string; // the fill of a bar (stronger: a bar is mostly fill)
  ink: string; // text drawn on the element
  width: number; // border width at tier 1
  dash: number[];
  glow: number; // WebGL glow strength 0..1 at night (glow.tsx): only the focused element, `current`
}

/** A colour with an alpha, as #rrggbbaa. */
export function tint(hex: string, a: number): string {
  const h = hex.length === 4 ? `#${[...hex.slice(1)].map(c => c + c).join('')}` : hex.slice(0, 7);
  return h + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
}

/** Opacity of everything outside the current operation while a view is focused. */
export const DIM = 0.28;

/** Border widths: the cue of `final` and `path` is a border at least this much thicker than the rest. */
export const WIDTH = {thin: 3, mid: 4, strong: 5, thick: 8} as const;
export const DASH = [10, 8];

export function look(T: Roles, s: State): Look {
  const L = (stroke: string, a: number, width: number, extra: Partial<Look> = {}): Look =>
    ({stroke, fill: a ? tint(stroke, a) : tint(T.bg, 1), bar: tint(stroke, Math.max(0.32, a * 2)), ink: T.ink, width, dash: [], glow: 0, ...extra});
  switch (s) {
    case 'idle': return L(T.sub, 0, WIDTH.thin, {bar: tint(T.sub, 0.22)});
    case 'dim': return L(T.faint, 0, WIDTH.thin, {ink: T.sub, bar: tint(T.faint, 0.4), dash: DASH}); // dashed: told from idle by shape, not only by tint
    case 'frontier': return L(T.frontier, 0.16, WIDTH.mid);
    case 'current': return L(T.current, 0.3, WIDTH.strong, {glow: 1});
    case 'update': return L(T.update, 0.18, WIDTH.strong);
    case 'final': return L(T.final, 0.2, WIDTH.thick);
    case 'path': return L(T.current, 0.42, WIDTH.thick);
    case 'reject': return L(T.reject, 0.08, WIDTH.mid, {dash: DASH, bar: tint(T.reject, 0.16)});
    case 'red': return L(T.rbred, 0, WIDTH.thin, {fill: T.rbred, bar: T.rbred, ink: T.bg});
    case 'black': return L(T.name === 'dark' ? T.sub : T.ink, 0, WIDTH.thin,
                           {fill: T.name === 'dark' ? T.faint : T.ink, bar: T.ink, ink: T.name === 'dark' ? T.ink : T.bg});
  }
}

/** The colour of a state's text (a tag, a value) drawn without a shape. */
export function inkOf(T: Roles, s: State): string {
  const m: Record<State, string> = {frontier: T.frontier, current: T.current, final: T.final, update: T.update, reject: T.reject,
                                    path: T.current, red: T.rbred, dim: T.sub, idle: T.ink, black: T.ink};
  return m[s];
}

/**
 * Link states: edges of a graph, links of a diagram, connectors.
 *   idle     faint, thin
 *   active   frontier, medium        (being followed)
 *   path     current, thick          (on the answer)
 *   tree     ink, medium             (a search tree's edge)
 *   chosen   final, thick            (an MST's taken edge)
 *   reject   reject, dashed
 *   dropped  faint, dotted, faded    (skipped for good)
 *   back, forward, cross: DFS classes, each its own dash pattern
 */
export type LinkState = 'idle' | 'active' | 'path' | 'tree' | 'chosen' | 'reject' | 'dropped' | 'back' | 'forward' | 'cross';

export interface LinkLook {
  stroke: string;
  width: number;
  dash: number[];
  glow: number;
  opacity: number; // 1 except `dropped`
  label: string; // colour of the link's label (a weight)
}

export function linkLook(T: Roles, s: LinkState): LinkLook {
  const K = (stroke: string, width: number, extra: Partial<LinkLook> = {}): LinkLook =>
    ({stroke, width, dash: [], glow: 0, opacity: 1, label: T.sub, ...extra});
  switch (s) {
    case 'idle': return K(T.faint, 4);
    case 'active': return K(T.frontier, 6, {label: T.frontier});
    case 'path': return K(T.current, 9, {label: T.current});
    case 'tree': return K(T.ink, 6);
    case 'chosen': return K(T.final, 9, {label: T.final});
    case 'reject': return K(T.reject, 6, {dash: [14, 10], label: T.reject});
    case 'dropped': return K(T.faint, 3, {dash: [4, 10], opacity: 0.5});
    case 'back': return K(T.reject, 5, {dash: [14, 10]});
    case 'forward': return K(T.current, 5, {dash: [24, 8, 4, 8]});
    case 'cross': return K(T.sub, 4, {dash: [4, 10]});
  }
}
