## 5. Block types

Content blocks are Pandoc fenced divs (`:::`).

Allowed classes: `definition`, `theorem`, `proposition`, `lemma`, `corollary`,
`claim`, `proof`, `example`, `remark`, `problem`, `solution`, and for tool
notes `concept`, `command`, `session`, `pitfall` (item 10). The registry of
kinds (prefix, word, numbering, colour) is `build/kinds.py` (§16.7).

1. Every block in `note.md`, `example.md` and `exercise.md` carries a stable id
   with a prefix: `def-`, `thm-`, `prp-`, `lem-`, `cor-`, `exm-`, `prob-`,
   `fig-` (numbered, can be cross-referenced with `@`), and `rmk-` (remark),
   `clm-` (claim). `rmk-`/`clm-` ids are not numbered and are not used in
   `@`-references; they exist so that courses and progress tracking can name
   the block (§13). Ids are never renamed or reused.
2. `proof` blocks carry no id. A proof belongs to the block just before it.
   Blocks inside `solution.md` belong to their solution and need no id.
3. Blocks carry no course markup. Course scope is defined in
   `meta/courses/<id>.yml` (§13).
4. A block title goes in a `name` attribute: `{#thm-sum-rule .theorem name="Sum rule"}`.
   Use single quotes around the value if the title contains `"`.
5. 1058note `note` environments become `remark` blocks. New and revised notes
   have no `remark` blocks (owner decision, 2026-12-06, §7.9); the `remark`
   kind remains only for notes not yet reviewed.
6. Examples stay inside `note.md` in the author's order; `example.md` is for
   additional worked examples.
