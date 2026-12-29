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
6. **Contract v2** (phase 0b, 2026-12-14; `src/lib/contract.ts`), for the
   synced HTML pseudocode and the list of steps of the player. Every mark
   records the event it belongs to (`mark(title, {of: event})`; a family's
   step and its key frame share one event), the pseudocode lines lit at that
   moment and the narration under the canvas; the pseudocode and the caption
   report what they show, so scenes write nothing for it. The export writes,
   next to `manifest.json`:
   - `events.json`: per event, its type, the frame its step starts at, the
     frame the next starts at, its key frame if any, and the lit lines
     (indices into the block's `algorithm.lines`, with their printed numbers);
     an event a family folds into its neighbour (Dijkstra's queue update after
     init) belongs to that neighbour;
   - `steps.json`: every step with its frame, title, narration, key-frame
     caption, lines and event.

   `contractProblems` checks them at export, and `tests/contract.test.ts`
   checks every exported scene (Dijkstra and the gallery): frames in order and
   in the scene, key frames with captions and inside their event, lines that
   exist; a scene with a note lights its pseudocode from the first event on
   (a later unlit event is a deliberate clear, as Dijkstra's settle). An
   algorithm file may declare `input` (`src/lib/input.ts`): a schema, a
   validator that answers in sentences and an auto-layout hook, reserved for
   "run on your own input"; no UI yet; the test checks the example and random
   inputs against it. No quiz or predict-next-step hooks.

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
   The motion tokens (`motion` in tokens.json, `motion.ts`) give durations,
   easings, the stagger between the items of a group and the slow pace: an
   event of a type that can end in a key frame (or that the scene's `slow`
   names) moves at 1.5× the time. Values travel on arcs (`arc`), pops
   overshoot and settle (`spring`). At night the one focused element (state
   `current`) gets a soft WebGL glow (`glow.tsx`), nothing else glows. The
   variables dock can keep a replaced value beside the new one, struck
   through (`history`). A formula changes by a TeX glyph morph (`morphTex`);
   a structure turns into another by moving its nodes (`regroup`; `gather`
   and `scatter` build a tree from an array's cells and send it back). The
   frame's camera (`zoom`, `pan`, `home`) moves the stage regions only; while
   it is away from home the region checks are skipped.
5. **Families.** Shared components and default choreography, in
   `anim/src/lib/families/`: `array` (cells, bars, pointers, swaps),
   `graph` (vertices, weighted edges, frontier, tree), `tree` (BST, heap,
   trie, union-find, segment tree), `table` (DP grids with dependencies),
   `string` (text, pattern, shifts), `geometry` (points, sweep, hull),
   `hash` (buckets, probes), `recursion` (call tree), and since phase 0b
   (approved 2026-12-13) `memory`, `callstack` and `seq` (item 6). A scene uses one family
   and the shared panels (pseudocode, variables, queue, narration). A new
   family needs the owner's approval, after a pilot scene.
6. **Base layer** (round 0, 2026-12-13), in `anim/src/lib/`, shared by every
   family:
   - one frame (`frame.tsx`, phase 0b, 2026-12-14): the pseudocode is a
     fixed full-height column on the right; the title, the variables dock and
     the caption dock sit at fixed places on the left; the layouts A, B and C
     (`layouts.ts`) divide only the rest of the left side: A, one stage and an
     optional auxiliary strip; B, a stage on top and a wide auxiliary region
     below (arrays with buckets or a table); C, two linked stages (a heap as
     tree and array). Every box is on an 8 px grid with one spacing scale
     (`SPACE`); sizes come in canonical units (`UNIT`: cell, node, level, key)
     scaled by one of three tiers (1.5, 1.25, 1), the largest that fits, and a
     figure that does not fit at tier 1 is an error, never shrunk further.
     `fit` maps a figure's coordinates into a stage box, so scenes place no
     panel by hand; a region the scene leaves empty goes to the stage;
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

   Data-structure views (phase 0b part 3, 2026-12-14), each with events, a
   default choreography and `SAY`, colours only from the state table and
   `watchEmpty` on whatever can be empty:
   - `memory`: words in rows with their byte addresses (hex); `alloc` outlines
     a named block, `free` dashes it and blanks its words; a pointer is a word
     that prints an address, with an arrow that swings when re-pointed; copies
     fly, so a dynamic array's resize-and-copy (`pushBack`) is n flights; an
     array's consecutive words beside list nodes scattered in memory;
   - `callstack`: frames stacked on a floor, fn(args) and locals; a call drops
     a frame with a spring, a return lifts it and flies its value into the
     caller's local; for recursion, merge sort, depth-first search;
   - lists (`listShape` options): singly, doubly (next over prev, a tail),
     circular (the way back runs round the row), with a sentinel `nil`;
     diagram links take `offset`, `bend` and a `label`;
   - `seq`: a stack (a column, `top`), a queue and a deque (a row, `front` and
     `back` markers); a queue in a circular buffer (`RingView`: slots on a
     circle, head and tail moving round, wrapping is one more step), linked to
     an array view of the same slots;
   - heaps: `heapScript` (insert, extract-min as visits, comparisons and
     swaps); tree events `gather` and `scatter` read the linked array as the
     tree and send it back; a removed node's slot empties (`vacate`); the
     Fibonacci root list (`fibShape`): a circular doubly linked list of trees
     drawn from the `min` box, marked nodes with a dot;
   - `hash`, open addressing: linear probing, the key as a chip hopping along
     its probe sequence over the array view, `h(k)` under the home slot,
     tombstones (†, dashed) walked past and reused; chaining stays in `pointer`;
   - tries (`trieShape`, `trieScript`): the tree view, one node per prefix,
     letters on the links, word ends drawn final.

   One state table (`states.ts`) gives every family its look: a node, cell,
   bar or chip in state idle, dim, frontier, current, update, final, path,
   reject, red or black, and a link in state idle, active, path, tree,
   chosen, reject, dropped, back, forward or cross. Red–black red is its own
   token (`rbred`), not the reject colour. States never rely on colour
   alone: final and path have a thick border, reject a dashed one. Focus
   dims what is not involved to one opacity (`DIM`). The comparison badge
   points at its two operands and answers with a drawn ✓ or ✗. Each family
   has default narration per event (`SAY` in `<family>-play.tsx`), which a
   scene overrides only where it says more.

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
   frame), a narration line, a panel, the control bar, then the key frames as
   one row of captioned thumbnails that slides sideways and also navigates.
   Both themes' images are in the page; the site theme picks one. The player
   itself is `anim/src/player/` (shared with the viewer page; player 2.0,
   phase 0c, 2026-12-14; its interface redone 2026-12-29), its styles
   `player.css`, bundled into the site's styles; its colours are the `anim`
   tokens as `--anim-<role>`, tints mixed from them in OKLCH, no colour
   literal (a test checks). Files: `player.ts` (entry: `mount`, `preload`,
   `engine`), `engine.ts` (one scene: the Motion Canvas player and stage, and
   the contract computed in the browser with `contractDocs`, the function the
   export writes `events.json` and `steps.json` with), `mount.ts` (chrome,
   keys, deep links), `code.ts`, `list.ts`, `compare.ts`, `tip.ts`, and
   `steps.ts` (plain arithmetic, tested).
2. **The drawing alone on the canvas; words are HTML.** The web player crops
   the canvas to the drawing: left of the pseudocode column (`CODE_SPLIT` in
   `src/lib/layouts.ts`; the export writes it to the manifest as `split`, and
   `web.py` sets the crop from it, so the poster is cropped before the
   runtime loads), below the title and above the narration (`WEB_CUT`, the
   same for every scene; `--cut-top` and `--cut-h` in `player.css`, a test
   compares them). A scene keeps everything it draws inside its stage and
   docks, so nothing crosses these lines. Hiding the parts inside the scene
   would change the layout the key-frame checks pass; cropping keeps every
   frame identical to the key frames, which with the PDF keep the whole
   canvas. The narration (`say`) stands under the drawing at reading size, in
   a place as high as the scene's longest one, so nothing moves from step to
   step.
3. **The panel** beside the drawing (under it on a phone) holds the note's
   pseudocode, set as HTML from the scene's data (`anim/gen/<id>.json`,
   bundled with the scene), its maths as SVG from the runtime's own MathJax
   (the page's MathJax is never touched). The lines lit at the current step
   are lit under one marker that glides from line to line; a click on a line
   (or Enter, with ↑/↓ moving between lines) seeks to the next event that runs
   it and plays that event. Lines no event lights are not links. A button (S)
   puts the **list of steps** in its place: every narration of the run, the
   key frames with their titles as landmarks, the current one marked; a click
   goes there.
4. **Stepping.** Steps are the contract's steps, with neighbours that say the
   same (a motion and its key frame) taken as one (`beats`), so one press is
   one new sentence. A step is shown *settled* (its key frame, else the frame
   before the next step). Forward by one plays that step's motion and stops
   where it settles, a press while it plays finishes it at once; back,
   key-frame jumps and deep links jump, the text and the lit lines at once and
   the canvas as soon as it is drawn. Before the first use the player stands
   at the poster's step.
   **The track** is the only timeline: one segment per step, as long as it
   plays, a dot over each key frame, the current step in colour. A click shows
   that step settled; a drag moves freely and then plays on to where the step
   settles; under the mouse stands the step's narration. A finger scrubs only
   once it moves sideways, so scrolling past changes nothing. Keyboard and
   assistive technology use the range input under it (one step at a time).
5. **Bar and modes.** Step back, play (replay at the end), step on, the
   track, the step's number, speed (one button: 1, 1.5, 2, 0.5), the list,
   full screen (not where the browser has none, an iPhone). Icon buttons with
   tooltips that give the name and key, no hint text (owner rule). A click on
   the drawing plays and pauses; a swipe across it steps.
   - *compare*: a second scene beside the first, configured in
     `anim/compare.yml` (`left`, `right`, `by`: step, key or time; `demo`:
     viewer only). The second follows the first through a piecewise-linear
     time warp between matching steps (`warp`), so step i plays against step
     i at each scene's own pace. On the website both players of a non-demo
     pair get the switch. The demo pairs Dijkstra with the gallery (its own
     build and runtime) on the viewer page: `?id=fig-dijkstra-2&compare=gallery&by=key`.
     `make check` checks the file.
   Taken out 2026-12-29 (meeting of six readers: they took room from the
   drawing and doubled what the track and the list do): scrollytelling,
   picture in picture, the event minimap with its peek.
6. **Deep links.** `#<block-id>@<step>` (step from 1) scrolls to the
   player, mounts it at once and shows that step settled; once the reader has
   used the player, the address follows the step through
   `history.replaceState` (at most four times a second). `hashchange` is
   followed too.
7. **Layout.** The drawing is as large as the window allows. On a wide window
   the player runs out of the text column to the right, up to 1200 px
   (`fit` in `site/_assets/anim.html`); the right margin (table of contents)
   fades while a player lies over it. On a phone it takes the whole width.
   The player is a container (`container-type: inline-size`): from 34rem of
   stage the drawing and the panel sit side by side, in a low window the
   drawing gives way so that it, the narration and the bar are seen together;
   below 34rem the panel goes under the drawing (scrolling within 13.5em) and
   the track takes a row of its own above larger buttons (at least 42 px).
   Tooltips use CSS anchor positioning (a script places them where it is
   missing).
8. **Accessibility.** Keys while the player has focus: Space or K play and
   pause, ←/→ step, Shift+←/→ key frame, `,`/`.` one frame, Home/End,
   1–9 key frame n, S list of steps, F full screen, C compare; a focused
   button keeps its own Space. The narration is a polite live region, silent
   while the run plays; the range input's value text names the step. Visible
   focus rings (`--anim-current`, 2 px). `prefers-reduced-motion`: no
   autoplay, no transitions; play becomes a slideshow of key frames (one
   every 3 s at 1×) and every step jumps to where it settles.
   `tests/player.test.ts` checks the chrome's contrast in both themes (text
   4.5:1, controls 3:1). What a scene dims stays readable (`DIM` 0.45).
9. **Loading.** The Motion Canvas runtime (with MathJax, `src/lib` and the
   player's chrome) is one shared file, about 0.71 MB gzip (budget 1 MB);
   the eight fonts are files of their own (`dist/assets/`, 0.17 MB, fetched
   in parallel) rather than base64 inside it; each scene is a small bundle;
   `build/make_site.py` copies them and the key frames to `site/anim/`.
   `site/_assets/anim.html` fetches the runtime while the page is idle once a
   player is within two screens, mounts the player within 300 px of the
   viewport, and pauses it off screen. Measured 2026-12-14 (local server,
   Chrome): mount to first frame about 0.2 s, scrolling to a ready player
   0.25 s after the idle preload, 0.34 s without.
10. **Worker rendering, not adopted** (spike 2026-12-14). The scene bundle
   loads in a module Worker and OffscreenCanvas works there, in Chrome and
   WebKit alike, but Motion Canvas needs the DOM to run a scene:
   `document.fonts`, `Stage` and `getContext` create canvases with
   `document.createElement`, and every `Layout` node lays out through a
   hidden `<div>` that `View2D` attaches to the page. A Worker would need a
   DOM shim with real flexbox; the main thread renders.
11. Print: key frames only. Keys act only while the player has focus.
   Checked in Chrome and WebKit (Safari's engine), desktop and a 390 px
   phone viewport; Firefox untested here.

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
   Staleness (owner decision, 2026-12-20): each `<id>.algo.ts` begins with
   `// note-source: <8 hex digits>`, a hash of the algorithm block it was
   written from (whitespace ignored). `make check` warns when the block has
   changed since, or the stamp is missing; after reviewing the scene,
   `python3 build/anim_data.py --stamp <id>` records the new hash (no id: all).
   Only the pseudocode is hashed, not the note's figure or example.
3. `make anim-check`: type check, the event-stream tests, and a render of
   every key frame in both themes that fails on overlapping text, text
   outside the canvas, text smaller than 28 px on the 1080p canvas (readable
   on a phone; `FS.min` in `theme.ts`), text with contrast below 4.5
   against what is drawn under it, content outside its layout region, a
   region filled less than half (a region may be declared to end nearly empty, `Frame.mayEmpty`: heap sort's tree), an empty stage, a ghost (an index, tray or
   strip label drawn with nothing to label), an error the scene logs (a
   failed pseudocode match), or a key-frame count outside 3–9. The unit
   tests check the state table: text contrast at least 4.5 on every fill
   in both themes, and states that differ only in colour stay apart under
   simulated deuteranopia. `make anim-gallery` runs the same render checks
   on the gallery; a few gallery key frames are in the visual regression
   (`tests/visual/refs.yml`). `node anim/scripts/video.mjs <id> [theme]`
   writes an mp4 and `build/anim_sheet.py` the day/night and deuteranopia
   contact sheets for review.
4. The player (§18.5): `tests/player.test.ts` checks its arithmetic (steps,
   settling, line seeks, deep links, the compare warp), its crop against
   `layouts.ts`, the contrast of its chrome and that `player.css` has no
   colour literal; `make check` checks `anim/compare.yml` (both sides are animation blocks, the
   gallery only in a demo pair, `by` is step, key or time, no pair twice).

### 18.8 Workflow

The library and families are built and reviewed first (pilot scenes:
Dijkstra, merge sort, binary heap, LCS). After that each animation is a
routine task done with the `/animate` skill: read the note, pick the family,
write input, events and marks, run `make anim-check`, look at the key
frames, add the block. Routine animations run on cheaper models, in
parallel by family.
