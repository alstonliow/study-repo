### 17.9 Visibility and the privacy boundary

1. Every entity is **public** or **private**. Private: personal content, that
   is ideas, goals, decisions, logs, personal reading records, and anything
   else the owner marks private. Public: the study notes, problems and
   solutions, and projects, both course and personal (owner decision,
   2026-11-19; §17.13).
2. Visibility follows from where an entity is stored, never from a field that
   could be forgotten. Public entities are stored in this repository. Private
   entities are stored outside its public history. The first implementation
   is a private Git repository mounted at `private/`, added in the Resources
   phase. The rules below do not depend on that mechanism.
3. Rules:
   1. A public entity never references or relates to a private one (check
      error), because its title would leak. Private entities may point to
      public ones. A private build reports this case by name. A public build
      sees only "missing" (§17.4). Writing a private id in a public file
      already reveals that the id exists, and git history keeps it, so the
      owner runs the private `make check` before committing. Private ids
      follow the same id rules and must not clash with public ids; only a
      private build can check this.
   2. A **public build** (CI, the public website, published PDFs) never reads
      the private store. Its output is the same whether or not the private
      store is present.
   3. A **private build** runs locally, reads both, and is never published.
      If the private store is missing it warns and builds the public part.
   4. Private content never appears in any public file: pages,
      `site-data.json`, search index, graphs, redirects, summaries or PDFs.
   5. Private content is never copied into the public tree.
   6. The private store's layout and the private build are in §17.14.
4. Progress marks are personal records already kept outside the repository
   (the owner's Cloudflare D1 database, reached through the Worker in `sync/`
   with a secret sync key; newer mark wins); they stay there.
   The browser also keeps an append-only log of mark changes (localStorage
   `study-progress-log`, backfilled once from the last-change times). Only
   the activity heatmap (§13) reads it; it stays in the browser and is not
   synced.
   Block marks (owner decision, 2026-12-16): the note page also puts the same
   three-step mark (New, Learned, Reviewing, Mastered) on each definition,
   theorem-like and example block (kinds def, thm, prp, lem, cor, exm and the
   documentation kinds cpt, cmd, ses), stored under the block id, which is
   unique across the repository and never renamed. A block mark is independent
   of the note's own mark and of the other blocks: nothing is derived or
   overwritten. It sits faint at the top right of the box and is not written
   to the change log like a note's mark, so the heatmap counts it (the backfill below
   is not logged). The page's contents show a marked block's state as a dot
   beside its entry (amended 2026-12-22; until then a row of dots under the
   title). Block marks are not shown on
   summary pages, in hover cards or in print. All marks are circles. The note's
   own mark stands under its title and again at the end of the page.
   Once per note and browser, a note marked before 2026-12-17 gives its state to
   the blocks of its page that have no mark yet (stamped with the note's own
   time, so a newer mark wins); exercises are not backfilled.
   Activity heatmap (owner decision, 2026-12-16): the day list shows each note
   with the blocks marked under it (labels and names from the generated
   `blocks.json`, fetched on the home page and the overview of the paths only), and hovering a note opens a
   card of its blocks as dots in their current state, grouped by kind, the ones
   marked that day solid; a dot links to its block and its tooltip gives label,
   state and date. The day's tooltip adds the block count and a colour per kind.
   Review (owner decision, 2026-12-22): a marked note, block or exercise is due
   again 1 day after its last mark when Learned, 7 days when Reviewing, 30 days
   when Mastered (`StudyProgress.due`, `_assets/progress.html`). The most overdue
   for its interval comes first, at most one item of a note and one coding
   exercise at a time. A mark on the note also counts as a look at its blocks.
   Examples, terminal sessions and online-judge problems are left out.
   "Remembered" moves the item one state up (Mastered stays, with today's date),
   "Forgot" puts it back to Learned. Nothing beyond the marks is stored.
5. §10 and the `raw/` rules apply to all content. Excluded material is not
   allowed in the private store either, except the tutoring exercises of
   §17.15.6 (owner decision, 2026-11-20).