7. Drawings (TikZ, circuitikz, picture) are kept as raw LaTeX blocks
   (```` ```{=latex} ````). The website build compiles them to SVG.
   Algorithms are raw LaTeX blocks too, written in `algorithmic` syntax:
   `\begin{algorithm}`, `\caption{...}`, `\begin{algorithmic}`, then `\INPUT`,
   `\OUTPUT`, `\STATE`, `\IF{..}`/`\ELSIF{..}`/`\ELSE`/`\ENDIF`,
   `\WHILE{..}`/`\ENDWHILE`, `\FOR{..}`/`\ENDFOR`, `\RETURN`, `\COMMENT{..}`.
   The website renders them as text with pseudocode.js (`site/_assets/pseudocode.html`);
   they are not compiled to SVG. A PDF build must define `\INPUT` and `\OUTPUT`.
   **Every algorithm has pseudocode and a figure** (owner rule, 2026-11-18).
   An algorithm is a named procedure that a note states, such as Dijkstra, Prim
   or merge sort; a note with several algorithms treats each one separately.
   Each algorithm gets an `algorithmic` block in or right after the block that
   states it. The prose description stays, and the pseudocode is added to it.
   Each algorithm also gets at least one captioned static figure that runs it
   on the note's own example. When nothing useful can be drawn, an `editor=`
   remark says why. A widget stays optional (see below). This rule is checked
   by review, not by `make check`.
   **Figures with a caption** are a div with a `fig-` id holding the drawing,
   then the caption as the last paragraph. They are numbered per page
   ("Figure 1") and referenced as `@fig-...`, also from other notes. Ids are
   `fig-<folder name>-<n>`, e.g. `fig-trees-2`; when two folders share a
   name, put the parent folder first, e.g. `fig-relations-counting-1`. A drawing without a caption
   needs no div.

   ````markdown
   ::: {#fig-trees-1}

   ```{=latex}
   \begin{tikzpicture}[dotgraph] ... \end{tikzpicture}
   ```

   A tree

   :::
   ````

   **Shared drawing styles.** Figures never hard-code colours, line widths,
   font sizes or node sizes; they use only the names defined in the preamble
   in `build/make_site.py`, so the look of every figure is changed in one
   place. Coordinates and scales (`x=0.6cm`, `scale=0.8`) are layout and stay
   in the figure. `make check` warns about raw values.
   - Colours (roles): `primary` (blue), `accent` (red-brown, for emphasis),
     `secondary` (green), `muted` (grey), `ink` (near-black). Fixed tints:
     `primarySoft`, `primaryLight`, `primaryMid`, `primaryStrong`,
     `accentSoft`, `accentLight`, `secondarySoft`, `neutral` (cell grey),
     `rule` (light lines).
   - Text: `lbl` (labels), `tick` (axis ticks, small notes), `note`,
     `heading`, `big`, `lbl bold`, `heading bold`.
   - Lines: `emph`, `bold`, `hl` (highlighted edge), `faint`, `gridline`.
   - Graphs: `graph` (all nodes labelled vertices), `dotgraph` (all nodes
     dots), `vertex`, `small vertex`, `dot`, `hl dot`, `hollow dot`, `pt`
     (radius for `circle[pt]`).
   - Areas: `regionA`/`regionB`/`regionC`, `tintA`–`tintD` and
     `overlapA`/`overlapB` (translucent fills), `shade`.
   - Cells, bars, boxes: `cell`, `cell frame`, `hl cell`, `bar`, `box`,
     `hl box`, `ball`, `hl ball`.
   - Labels and maps: `lab`, `edge label`, `set` (an oval for a domain or
     codomain), `map` (an arrow between elements).

   The website shows figures at 1.3 times their natural size.

   **Animations** (owner decision, 2026-12-13): an algorithm's figure may be
   an animation, a `fig-` block with the class `animation` whose key frames
   are the static figure; see §18. No new widgets are written. The widgets
   of algorithms were removed (owner decision, 2026-12-13); the six that
   remain show calculus and linear-algebra computations.

   **Interactive widgets (website only, legacy).** A captioned figure may get an
   interactive step-through version on the website: a widget in
   `site/_assets/widgets.html`, registered under the figure's id, appears right
   below the caption. It replays the figure's example frame by frame (previous,
   next, play, a slider) and may let the reader enter their own input. The note
   itself is unchanged and the PDF shows only the static figure, so every
   widget must have a static figure that tells the same story. Widgets are
   written by hand in plain JavaScript (no libraries), use the theme colours of
   `styles.css`, and are hidden in print. `make check` reports a widget whose
   figure id does not exist.
8. `example` blocks may carry `level="easy|medium|hard"`, filled in by the owner
   only.
9. **Code examples** (owner decision, 2026-11-18). Code that shows how a
   definition or algorithm is used in practice goes into `code.md`, as
   `example` blocks (`exm-` ids, numbered with the page's other examples, shown
   under a "Code" heading after the examples). Code never replaces the
   mathematics: the definition and, for an algorithm, the `algorithmic`
   pseudocode (item 7) come first in `note.md`.
   - Every block in `code.md` carries `origin`: `self` (our own code),
     `external` (copied unchanged) or `adapted` (copied, then changed; a
     comment in the block says what changed). `external` and `adapted` need a
     `source` key that resolves to a resource node (§17.12). Only code under a
     permissive licence (MIT, BSD, Apache) may be copied (§10). An `example`
     block elsewhere may carry the same attributes.
   - Code is self-contained: helpers of the original are inlined or dropped,
     plotting code is dropped, names follow `meta/notation.md` where it does
     not hurt the code. About 40 lines at most per code block; several small
     examples beat one long one. The block names the libraries it needs.
   - The printed output follows in a ```` ```text ```` block, so the page and
     the PDF show the result without running anything.
   - Code is Python in ```` ```{.python} ```` fences. A block that runs in the
     browser is marked ```` ```{.python .runnable packages="numpy,einops"} ````
     (`packages` optional): the website adds a Run button and an editor and
     loads Pyodide (pinned version, from a CDN) on the first click only.
     Code that needs a package Pyodide lacks (PyTorch, transformers, z3) is
     not `.runnable`; where a short NumPy version teaches the same thing, it
     follows as its own `adapted` block marked `.runnable`.
   - Builds and CI never run the code of `code.md`. `make check` only parses
     it (syntax errors are errors) and checks `origin`/`source`. The one code
     that checks do run is the solution of a coding exercise against its
     tests (§6.4, item 8).
     Experiments whose results are plots are run once locally; the numbers go
     into a static pgfplots/TikZ figure (item 7).
10. **Documentation-style blocks** (owner decision, 2026-12-08), for tool notes
    (§7.10) only, in place of `definition` and `example`. Unnumbered, cited by
    name with `@`; styled after the USACO Guide (`site/_assets/doc-blocks.html`).
    - `concept` (`cpt-`, `name` = the term): an idea other notes cite (branch,
      commit). Blue panel; listed on summaries.
    - `command` (`cmd-`, `name` = the command, set as code): a line with the
      synopsis in code (`` `git merge <branch>` `` and what it does), then the
      options as a definition list (`` `--abort` `` / `: meaning`). Table card;
      listed on summaries, so a chapter summary is its command sheet.
    - `session` (`ses-`, `name` = a caption): prose and plain ```` ``` ````
      blocks of a terminal session; lines starting with `$ ` are commands, the
      rest output. The output is real, from running the commands (fixed author
      and dates for git), never invented. Dark code block with a Copy button
      that copies the commands only.
    - `pitfall` (`pit-`, `name` = the mistake): what goes wrong and the fix, in
      two or three sentences. Yellow panel.
    - Layout containers with no id: `::: {.panel-tabset}` with `###` tabs for
      platform or version variants (macOS / Linux, new / old command), and
      `::: {.callout-note collapse="true" title="Optional: ..."}` for material
      beyond the course.

```markdown
::: {#def-tautology .definition}
A compound proposition is a *tautology* if
$$ p \equiv \mathrm{T} $$
for every assignment of truth values.
:::

::: {.proof}
1. First step.

2. Second step.
:::
```
