## 18. Algorithm animations

Status: draft for owner review (2026-12-13). Owner decisions of 2026-12-13:
every algorithm and every data-structure operation gets an animation; one
scene gives both the animation and its static key frames; day and night;
Motion Canvas; 3Blue1Brown-like motion inside the site's own typography;
pseudocode comes only from the note; animations replace widgets (§5 item 7);
outputs are built, not committed.

### 18.1 The block

An animation is a captioned figure (§5 item 7) with the class `animation`:

````markdown
::: {#fig-dijkstra-2 .animation}
Dijkstra's algorithm from $s$ on the graph of @exm-dijkstra-1.
:::
````

1. The id follows the figure rules (`fig-<folder>-<n>`), is numbered with the
   page's figures and is cited with `@`. The body is the caption only.
2. The scene is `anim/scenes/<id>.tsx`, its algorithm `anim/scenes/<id>.algo.ts`
   (§18.2); the name is the block id, so there is no second name to keep in
   step. One scene per block, one block per scene. The project entry of a scene
   is generated (`anim/vite.config.ts`), so a new scene needs no registration.
3. The animation shows the algorithm block (`\begin{algorithm}`) nearest
   before it in the same file; `algorithm="<caption>"` names another one of
   the same note. A note with several algorithms has one animation each.
4. An animation counts as the algorithm's static figure (§5 item 7, "every
   algorithm has pseudocode and a figure"): its key frames are that figure.
   A TikZ figure that tells the same story becomes redundant; it is removed
   only with the owner's approval, references pointed to the animation's id.
5. No new widgets. A widget whose algorithm gets an animation is removed in
   the same change.

### 18.2 What a scene contains

1. **Input**: the note's own example (§5 item 7), in `<id>.algo.ts`.
2. **Algorithm**: in `<id>.algo.ts`, with no rendering imports so it runs under
   plain node: a generator that runs the algorithm and yields the typed events
   of its family (graph: `init`, `queue`, `pick`, `consider`, `improve`,
   `keep`, `settle`, `finish`), returning the result, plus `reference`, a
   direct implementation, and `random`, random inputs. It is the only place
   the algorithm is implemented for the animation; `anim/tests` checks that
   every run agrees with the reference on the example and 200 random inputs.
3. **Choreography**: the family renderer (§18.4) turns events into motion by
   default; the scene writes only the moments that need more (a proof idea, a
   comparison worth slowing down).
4. **Marks**: `step(title)` at every event the reader may want to stop at,
   `key(title, caption)` at 3–9 moments that together tell the whole run.
   Key frames are the static figure; their captions are short, factual,
   own words ("b done; d[a] 4 → 3").
5. Length: 30–150 s at 1×. Text on the canvas is a one-line narration, the
   pseudocode, and labels; explanations stay in the note.

### 18.3 Pseudocode

1. The scene shows the note's algorithm block, never a copy.
   `build/anim_data.py` (on `build/model.py`) exports, per animation block,
   the algorithmic source, its caption and the note id to
   `anim/gen/<id>.json` (`make anim-data`; files of removed blocks are
   deleted), together with the same pseudocode as lines: number, depth, and
   parts (keyword, text, maths, procedure name, comment), made by
   `build/algorithmic.py` with pseudocode.js's words, numbering and
   indentation. A command it does not know is a `make check` error.
2. The scene typesets it like the website: line numbers in one column, Input
   and Output unnumbered, keywords in bold in the definition colour, maths
   through MathJax, the body serif, scope lines, rules above and below.
3. Scenes refer to lines by a text match (`code.line('decrease_key')`), never
   by number. A match that fails or is ambiguous stops the build.

### 18.4 Look and families

1. **Tokens.** Colours and fonts have one source,
   `site/_assets/tokens.json`, with a light and a dark value per role. It
   generates the site's CSS variables, the TikZ colour definitions
   (`build/figures.tex`) and the animation themes, so figures, animations
   and pages stay in step. Roles are the figure roles of §5 item 7
   (`primary`, `accent`, `secondary`, `muted`, `ink`, tints) plus states:
   current = `primary`, frontier/candidate = `accent`, final = `secondary`,
   idle = `muted`, rejected = `danger`.
2. **Type.** Narration and labels in the body serif (Source Serif 4), maths in
   MathJax's Computer Modern, UI in the sans (Source Sans 3).
3. **Day and night** follow the site's theme switch. Day: the canvas is the
   page background, no frame, no glow, so the animation reads as a figure.
   Night: the site's dark background, with glow on lit objects.
4. **Motion.** Objects move instead of only changing colour: values fly to
   where they are stored, old values drop away, focus dims what is not
   involved, a pulse runs along an edge being used. Eased timings from one
   table in the library; no linear tweens.
5. **Families.** Shared components and default choreography, in
   `anim/src/lib/families/`: `array` (cells, bars, pointers, swaps),
   `graph` (vertices, weighted edges, frontier, tree), `tree` (BST, heap,
   trie, union-find, segment tree), `table` (DP grids with dependencies),
   `string` (text, pattern, shifts), `geometry` (points, sweep, hull),
   `hash` (buckets, probes), `recursion` (call tree). A scene uses one family
   and the shared panels (pseudocode, variables, queue, narration). A new
   family needs the owner's approval, after a pilot scene.
6. **Base layer** (round 0, 2026-12-13), in `anim/src/lib/`, shared by every
   family:
   - three standard layouts, picked by name (`layouts.ts`): A, stage left and
     pseudocode right; B, a wide stage on top and pseudocode lower right (arrays);
     C, two linked stages left and pseudocode right (a heap as tree and array).
     `fit` maps a figure's coordinates into a stage box, so scenes place no
     panel by hand;
   - the variables panel (`i = 3`, values roll), named pointers that glide and
     stack on a shared target, the comparison badge (`a < b`, then true or
     false), in `widgets.tsx`;
   - beats (`beats.ts`): every family's choreography takes the scene's lines,
     narration and key-frame captions per event type;
   - operation scripts (`ops.ts`): a data-structure scene's input is a list of
     operations as the note writes them (`insert 5, delete 3`);
   - `diagram.tsx`: keyed nodes and links whose `sync` moves to a new
     structure (stay and glide, pop in, fade out; links follow their ends),
     shared by the tree and pointer families.

   Families, each a view, an event vocabulary (`<family>-events.ts`, plain TS)
   and a default choreography (`<family>-play.tsx`):
   - `array`: compare, probe against a key, swap, write, shift, lift and drop,
     range, split and merge, buckets and gather; cells or bars;
   - `tree`: tidy layout (in-order rank for binary trees, so a rotation moves
     nodes only vertically), node fields, paths, insert, delete, rotation,
     recolouring (red and black), key swaps, multi-key node split; linked to an
     array view in layout C;
   - `table`: 1D and 2D tables and matrices; a cell computed from the cells
     it uses, fill order, traceback;
   - `pointer`: linked lists, hash chains, skip-list levels, union–find
     forests with path compression (shape builders in `pointer-events.ts`);
   - `timeline`: interval bars on an axis, re-sorting, taking and skipping, a
     sweep line;
   - `graph`, extended: DFS colours and discovery/finish times, BFS layers,
     edge classes (tree, back, forward, cross), spanning-tree edges taken or
     skipped, a topological order strip.

   These cover what §18.4 item 5 lists for `hash` (pointer, array buckets)
   and part of `tree` (heaps, union–find); `string`, `geometry` and
   `recursion` come with their pilots.
7. **Gallery.** `anim/gallery/` is a scene tied to no note, outside the
   block checks, that shows every view and motion page by page, from the
   demonstration pseudocode `gallery.tex`. `make anim-gallery` builds it into
   `anim/dist-gallery/` and its key frames, both themes, into
   `anim/output-gallery/gallery/`, never to the website. Its look is reviewed
   before scenes are made in numbers; each later round (graph, array, tree,
   table, pointer, timeline scenes) starts with a pilot the owner approves.

### 18.5 Website

0. An animation is shown once it is built (`make anim`: its scene bundle
   and key frames exist); until then the website and the PDF leave the block
   out (`build/transforms.py`, `show_animations`). Its caption and number are
   those of any figure.
1. `build/web.py` emits an `.animation` block as a player: poster (first key
   frame), play, step and key-frame navigation, scrubber with step ticks,
   speed, full screen, then the key frames as a strip of captioned
   thumbnails that also navigate. Both themes' images are in the page; the
   site theme picks one. The player itself is `anim/src/player/` (shared
   with the viewer page), its styles `player.css`, bundled into the site's
   styles; its colours are the `anim` tokens as `--anim-<role>`.
2. The Motion Canvas runtime (with MathJax, the fonts and `src/lib`) is one
   shared file; each scene is a small bundle; `build/make_site.py` copies
   them and the key frames to `site/anim/`. `site/_assets/anim.html` loads
   the player when it scrolls into view and pauses it off screen.
3. `prefers-reduced-motion`: no autoplay, the key frames are shown first.
   Print: key frames only. Keys act only while the player has focus.

### 18.6 PDF

The key frames of the day theme, two per row, labelled (a), (b), ... with
their titles and captions; the block caption below (§15). `build/book.py`,
`key_frames_latex`; a block not built is left out (§18.5 item 0).

### 18.7 Build and checks

1. `make anim` (all scenes or `SCENES=<ids>`): `make anim-data`, install,
   bundle, export the key frames of both themes to `anim/output/<id>/` with a
   manifest. Outputs are never committed. CI builds them before the site
   pages, kept in a cache by the hash of their sources, so a key frame with
   overlapping text stops the deploy; a local PDF build needs `make anim`
   first.
2. `make check`: every `.animation` block has a scene and every scene a
   block; `algorithm=` resolves; no widget for a figure with an animation.
   Algorithm blocks without an animation are counted, not errors: `make
   check` prints the total, `python3 build/anim_data.py --coverage` the count
   per branch. `anim/exempt.yml` lists the algorithm blocks that get no
   animation, each by note id and caption (as `anim_data` names blocks), with
   its reason (owner decision, 2026-12-13); coverage counts them as covered.
   An entry that does not resolve to one block, lacks a reason, is listed
   twice, or names a block that has an animation is an error.
3. `make anim-check`: type check, the event-stream tests, and a render of
   every key frame in both themes that fails on overlapping text, text
   outside the canvas, text smaller than 28 px on the 1080p canvas (readable
   on a phone; `FS.min` in `theme.ts`), an error the scene logs (a failed
   pseudocode match), or a key-frame count outside 3–9.

### 18.8 Workflow

The library and families are built and reviewed first (pilot scenes:
Dijkstra, merge sort, binary heap, LCS). After that each animation is a
routine task done with the `/animate` skill: read the note, pick the family,
write input, events and marks, run `make anim-check`, look at the key
frames, add the block. Routine animations run on cheaper models, in
parallel by family.
