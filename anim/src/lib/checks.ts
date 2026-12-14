/**
 * Hooks for the key-frame checks (src/player/layout.ts, meta/SPEC.md §18.7
 * item 3). A view marks a container that must never be shown empty (a strip
 * with no items, an index with no cell under it): while it is visible and
 * `empty()` holds, the key frame fails. Plain TS (no rendering imports).
 */
export function watchEmpty(n: object, what: string, empty: () => boolean) {
  Object.assign(n, {__empty: empty, __what: what});
}
