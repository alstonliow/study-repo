---
title: Repository Specification
version: 0.3
status: draft
---

# Repository Specification v0.3

This file is the normative specification for this repository: the notes, and
the domain model (§17) that all content follows.
It is consolidated from `meta/PLAN.md` §5–§6. Where they differ, this file wins
once approved.

- **v0.1**: drafted in P1, before the pilot.
- **v0.2** (2026-11-15): provenance and course scope separated (§1, §13); every
  block except proofs carries an id (§5); one shared parser (`build/model.py`);
  branches in `meta/taxonomy.yml`. Frozen (see §9).
- **v0.3** (2026-11-16): the domain model (§17): entities, identity,
  references, typed relationships, backlinks, outlines and placement with an
  optional book level, numbering context, and public/private visibility. The
  repository becomes a personal knowledge system whose public part is the
  study notes. Implemented in phases (§17.10).

## 1. Scope

- The repository is a personal knowledge system built from entities (§17). Its
  public part is the study notes described in §2–§16. Its private part holds
  personal content, kept behind the privacy boundary (§17.9). New entity types
  are added one at a time, each specified here before it is built.
- Notes cover topics under `notes/`, organised by knowledge topic only.
- Sources (units, books, open courses) are never directories. They appear only
  as YAML metadata (`sources`, `source`) and in generated `sources/` mappings.
- **Provenance and scope are different things.** `sources` / `source` record
  where content came from (attribution, copyright). Which course *requires* a
  piece of content is recorded only in the course files `meta/courses/<id>.yml`
  (§13). A course never changes a note, and a source key never puts content in
  a course.
- First batch: discrete mathematics within FIT1058 scope, plus the probability
  chapter of 1058note (see `meta/taxonomy.md`).

## 2. ids and naming

1. A knowledge point is a folder under `notes/`.
2. Its `id` equals its path without the `notes/` prefix, for example
   `math/discrete/logic/propositional/truth-values`. The id is not stored
   separately.
3. Folder names are lowercase English words joined by hyphens.
4. Paths are at most 3–4 levels below the field (for example below
   `math/discrete/`).
5. `meta/taxonomy.md` fixes the top two levels and the branches;
   `meta/taxonomy.yml` is the machine-readable list of parts and branches (order,
   display title, one-line description) and, for each branch, the order of its
   notes (`notes:`, folder names). Every note is listed there; topic order on
   the website comes only from this list, never from source keys. The two files
   are changed together. A part may name its `field:` (for example
   `Mathematics`, `Computer Science`); parts of one field are listed together and
   the website groups them under a collapsible field heading. The field is a
   navigation level only: it changes no id and no number. A part may also name a
   `group:` inside its field (for example `Probability` for Probability and Advanced
   Probability); it only groups the course filter (§13 item 6). A part with `book: false` only groups the navigation:
   it is not a book (§16.1, §17.7). Leaf folders are created only when content is added. No empty
   directories in advance.
6. ids are not renamed without the owner's approval. When a knowledge point is split, the
   original id stays as an overview so existing references do not break.
7. **Moving** a knowledge point or a folder of them is done only with
   `build/move_note.py OLD NEW`. It rewrites `@sec-` references, `requires`,
   course files and `meta/taxonomy.yml`, and adds the old id to the note's
   `aliases` (§4). The website keeps a redirect page at every old address, and
   progress marks saved under an old id move to the new one. An alias is never
   reused as the id of another note. Block ids never change when a note moves.
8. ids name things; they never encode numbers, courses or books (§17.3). Block
   ids are unique across the whole repository, public and private.

## 3. Folder contents

| File | Required | Content |
|---|---|---|
| `note.md` | yes | Definitions, theorems, proofs, remarks |
| `example.md` | no | Worked examples |
| `code.md` | no | Code examples (§5.9): `example` blocks built around code |
| `exercise.md` | no | `problem` blocks (§6), written and coding (§6.4) |
| `solution.md` | no | `solution` blocks paired with problems by id (§6) |

Examples and exercises are not knowledge points of their own. They live in the
`example.md` / `exercise.md` of the point they belong to.

## 4. YAML header (`note.md`)

```yaml
---
title: Truth Values
sources: [fit1058-w4, rosen-1.1]
requires: [math/discrete/logic/propositional/statements]
status: draft        # draft | done
---
```

| Field | Required | Values |
|---|---|---|
| `title` | yes | English title |
| `sources` | yes | List of source keys; may be empty if unknown (with a TODO comment) |
| `requires` | yes | Direct prerequisites (ids); may be empty. See below |
| `status` | yes | `draft` or `done`. Mechanical migration always sets `draft` |
| `aliases` | no | Old ids of this note, added by `build/move_note.py`; never edited by hand |

`requires` lists only the **direct** prerequisites: what a reader must already
know to read this note. No cycles; nothing already implied by another entry; no
note that comes later in topic order. `make check` reports a cycle as an error
and the other two as warnings. The website draws the prerequisite graphs (each
page's "Prerequisites / Leads to" and connection graph (§17.6), each branch
page, and the global Map) from this field alone. The Map's layout (layers and positions of parts and
branches) is computed when the site is built, so it is the same on every visit
(amended 2026-12-04).

Source keys are never invented. If a source is unknown, leave it out and add a
`<!-- TODO: source -->` comment.

Knowledge points carry no difficulty field. Difficulty belongs to individual
problems and examples (`level`, §5 and §6.1).

## 5. Block types

Content blocks are Pandoc fenced divs (`:::`).

Allowed classes: `definition`, `theorem`, `proposition`, `lemma`, `corollary`,
`claim`, `proof`, `example`, `remark`, `problem`, `solution`. The registry of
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

   **Interactive widgets (website only).** A captioned figure may get an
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

## 6. Problems and solutions

### 6.1 `exercise.md`

```markdown
::: {.problem #prob-induction-03 origin="external" source="fit1058-tut6-q3" level="medium" tags="induction,divisibility"}
...full problem statement...
:::
```

| Attribute | Required | Rule |
|---|---|---|
| id (`#prob-...`) | yes | Unique across the repository |
| `origin` | yes | `self` (written by the owner) or `external` (textbook, unit, open course); a coding exercise also allows `adapted` (§6.4) |
| `source` | yes | Source key. If unknown: empty value plus a TODO comment; never guessed |
| `level` | no | `easy`, `medium` or `hard`, filled in by the owner only; omitted if unknown |
| `tags` | no | Comma-separated, lowercase, hyphenated |

1. Problem statements are copied verbatim. They are never paraphrased,
   shortened or "improved". (A coding exercise is never `external`; its
   statement is our own, §6.4 item 3.)
2. `origin="external"` must be accurate, so that external statements can be
   replaced by citations in bulk if a takedown is ever needed.

### 6.2 `solution.md`

```markdown
::: {.solution for="prob-induction-03"}
1. ...

2. ...
:::
```

1. Every `solution` has a `for` attribute naming an existing problem id.
2. A solution lives in the `solution.md` of the same folder as its problem.
3. Problems without a solution yet are allowed; `make check` reports them as
   warnings. An empty stub (only a `<!-- TODO: solution -->` comment) counts as
   no solution.
4. `status="draft"` marks a solution that the owner has not reviewed yet (for
   example one written by Claude). The website labels it "Draft solution".
   The owner removes the attribute after review.
5. Source keys for course-note exercises: `fit1058-cn-<exercise section>-q<n>`,
   e.g. `fit1058-cn-8.10-q5`. Note sources: `fit1058-cn-<section>`.
6. A problem marked `solution="withheld"` has no solution in this repository
   on purpose, because its source's licence forbids publishing solutions
   (§10). `make check` does not warn about it, and a `solution` for it is an
   error.

### 6.3 Synthesis problems (`review/`)

Problems that combine several knowledge points of a branch live in
`notes/<branch>/review/exercise.md` (and `solution.md`), with the same rules as
§6.1–6.2. A review folder holds nothing else and is not a knowledge point: it is
not listed in `meta/taxonomy.yml`. Its problems belong to a course when some
note of the branch does, unless the course excludes them.

### 6.4 Coding exercises

Approved by the owner on 2026-11-19. Replaces coursework projects
(§17.13.1 item 4).

A **coding exercise** is a problem whose answer is a short program. It is how
the programming parts of homework enter the notes: each algorithm of a
homework becomes a coding exercise in the note it practises, next to that
note's written exercises.

````markdown
::: {#prob-ucs-code .problem .coding origin="adapted" source="res-stanford-cs221-hw-route" packages="numpy"}
Statement in our own words: what the function takes, returns and must do.

```{.python .starter}
def ucs(start, succ, is_goal):
    """Return (cost, path) of a cheapest path from start to a goal state."""
    ...
```

```{.python .tests}
assert ucs("A", succ_small, lambda s: s == "C") == (2, ["A", "B", "C"])
assert ucs("A", succ_small, lambda s: s == "A") == (0, ["A"])
```
:::
````

1. **Form.** A `problem` block with the extra class `.coding`. It holds the
   statement, then exactly one `{.python .starter}` fence and one
   `{.python .tests}` fence, in that order. `packages` (optional) names the
   Pyodide packages the code needs, as for `.runnable` (§5.9). All §6.1
   attributes apply (`level`, `tags`).
2. **Size and placement.** One exercise is one function or one small class
   that carries one idea: an algorithm, an update rule, an estimator. The
   solution is about 40 lines at most. It goes in the `exercise.md` of the
   note whose knowledge it practises, numbered with that note's other
   exercises. A homework that touches several notes gives several exercises.
   A course's frameworks, graphical interfaces, data loading and glue code
   are left out; the exercise must run on its own in Pyodide with tiny data
   written inline.
3. **Origin and statement.** `origin` is `self` (our own task) or `adapted`
   (a task taken from a homework or a course project and restated as one
   self-contained function). `adapted` needs a `source` that resolves to the
   handout's resource node. The statement is written in our own words, never
   copied from the handout: the handout speaks of the course's framework and
   files, which the exercise does not have, and handouts often state no
   licence (§10).
4. **Starter.** Our own signature and docstring, with `...` or `pass` for
   the body, plus small helpers the tests need. A course's skeleton code is
   never copied unless its licence is permissive (§10); then the exercise is
   `adapted` and the resource records the licence.
5. **Tests.** Our own: plain `assert` statements or `test_*` functions on
   small, deterministic inputs, including edge cases. They print nothing
   when they pass. Names follow `meta/notation.md` where it does not hurt
   the code (§5.9).
6. **Solution.** In `solution.md`, as for every problem (§6.2): one
   `{.python}` fence with the complete code that replaces the starter,
   optionally followed by numbered steps that explain the approach.
   `status="draft"` until the owner reviews it. When the source forbids
   published solutions, the problem is `solution="withheld"` (§6.2 item 6)
   and the owner's code stays in a private repository.
7. **Website.** The exercise shows a **Code** badge. Its editor opens with
   the starter; **Run tests** runs the editor's code and then the tests in
   Pyodide and shows each test as passed or failed; **Reset** restores the
   starter. The reader's code is kept in the browser (localStorage, per
   exercise) so it is still there on the next visit; it is a convenience,
   not a record. Done is marked with the usual progress marks (§17.9.4),
   never automatically. The solution is collapsed like every other; when
   opened it shows the numbered steps first (the approach) and folds the
   code under **Show the code**, with **Run tests on it** and **Load into
   editor** (which asks before replacing the reader's own code). The
   Exercises section of a page gets a filter: **All**, **Written**, **Code**.
   The `source` link leads to the handout, so the full assignment is one
   click away.
8. **Checks.** `make check` parses the starter, tests and solution (syntax
   errors are errors), then runs each solution followed by its tests in a
   fresh CPython process with a time limit of 10 seconds: a failing test is
   an error. It also runs the starter followed by the tests, which must fail,
   so that tests that test nothing are caught. Only packages on a fixed
   list (NumPy for now) are allowed. CI runs the same check. This is the
   only code that builds and CI run (§5.9); it is always our own code.
9. **PDF.** The statement and the starter are printed; the tests are not.
   The solution code is printed with the other solutions.
10. **C exercises** (approved by the owner on 2026-11-22, for systems courses
    such as CMU 15-213). A coding exercise may be in C instead of Python: the
    fences are `{.c .starter}` and `{.c .tests}`, and the solution is one
    `{.c}` fence. Items 1 to 9 apply, with these differences:
    1. *Form.* Starter and tests are in the same language. `packages` is
       for Python only.
    2. *Code.* The starter is our own declarations with a stub body that
       compiles (for example `return 0;`). Code may include only the C11
       standard library headers and a fixed list of POSIX headers
       (`unistd.h`, `fcntl.h`, `pthread.h`, `sys/types.h`, `sys/wait.h`,
       `sys/stat.h`, `sys/mman.h`); a quoted `#include "..."` is not allowed.
       `assert.h`, `limits.h`, `stdbool.h`, `stddef.h`, `stdint.h`,
       `stdio.h`, `stdlib.h` and `string.h` are included before the code, so
       short exercises need no includes.
    3. *Tests.* Functions `void test_name(void)` that use `assert`. Each test
       runs in its own child process with a time limit of 5 seconds, so a
       failed assert or a crash fails that test only.
    4. *Checks.* `make check` compiles prelude, code, tests and a generated
       driver in one file with the local C compiler (`cc`, `-std=c11 -O1
       -Wall`) and runs it, within the 10-second limit of item 8, for the
       solution (must pass) and the starter (must fail). With no C compiler
       a C exercise is an error. CI uses the compiler of its Ubuntu image.
    5. *Website.* C is not run in the browser. The starter is shown as code
       to copy; the tests fold under **Tests**; the solution opens on the
       approach with its code folded, without **Run tests on it** or **Load
       into editor**. The exercise still counts as **Code** in the filter.
    6. *PDF.* As item 9, with the code printed as C.

## 7. Writing conventions

1. Notes are in English. Private tutoring notes may add Chinese versions
   (§17.15.4).
2. Main formulas in definitions and theorems use display maths, not inline.
3. Proofs are stepwise: numbered steps or separate paragraphs, never one dense
   block.
4. Cross-references use labels only (compiled to `\label`/`\ref`/`\eqref`).
   Never plain text such as "§1.6" or "Theorem X".
   - Blocks: `@thm-sum-rule`. The build writes the label with its number,
     "Theorem 8.1.2" (§16), as a link.
   - Knowledge points: `@sec-` plus the id with `/` replaced by `-`, e.g.
     `@sec-math-discrete-counting-derangements`. The build gives each note this
     section label.
   - Problem statements are verbatim and may keep the source's plain-text
     references (e.g. "§8.9").
5. Symbols follow `meta/notation.md`. Notation differences between sources are
   recorded in the `sources/` mappings.
6. Heading levels are not hard-coded in notes. The build derives
   `\section`/`\subsection` from directory depth.
7. Mechanical migration means convert and tag only. The author's wording is not
   rewritten.
8. One best version per item (owner decision, 2026-11-17). When several
   sources cover the same definition, theorem, proof or example, the notes keep
   one block with the best version. Criteria, in order: correctness and rigour,
   clarity, consistency with `meta/notation.md` and the surrounding notes,
   brevity. If each source is better in some respect, the versions are combined.
   - The merged block keeps one of the existing ids (ids are never renamed). A
     block it replaces is removed only with the owner's approval, and every
     reference to the removed id (`@` references, course `covers` and
     `exclude`) is pointed to the kept id; blocks have no aliases.
   - Every source is listed in the note's `sources`; a comment next to the block
     records which part came from which source.
   - Only content the sources share is merged. Material that only one source has
     goes into its own block (an example or corollary; no remarks, rule 9), so that course
     scope (§13) stays exact per block.
   - A note with a merged block has `status: draft` until the owner reviews it
     (block-level status exists only for solutions), and merges are proposed
     as a list before they are made.
   - Rule 7 still holds for migration itself: a note is first migrated without
     rewriting; merging is a separate, later step.
9. Note style (owner decisions, 2026-12-06). Notes keep what makes good lecture
   notes worth reading, in little space. This applies to every note written or
   revised in our own words, and to reviews of existing notes.
   - Motivation comes from the source itself: its framing, motivating question
     or example, in one or two sentences. No generic connecting text.
   - Proofs spell out every key equality or inequality chain and computation
     step; a step is never compressed into a phrase such as "by subadditivity
     in the other direction".
   - Concise: about 100 lines per `note.md`, figures included, usually one
     figure. Examples that live in `example.md` are linked, not retold.
   - No remark blocks. What a remark would say (meaning, intuition, a caveat, a
     connection) is written as an ordinary paragraph between blocks, and only
     if it is worth keeping. A review turns each existing remark into prose or
     drops it; the remark's id goes, and course files that named it are
     updated.

## 8. Granularity

1. One knowledge point ≈ one `\subsection` of 1058note. `note.md` is about
   30–150 lines.
2. Split only above about 200 lines.
3. Isolated definitions under about 10 lines merge into a neighbour.
4. Criterion: the smallest concept cluster that is referenced on its own
   elsewhere gets its own folder.
5. Start coarse. Splitting is easier than merging.
6. Algorithms: one algorithm per note (owner decision, 2026-11-25). Exceptions:
   - a data structure is one note with all its operations (AVL insertion,
     deletion and rotations together; union by rank with path compression);
   - a variant that changes one choice stays with its base algorithm
     (Edmonds–Karp in Ford–Fulkerson, randomized quicksort in quicksort);
   - algorithms under about 30 lines each stay together in one note
     (a set of approximation algorithms, the elementary sorts);
   - concept notes are not algorithms and stay as they are (models of
     computation, lower bounds, relaxation, the cut property, SRT BOT);
   - in dynamic programming, one problem per note;
   - when a note is split, its id stays as an overview (§2.6) with the problem,
     the shared lemmas and a comparison of the algorithms.

## 9. Freeze

v0.2 is frozen. v0.3 adds the domain model (§17), approved by the owner on
2026-11-16; it is frozen once its phase 2 is built. Further structural changes
go into `meta/ideas.md` and are applied in one batch, with the owner's
approval.

## 10. Excluded content

Never in the repository: quizzes, exams, original lecture slides,
original course-note or textbook text, textbook PDFs, anything from `raw/`,
build artefacts (`*.aux`, `*.log`, PDFs, `out/`, `_site/`).

Homework problems are allowed as exercises (owner decision, 2026-11-17): the
statement is copied verbatim with `origin="external"` and a `source` key of a
homework resource. Official homework solutions are never copied; solutions are
written in our own words.

Problems printed in a course's own lecture or course notes are allowed the
same way (owner decision, 2026-11-24): they belong to the course like its
homework. Statement verbatim, `origin="external"`, `source` a key of the
course-notes resource (`<prefix><section>-q<n>`, numbered in the order the
problems appear in that section); any solution printed in the notes is never
copied, ours is written in our own words with `status="draft"`. Textbook
problems stay excluded except as below.

Textbook exercises and past exam problems are allowed in the private store
only, for the owner's tutoring (§17.15.6, owner decision, 2026-11-20).

One public exception (owner decision, 2026-11-23): the problems of Sipser's
*Introduction to the Theory of Computation* (3rd edition) that MIT 18.404J
assigns in its problem sets, which cite them by number only. They follow the
homework rule above: statement verbatim, `origin="external"`, `source` a key of
the Sipser resource, solutions in our own words with `status="draft"`. The book's Selected Solutions are never read or copied.

A second public exception (owner decision, 2026-11-25): from Cormen, Leiserson,
Rivest and Stein, *Introduction to Algorithms* (3rd edition, resource `res-clrs`),
the chapter-end Problems of the chapters the resource lists, and the section
Exercises that MIT 6.046 (Spring 2015) assigns in its problem sets. They follow
the homework rule above: statement verbatim, `origin="external"`, `source` a key
of the CLRS resource (`clrs3e-<chapter>-q<n>` for Problem <chapter>-<n>,
`clrs3e-<chapter>.<section>-q<n>` for Exercise <chapter>.<section>-<n>; block ids
`prob-clrs3e-<chapter>-q<n>` and `prob-clrs3e-<chapter>-<section>-q<n>`),
solutions in our own words with `status="draft"`. A problem goes into the
`exercise.md` of the note whose content it practises; one with no fitting note
is skipped and listed for the owner. No solution manual, official or not, is
read or copied. The problems belong to no course: a course whose covered notes
receive them lists them under `exclude`, except that MIT 6.046 keeps the
Exercises its problem sets assign. No other textbook problems.

Code under a permissive licence (MIT, BSD, Apache) may be copied in excerpts
into `code.md` (owner decision, 2026-11-18; §5.9), with `origin="external"` or
`"adapted"` and a `source` key. Only the code is copied, never the lecture
prose around it. The resource file records the licence and copyright line, and
`NOTICES.md` at the repository root lists every such resource with its notice.

Some course code is free to use only if solutions are not published (UC
Berkeley CS188's projects, whose licence asks that solutions are not
distributed or published).
Problems from such a source are `solution="withheld"` (§6.2 item 6): no
solution in this repository, on the website or in a PDF, and the owner's own
code for them stays in a private repository. The resource file records the
condition. (Owner decision, 2026-11-19.)

## 11. Checks (`make check`)

`build/check.py` must report:

1. Duplicate ids.
2. Broken cross-references.
3. Missing required YAML fields (§4).
4. `problem` blocks missing `origin` or `source` (§6.1).
5. Problems without solutions and solutions without problems.
6. `requires` entries pointing to non-existent ids.
7. Files that must not be committed: anything under `raw/`, PDFs, `.aux` and
   similar artefacts.
8. Blocks without an id (§5), and `@`-references to `rmk-`/`clm-` ids.
9. Notes missing from `meta/taxonomy.yml`, or listed there but absent (§2.5);
   aliases that clash with a note id or with each other (§2.7).
10. Course files (§13): unknown note or block ids in `covers`/`exclude`, duplicate
   point ids, points that cover nothing (warning), and notes whose `sources`
   name a course that does not cover them (warning: provenance without scope).
11. Relationships (§17.5.8), and old ids (aliases) used in `requires`,
   `relations` or `@sec-` references (§17.3.3).
12. Coding exercises (§6.4): form, `origin`/`source`, packages; each
   solution passes its tests and each starter fails them; `withheld`
   problems have no solution (owner decision, 2026-11-19).

All checks run on the model built by `build/model.py`, the single parser of
notes, blocks and course files. `make test` runs the build scripts on a small
fixture repository (`tests/fixture`) and compares the generated pages with
`tests/expected`; CI runs it before `make check`. Any change to the build
scripts keeps `make test` passing; an intended change of output is accepted
with `python3 tests/test_build.py --update` and reviewed in the diff. `build/make_site.py` uses the same model; no
other script parses notes on its own.

## 12. Open questions

None. (Cross-references in the PDF build were verified in November 2026.)

## 13. Courses and scope

One file per course: `meta/courses/<id>.yml`. It lists the course outline and,
for each outline point, which content the course requires. In terms of the
domain model (§17.7), a course is an outline, and `covers` gives placements:
the same notes and blocks are placed in the course without being copied or
changed.

```yaml
id: fit1058
code: FIT1058
name: ""                    # full name; filled in by the owner, never guessed
institution: Monash University
source_prefix: fit1058-     # provenance keys from this course's own material
outline_from: "FIT1058 Course Notes (16 June 2026), table of contents"
status: draft               # draft | confirmed (owner reviewed the mapping)
coursework_repo:            # optional: the owner's full homework code (§13 item 7)
  url: https://github.com/<owner>/<repo>
exclude: [exm-x, rmk-y]     # blocks inside covered notes that are out of scope
chapters:
  - num: 1
    title: Sets
    points:
      - id: "1.6"
        title: Subsets and supersets
        covers: [math/discrete/sets/subsets]   # note ids and/or block ids
```

1. **Scope is block-level.** A block is in a course's scope when its note is
   covered (by note id) and the block is not in `exclude`, or when the block
   itself is covered (by block id). A proof follows the block before it; a
   solution follows its problem. Prose outside blocks follows its note.
2. **Outline points** use the course's own numbering and short titles, written
   by the owner or Claude, never copied text. Order of chapters and points is
   the course order, used for course pages and the course filter.
3. **What is in scope:** everything that appears in the course's own material
   (for FIT1058, the Course Notes), including sections that material marks as
   optional or beyond the curriculum. Everything else is out of scope ("extra"):
   the owner's "(extra)" material, and any other block whose content the course
   material does not have. This is decided by checking the content against the
   course material, not by labels or source keys. There is no `extra` tag; out of
   scope simply means listed under `exclude` (or not covered).
4. **Mappings are drafted, then confirmed.** Claude may draft a course file from
   an outline; `status: draft` until the owner has reviewed it.
5. On the website, the course filter shows the selected courses' notes in
   course order, and folds blocks outside their scope into a one-line
   "Beyond <code>" summary that can be opened. Progress marks are shared across
   courses. The filter is a light control, not a page header (amended
   2026-12-04): an icon in the sidebar's top row opens a searchable picker,
   recently used courses first; each selected course shows as a chip (its
   code, linking to the course page, and a cross that clears it), and the
   icon carries the number selected. A page outside every selected course
   says so in one line ("Not in <code>"). A course page has a button that
   turns the filter on for that course. With two or more courses selected the
   picker offers two icon buttons, separate and merged (no explanatory text;
   the choice is kept per browser, separate is the default). Merged shows the
   normal topic sidebar tree restricted to the union of the selected courses'
   notes, each note once, with the site's own numbering; previous/next follow
   topic order, and "Beyond" and "Not in" refer to all selected courses at once.
6. **Courses are grouped by field** (owner decision, 2026-11-19). The course filter
   lists courses under the fields of `meta/taxonomy.yml` (Mathematics,
   Computer Science, Artificial Intelligence), each group collapsible, groups
   in taxonomy order and courses by `code` inside a group. A course's field is
   derived: the field that holds most of the notes its
   `covers` reaches (a covered block counts for its note); a tie goes to the
   field that comes first in the taxonomy. A course file may override it with
   `field:` (owner decision, 2026-11-20; §17.15.2). The Courses page and the
   picker of item 5 use the same groups. Inside a field whose parts name a `group:` (§2 item 5), the filter
   adds a second collapsible level (owner decision, 2026-12-01): a course's group is
   derived the same way, the group of its field holding most of the notes its
   `covers` reaches, a tie going to the group first in the taxonomy; courses with
   no group are listed under "Other".
7. **Coursework repository** (owner decision, 2026-11-19). The owner's complete code
   for a course's programming homework, framework and glue code included,
   lives in one repository per course, one folder per homework. It is linked
   from the course file with `coursework_repo` and shown on the course page.
   It is not an entity and has no page of its own. The algorithms in it reach
   the notes as coding exercises (§6.4). A course whose code may not be
   published (§10) keeps this repository private and the course file does not
   link it.

The home page shows an activity heatmap of the last 53 weeks (one square per
day, shaded by the number of progress marks changed that day, filter by state,
streaks, and the marks of a chosen day, notes and exercises listed apart, each
exercise by its label in topic numbering and its note's title). It is drawn in the browser from the
local change log of §17.9.4 and is never stored in the repository.

## 14. Chapter summaries

Generated by `build/summaries.py`, never written by hand. One page per branch
(`notes/<branch>/summary`), and one per chapter of each course
(`courses/<id>/chapter-<n>`), which lists only content in the course's scope. A
page shows the prerequisite graph, the statements of definitions and results
(no proofs, each linking to its note), all exercises, then the synthesis
problems (§6.3). A filter bar selects by content type, level and progress
state (and by year, §17.15.7), and hides or expands solutions; printing the
page prints what is shown.

## 15. PDF export

`build/make_pdf.py` builds PDFs from the same model with Quarto and XeLaTeX.
Options: scope (book, branch, course), solutions (inline, end, separate,
none), extra content (include, omit; needs a course), content (all, summaries,
exercises), exercise levels, exercises with or without a solution, paper
(A4, Letter), layout (book, document), margins (default 3 cm), font
(New Computer Modern, Pagella, STIX Two; all with Greek letters), chapters on
right-hand pages or not (default not), style (color = the website's look;
plain = black and white), numbering, title and file name.
Selection: branches, course chapters, single knowledge points, and block types
(definitions, results, proofs, examples, remarks, figures, exercises, synthesis
problems); table of contents on or off. Exercises are numbered 1, 2, 3, ... per
knowledge point, everywhere, with their source beside the number; in the text
they have no box: the number starts the statement and the source and level
stand small and flush right on its last line. Solutions printed at the end or in a separate file are grouped
by chapter and knowledge point, each with its statement again in a grey box as
on the website (owner decision, 2026-11-30). Topics and chapters left empty by
the choices are not printed. The title defaults to the course, the one branch
printed, the part (or up to three parts) the branches belong to, or "Study
Notes"; the title page adds what the document holds (content, chapters,
topics) and the date.
Numbering (owner decision, 2026-11-30): `original` keeps the website's numbers;
`new` numbers the printed chapters 1, 2, 3, ... in print order (from an outline
of the selection, through `build/numbering.py`), with no gaps for skipped
topics, and prints references to content outside the document as words
without a number ("Theorem *Name*"); `auto`, the default, is `original` for the
whole collection or a course (all or some of its chapters) and `new` for a
choice of branches, one branch, or single knowledge points.
`--tex` writes the LaTeX source instead of compiling it: a self-contained folder `out/pdf/<name>-tex/` with `<name>.tex`, the preamble as `study.sty`, and a `latexmkrc` for XeLaTeX, so `latexmk` in that folder builds the PDF.
No PDFs are built automatically or published (owner decision, 2026-11-30).

The website's **PDF** page offers the same choices as checkboxes: any course
or branches (grouped by part), chapters and single knowledge points, block
types, content (all, summaries, exercises), solutions, levels, progress marks
and layout. It assembles the chosen content in the browser and prints it with
"Save as PDF"; it also writes the matching `make_pdf.py` commands, one for a
PDF and one for the LaTeX source, to run locally. Progress marks reach the
commands as a `--notes` list.
Figures use `build/figures.tex`, shared with the website. References to content
that a PDF leaves out are printed as plain text.

## 16. Numbering

Numbers are derived from the **numbering context** (§17.8): an entity, its
placement, and the **outline** in use (`build/outline.py`). Outlines are the
topic outline from `meta/taxonomy.yml` (books = parts → chapters = branches →
notes), and one outline per course from `meta/courses/<id>.yml`.
`build/numbering.py` turns an outline and `meta/numbering.yml` into every
number; nothing else computes numbers, and Quarto's or LaTeX's own theorem
numbering is not used. Numbers are never stored in content and never used as
references.

1. **Books and other collections.** A book is an optional level of an outline
   (§17.7). Where an outline has books, each book has its own numbers; fields
   (math, cs) only group the navigation. A reference into another collection
   (another book or course) adds that collection's title after the number:
   Theorem 11.8.1 (Discrete Mathematics). Chapters outside any book (parts
   with `book: false`) share one sequence of chapter numbers and add no book
   name; a reference from them into a book adds the book's title.
2. **Notes**: chapter.k (8.1). Headings inside a note are not numbered.
3. **Blocks**: the note's number and a counter per kind: Definition 8.1.1,
   Definition 8.1.2, Example 8.1.1, Theorem 8.1.1. Numbered kinds are listed in
   `numbering.yml` (definitions, theorems, propositions, lemmas, corollaries,
   examples, figures); remarks and claims are not numbered.
4. **Exercises**: 1, 2, 3 on their note's page; Exercise 8.1.3 anywhere else
   (references, PDF solutions). On summary pages and the Export page they keep
   1, 2, 3 and note the topic they come from, their source and level.
5. **Synthesis problems** (`review/`): Review 8.1, 8.2 (chapter.k).
6. **Courses.** With the course filter on, the website shows the course's
   numbers (Theorem 7.1.2): every number is marked with its note and switched
   from the maps in `site-data.json`. Course PDFs use course numbers.
7. **Kinds of block** are defined once in `build/kinds.py` (prefix, class,
   word, group, numbered, cross-referenced, colour); the page scripts read the
   same table from `site-data.json`.

## 17. Domain model

This section is the architecture of the whole repository: a personal knowledge
system whose public part is the study notes and whose private part holds
personal content. It defines concepts. It does not require code for entity
types that do not exist yet; implementation goes in phases (§17.10).

### 17.1 Principles

1. **Entity-centred.** Everything stored is an entity with a stable id. Books,
   courses and chapters organise entities; they are not levels every entity
   must pass through.
2. **Identity, position and number are separate.** An id never contains a
   number, a course or a book. Moving an entity or renumbering an outline
   never breaks a reference.
3. **One canonical record, many derived views.** Each fact is written once;
   numbers, backlinks, graphs, summaries, `site-data.json` and PDFs are
   generated from it at build time and never edited by hand.
4. **References and relationships point to ids**, never to numbers or titles.
5. **Shared core, own schemas.** Entity types share only id, title, status and
   visibility; every other field belongs to one type's schema.
6. **No speculative abstraction.** Code is generalised only when at least two
   entity types need the same thing.

### 17.2 Entities and entity types

1. An **entity** is an object with a stable id that can be referenced. There
   are two levels:
   - **file-level** entities: a knowledge point (note) today; resources,
     ideas, projects and others later;
   - **block-level** entities: definitions, theorems, examples, problems,
     figures, remarks and claims inside a file (§5). A block belongs to its
     file.
2. An **entity type** is defined once in a registry: name, where it is stored,
   how its id is formed, its schema (YAML fields), whether it is numbered and
   whether it can be placed in outlines. Block types are defined in
   `build/kinds.py` (§16.7). File-level types today: note (§2–§4) and review
   folder (§6.3). Specified: resource and resource node (§17.12), project (§17.13), paper note (§17.16). Later:
   others; each new type gets its
   own subsection here, with its schema, before any code (§17.10).
3. Core fields of every file-level type: `id` (for notes, derived from the
   path), `title`, `status`, and visibility (derived from where it is stored,
   §17.9).
4. **Not entities:** proofs (they belong to the block before them and have a
   local anchor only), solutions (paired with a problem by `for`, §6),
   headings and prose outside blocks.

### 17.3 Identity

1. ids are stable and never reused.
2. A note's id is its path (§2.2). The path is a namespace, not a position:
   numbering and placement never read it. The note's place in the topic
   outline comes from `meta/taxonomy.yml`.
3. A **rename** (move, §2.7) gives the entity a new id and keeps the old one as
   an alias. Aliases are a **permanent compatibility layer for addresses
   outside the repository**: web addresses (redirect pages), progress marks,
   and links from elsewhere. Inside the repository, references and
   relationships always use the current id; `build/move_note.py` rewrites
   them, and `make check` reports an alias used as a target.
   - Aliases are flat: every alias of an entity points directly to its
     current id. Moving again keeps the earlier aliases and adds one more, so
     there are no chains and no cycles.
   - An alias is never the id of an existing entity and never the alias of
     two entities (check error). It is never reused.
   - Block ids never change, so blocks have no aliases.
   - Aliases are never deleted.
4. Block ids are unique across all files, entity types and visibilities.
5. **Entity index.** `build/model.py` builds one index of all entities
   (id → type, file, title, visibility, aliases), which the resolver, checks,
   backlinks and pages use. It is a thin index over the per-type classes, not a
   universal entity class.
6. **Known cost of path ids.** Because a note's id is its path, a move changes
   its id. If moves become frequent, notes can later get an opaque `id` field,
   with their current paths kept as aliases. That migration only touches the
   front matter and the index, because references already go through ids and
   aliases. It is recorded here, not planned.

### 17.4 References

1. A **reference** is a link in content to an id: `@<block id>`, or
   `@sec-<note id>` for a note (§7). It is never a number or a title.
2. Resolving a reference: id or alias → entity → presentation in the current
   numbering context (§17.8).
3. Three cases of a target that cannot be shown are kept apart:

   | Case | Example | Result |
   |---|---|---|
   | **Missing**: no entity has this id | a typo, a deleted block | check error |
   | **Left out**: the target exists but this build does not include it | a PDF selection, a course filter | plain text, no link (the target is public, so its label may be shown) |
   | **Not visible**: the target is private and the build is public | a public note pointing to a private idea | not allowed (§17.9); a public build cannot see the private store, so there it is reported as missing, and nothing about the target appears |

4. References and relationships (§17.5) are separate records with separate
   meanings. A reference says only "this text points there"; it never implies
   `uses` or any other type. They share id resolution (§17.3) and the backlink
   index (§17.6).

### 17.5 Relationships

1. A **relationship** is a record (source id, type, target id) with optional
   metadata (for example a note or a date). The model stores the full record.
   Files use a short syntax, and a longer form is reserved for metadata.
2. A relationship is written **once, at its source**, in one of two syntaxes
   that mean the same thing:
   - file-level, in the YAML header:

     ```yaml
     relations:
       uses: [math/discrete/number-theory/gcd]
       generalizes: [math/discrete/counting/sum-rule]
     ```

     `requires` stays a top-level field (§4); it is the relationship type
     `requires`.
   - block-level, as a div attribute named after the type, with
     space-separated ids:

     ```markdown
     ::: {#thm-euclidean .theorem uses="def-gcd def-divides"}
     ```

   Reserved for later, only when needed: a list item in `relations` may be a
   mapping `{to: <id>, note: "..."}` instead of a bare id.
3. **Types** are defined in `meta/relations.yml`: name, inverse display name,
   symmetric or not, acyclic or not, and which entity types may be source and
   target (`between` for both ends, or `from` and `to` separately). Initial types:

   | Type | Shown at the target as | Symmetric | Acyclic | Between |
   |---|---|---|---|---|
   | `requires` | required by | no | yes | notes |
   | `uses` | used by | no | no | notes, blocks |
   | `generalizes` | specializes | no | yes | notes, blocks |
   | `equivalent` | equivalent | yes | no | notes, blocks |
   | `related` | related | yes | no | notes, blocks |

4. **Inverse names are display names, not stored relationships.** "Used by"
   is never written; it is derived. A symmetric relationship is stored once,
   on either side; writing it on both sides is a check warning.
5. **Cycles** are checked only for acyclic types, over that type's whole graph
   across all notes and blocks. Cycles in other types, and cycles that mix
   types, are allowed.
6. The `requires` rules in §4 still hold: direct prerequisites only, nothing
   already implied, nothing later in topic order.
7. **Not relationships:** references (§17.4), the pairing of problems and
   solutions, a block belonging to its file, and placement in outlines.
8. `make check` reports unknown types, unknown target ids, types used between
   entity types the registry does not allow, cycles in acyclic types (errors),
   and duplicate symmetric pairs (warnings).

### 17.6 Backlinks

1. Backlinks are derived data: canonical references and relationships →
   backlink index → rendered backlinks. They are never written by hand;
   removing a relationship removes its backlink at the next build.
2. Two groups are kept apart:
   - **References**: "Referenced by", from `@` links;
   - **Relationships**: grouped by inverse name: Required by, Used by,
     Specializes, Equivalent, Related.
3. A note page ends with its backlinks, in a **Connections** section: those to the note, then those to each
   of its blocks (for example "Theorem 8.1.2 ← used by Example 8.3.1"). Labels
   use the current numbering context.
4. Relationships written in YAML or div attributes do not appear in the text,
   so the source's page also lists them forward ("Uses", "Generalizes", ...),
   next to the existing "Prerequisites / Leads to". Both directions come from
   the same records.
5. A note page also offers its **connection graph**, drawn only when opened
   (a button at the end of the meta line, or the key g): the note in the
   centre, its `requires` ancestors above and dependents below (1, 2 or all
   levels), and the notes it has typed relationships with in a side column,
   each edge labelled with the type's name or, at the target, its inverse.
   Blocks stand for their notes; only types whose two ends are notes or
   blocks are drawn. Clicking a node makes it the centre; clicking the centre
   opens its page. Data: `site/graph.json`, written by `build/web.py`
   (`note_graph`) from `relations.Graph`, fetched when the graph is first
   opened (amended 2026-12-05).
6. On pointer devices, hovering or focusing a link in a page's content opens a
   **hover card**: a link to a block shows that block; a link to a note page
   shows its number, title, branch, opening paragraph or block, the reader's
   progress state and its counts of prerequisites, next notes and exercises.
   Data: the target page itself (fetched once, cached), `site-data.json` and
   `site/graph.json`; nothing new is generated. Links inside a card open no
   further card. A cited source key (in the meta line and beside an exercise)
   shows the resource, the path to the cited node and links to the Library and
   to the node's web address; data: `site/sources.json`, written by
   `build/web.py` (`source_cards`) from the resource model. An exercise title
   shows the reader's marks on it, oldest first, once there is one. A link to
   a course page (in the content, or a course chip of the sidebar filter)
   shows the course's code, name, place and the reader's progress over its
   notes; a node of the connection graph shows its note's card; a day of the
   activity calendar shows its notes and exercises apart and the states
   marked. A link to a branch page (breadcrumbs, contents lists) shows the
   branch's part, number, title and the reader's progress over its notes.
   Links in the sidebar open their cards too, after a longer pause, beside
   the sidebar; so do the previous/next links under the page. Space pins the
   open card: it then stays while the pointer moves, the page scrolls or other
   links are hovered, so it can be scrolled, selected and copied from; Esc or
   its close button closes it (amended 2026-12-06).

### 17.7 Outlines, collections and placement

1. A **collection** is a named group of entities. Only one kind exists so far:
   the **outline**, an ordered tree. Other kinds (unordered, filtered,
   hand-picked) are added only when needed.
2. An outline's levels and their names are set by the outline's own
   configuration. Current outlines: the topic outline (`meta/taxonomy.yml`:
   book → chapter → note) and course outlines (`meta/courses/<id>.yml`:
   chapter → point → notes and blocks). A **book is an optional level** that an
   outline may have; an entity never needs a book.
3. A **placement** is the position of one entity in one outline, and it gives
   the entity its number there. An entity may be placed in many outlines, but
   has **exactly one numbered placement in each**. This is a deliberate design
   limit, so that an entity never has two numbers in one numbering context.
   - In the topic outline, each note is listed once in `meta/taxonomy.yml`
     (check error otherwise).
   - In a course outline, several points may cover the same note (for
     example a note spanning points 1.3–1.5). Coverage decides scope (§13).
     Only the **first** point that covers the note places it: the note is
     numbered and shown there, and later points link to it.
   - Showing an entity in another place of the same outline is done with a
     reference or, later, a collection view, never with a second placement.
4. Every note has a placement in the topic outline (§2.5); other entity types
   say in their schema whether they need one.
5. Entities exist independently of their placements. Removing an entity from
   an outline never changes the entity.

### 17.8 Numbering context

1. A number is computed from the entity, its placement and the outline in use
   (the **context**), with the formats in `meta/numbering.yml`. The rules are
   in §16.
2. An outline may be unnumbered; its entities are then shown by title.
3. A reference shows the target's number in the current context. A target in
   another collection (another book, another course) shows that collection's
   number with the collection's name after it (§16.1). A target with no
   placement in any numbered outline is shown by its title.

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
   the home-page activity heatmap reads it; it stays in the browser and is not
   synced.
5. §10 and the `raw/` rules apply to all content. Excluded material is not
   allowed in the private store either, except the tutoring exercises of
   §17.15.6 (owner decision, 2026-11-20).

### 17.10 Phases

1. **Specification**: this section (v0.3).
2. **Notes** (built 2026-11-16): entity index (`Repo.entities`), backlinks and
   typed relationships (`build/relations.py`, `meta/relations.yml`), and an
   optional book level (`book: false` on a part in `meta/taxonomy.yml`). No
   note file changed; the output is unchanged except for the new Connections
   sections.
3. **Resources**: specified in §17.12 (resource and resource node, hierarchy,
   `covers`, editions and locators, absorbing `meta/sources.yml`, the Library,
   the private store). The build order is in §17.12.8.
4. **Further types** (ideas, projects, and others), one per round. Projects
   specified in §17.13 (2026-11-19). Paper notes specified in §17.16
   (2026-12-03).
5. **Private store and tutoring**: §17.14 and §17.15 (drafted 2026-11-20),
   build order in §17.15.9. Shared code
   is generalised only when two types need it.

### 17.11 Compatibility with v0.2

| v0.2 | v0.3 |
|---|---|
| Note id = path | Kept; the path is a namespace, not a position (§17.3) |
| "ids are never renamed" | A move is a new id plus an alias; aliases keep outside addresses working, and in-repo references use the current id (§2.7, §17.3) |
| A course may cover a note from several points; it was placed at the first, without a written rule | One numbered placement per outline: the first covering point (§17.7) |
| Topic outline is always book → chapter → note | The book level is optional (§16.1, §17.7) |
| Only `requires` between notes | `requires` plus typed relationships (§17.5) |
| No backlinks | Derived backlinks (§17.6) |
| Public repository only | Public and private entities, with a privacy boundary (§17.9) |

### 17.12 Resources

Approved by the owner on 2026-11-16. This is the schema of the first new
entity type (§17.10, phase 3). It is written before any code.

#### 17.12.1 Three mechanisms, kept apart

| Mechanism | What it does | Examples |
|---|---|---|
| **Placement** (§17.7) | How an outline organises and numbers entities | A course covers a note: scope, course numbers, multi-point coverage (§13) |
| **Hierarchy** | The internal structure of one resource | Book → chapter → section; video → timestamped parts |
| **Relationship** (§17.5) | A typed semantic link between two entities | Rosen §1.1 *covers* a note on propositions |

- Courses stay outlines, and course coverage stays placement. Placement is not
  a relationship, and course numbering and scope do not change.
- Hierarchy is not a relationship either. A chapter is not "related to" its
  book; it belongs to it, the way a block belongs to its note.
- Resources connect to knowledge only through typed relationships.

#### 17.12.2 Resource and resource node

1. A **resource** is a first-class entity: a logical work you keep, read or
   watch, such as a book, a set of course notes, a paper, a video or a
   website. It has its own id, metadata, type and visibility. It belongs to no
   book and to no branch of the knowledge outline. It needs no file of its own
   (no PDF, no text): the resource file holds only metadata and structure.
2. A **resource node** is a part of one resource, such as a chapter, a
   section or a timestamped part. Nodes are sub-entities, like blocks in a
   note:
   - each has a stable id, resolved by the entity index;
   - each can be the target of references and relationships, and has
     backlinks;
   - it is a resource node, never a note: it is in the entity index with type
     `resource-node` and its resource as holder, and has no note page, note
     number or `requires`.

   Nodes form a tree under their resource (parent → children). A resource may
   have no nodes at all, as a website usually does.
3. **Entity types** (§17.2): `resource` (file level) and `resource-node`
   (block level). In `meta/relations.yml`, `between` gains the words
   `resources` and `nodes`.

#### 17.12.3 Storage and ids

1. One YAML file per resource. Public resources go in `resources/<slug>.yml`.
   Private ones go in `private/resources/<slug>.yml`, in the private store
   (§17.9). Visibility follows from the location, never from a field.
2. **Resource id**: `res-<slug>`, for example `res-rosen`, `res-clrs` or
   `res-fit1058-cn`. The slug is lowercase words joined by hyphens, and equals
   the file name. The `res-` prefix keeps resource ids apart from note paths
   and block ids, and makes them citable with `@`.
3. **Node id**: the resource id, a hyphen, then a slug for the node, for
   example `res-rosen-propositional-logic`.
   - Node slugs name the content, never its number. A new edition can
     renumber sections without changing any id (§17.1.2). Numbers are
     locators (§17.12.5).
   - Node ids are written in the resource file and never renamed (§17.3).
4. **Titles** of resources and nodes are short titles written by the owner or
   Claude, or bare numbers, as with course outline points (§13.2). They are
   never copied text. A resource file never holds the work's text (§10).
5. Sketch of a resource file (the field names are fixed when it is built):

   ```yaml
   id: res-fit1058-cn
   kind: course-notes            # book | course-notes | paper | video | website | ...
   title: FIT1058 Course Notes
   authors: []
   url: ""
   editions:
     - id: "2026-06-16"          # the edition the legacy keys refer to
       current: true
   legacy_keys:                  # §17.12.6
     prefix: fit1058-cn-
     edition: "2026-06-16"
     pattern: '^fit1058-cn-(?P<section>\d+(?:\.\d+)*)(?:-q(?P<n>\d+))?$'
     label: "FIT1058 CN {section}"
     problem_label: "FIT1058 CN {section} Q{n}"
   nodes:
     - id: res-fit1058-cn-predicate-logic
       title: Predicate logic
       at: {"2026-06-16": "5"}    # locator in each edition
       nodes:
         - id: res-fit1058-cn-quantifiers
           title: Quantifiers
           at: {"2026-06-16": "5.5"}
           covers: [math/discrete/logic/predicate/quantifiers]
   ```

#### 17.12.4 Relationships of resources

1. Relationships are written at their source (§17.5.2). For resources the
   source is normally the resource file: a node lists the knowledge it
   teaches, with the type **`covers`** (resource or node → note or block; shown
   at the target as "covered in"; not symmetric; may form cycles).

   **Meaning of `covers`:** A covers B when a reader could learn B from A. A
   presents B's content (its definitions, results or method) as a topic of its
   own, not just in passing. So:
   - a section that only mentions or uses B does not cover it;
   - a node covers a note when it teaches most of that note, and covers single
     blocks when it teaches only some of them;
   - `covers` says nothing about where the note's text came from (that is a
     citation, §17.12.5) and nothing about a course's scope (that is
     placement, §13).

   The test is the reader's: "to study B, read A".
   - Writing it on the resource side means adding a book never touches a
     note.
   - A private resource may cover a public note, because private may point to
     public (§17.9). A public note never points to a private resource.
2. **Where `covers` starts must match the resource's structure.** A resource
   with nodes covers only from its nodes: the node that teaches the topic,
   which keeps backlinks precise to the chapter or section. A resource
   without nodes (a website, a short paper) covers from the resource itself,
   so a simple resource never needs an invented hierarchy. Root-level
   `covers` on a resource that has nodes is a check error.
3. Several notes may be covered by one node, and one note by nodes of several
   resources. A note's Connections section (§17.6) then lists every chapter
   that covers it, across all books. A node's page lists every note it
   covers.
4. `covers` is added to `meta/relations.yml` in the build round, with
   `between` allowing resources and nodes as sources and notes and blocks as
   targets. The existing types gain `resources` and `nodes` only when a real
   use appears (§17.1.6).

#### 17.12.5 Editions, locators and citations

Three identities are kept apart:

| Concept | Identity | Example |
|---|---|---|
| **Resource** | `res-<slug>`, one per logical work | `res-fit1058-cn` |
| **Edition** | an edition id within the resource | `2026-06-16` |
| **Source locator** | (resource, edition, place) | (`res-fit1058-cn`, `2026-06-16`, `5.5`) |

1. A node's `at` maps each edition to the node's locator in that edition, so
   a node can have several locators, for example
   `at: {"8e": "1.1", "7e": "1.1", "6e": "1.2"}`. A node that is missing from
   an edition has no entry for it. Within one edition, a locator belongs to at
   most one node (check error).
2. A **citation** is a note's pointer to a locator: today the `sources` field
   and a problem's `source`. A citation records provenance. It is not a
   relationship (§17.5.7); `covers` is the relationship. Citations also show
   in the node's backlinks, as their own group ("Cited by").
3. When a new edition renumbers sections, existing citations keep naming
   their original edition. Through the node they also resolve to the new
   edition's locator, so nothing is renumbered by hand.

#### 17.12.6 Absorbing `meta/sources.yml`

`meta/sources.yml` is retired once the Resources build has migrated its data
and checked it. Steps:

1. Each `sources.yml` entry becomes a resource file. Its title and edition go
   to the resource; its key pattern and labels go to `legacy_keys`.
2. The resource's nodes are created for every section that a citation or a
   course outline uses. For FIT1058 CN, the course outline already lists the
   sections.
3. **Legacy key resolver.** Every existing key (`fit1058-cn-5.5`,
   `fit1058-cn-5.4-q3`) resolves through the `legacy_keys` entry to an
   explicit resource, edition and node (plus a question number). It never
   relies on the displayed number alone. Labels ("FIT1058 CN 5.5 Q3") come out
   unchanged.
   - Resolution: the prefix gives the resource and the fixed `edition`; the
     pattern gives the locator (`5.5`); the node is the one whose `at` has that
     locator for that edition. The result is (resource id, edition, node id,
     question).
   - A key whose locator matches no node of that edition is a check error, not
     a guess. Locators match exactly: `1`, `1.1` and `1.10` are three
     different places.
   - Because the edition is fixed per prefix, a later edition never changes
     what an old key means.
4. No note, `sources` field or `source` attribute changes in this phase. New
   citations may use node ids directly; the legacy keys stay valid
   permanently, like aliases (§17.3.3).
5. `make check` verifies that every existing key resolves to a node of the
   stated edition. Only then is `sources.yml` deleted. There is never a second
   registry of sources.

Done on 2026-11-16 (round A): `resources/fit1058-cn.yml` (185 nodes), the
resolver in `build/resources.py` behind `Sources` (`build/sources.py`), and all
361 keys resolved. Site and PDF output were byte-identical before and after,
and `meta/sources.yml` was removed.

#### 17.12.7 Organisation and pages

1. A resource's hierarchy is its own outline (§17.7), numbered by its own
   locators, never by the knowledge outline.
2. **Resource collections** (for example "Algorithms" holding CLRS, Kleinberg
   & Tardos and Skiena) are outlines whose entries are resources. They are
   optional: a resource need not belong to any collection. They are built
   only when there are several resources to group (§17.1.6).
3. The public website gets a **Library**: a list of public resources, and one
   page per resource showing its hierarchy and, for each node, the notes it
   covers and the notes that cite it. A private build shows private resources
   as well (§17.9). The Library lists resources grouped by `kind` (textbooks,
   papers, course notes, homework, ...), with a search box and chips to narrow
   by kind and by field; a resource page's hierarchy is a tree whose nodes can
   be folded (amended 2026-12-04).
4. **Backlinks across the boundary.** A private resource may cover a public
   note, but that relationship is private: it is shown only in a private
   build. In a public build the public note's Connections, the Library,
   `site-data.json`, graphs and search never mention the private resource or
   its nodes, and never hint that they exist (no counts, no empty groups).
   §17.9.3 applies.
5. **Personal records** about a resource, such as reading status, dates or
   personal notes, are private. They are not fields of a public resource
   file. They belong to a later records type, or to a private resource.
6. **Online practice problems** (owner decision, 2026-11-25). An online
   judge such as LeetCode is a resource (`resources/leetcode.yml`, `kind:
   problem-set`) with one node per problem (`kind: problem`):

   ```yaml
   - id: res-leetcode-shortest-palindrome     # named by content, never by number
     kind: problem
     title: Shortest Palindrome               # the official problem title
     at: {web: '214'}                         # locator = the site's problem number
     url: https://leetcode.com/problems/shortest-palindrome/
     difficulty: hard                         # easy | medium | hard, as the site gives it
     practises: [cs/algorithm-topics/knuth-morris-pratt]
   ```

   - Only the number, the official title, the link and the site's difficulty
     are stored. The statement, examples, hints, editorial and solutions are
     never copied, and no `solution.md` entry exists for them. Official titles
     are allowed as node titles here (an exception to §17.12.3 item 4),
     because they are names, not text.
   - `url` is required on every `problem` node, and so is `difficulty` where
     the site gives one. A judge without its own difficulty (POJ) uses
     `rating` instead (owner decision, 2026-11-26): a whole number from 0
     (easiest) to 10, as a course's problem list rates it, with
     `rating_from:` on the resource naming who rated it (CS 97SI for
     `resources/poj.yml`). Cards show it as "3/10". A problem `url` may be
     `http://` when the judge serves no https (POJ).
     A judge that has neither a difficulty nor a rating it should get (CSES,
     owner decision, 2026-11-26) sets `unrated: true` on the resource. Its
     problem nodes then have no `difficulty` or `rating`. They sit under
     `kind: section` nodes, one per section of the judge, in the judge's own
     order. A section node's title is the judge's section name, which counts as
     a name (like official titles). Cards show the section name where the
     difficulty would go, and sort by section and then by the judge's order.
     Codeforces (owner decision, 2026-11-30) stores the site's official
     problem rating as `cf_rating` instead of `difficulty` or `rating`: a whole
     number, a multiple of 100, from 800 to 3500, only on problem nodes and
     never together with `difficulty`, `rating` or `unrated`. Cards show it as
     "1400". Every Codeforces problem has one; problems with no official rating
     on Codeforces are left out. Codeforces problems come from two sources
     (owner decisions, 2026-11-30 and 2026-12-01): (a) the USACO Guide list,
     marked `lists: [usaco-guide]` (see below), and (b) problems chosen to
     practise notes, with no list, by these selection rules: (1) only for notes
     that a judge problem can practise and that have no practising problem yet,
     1–3 problems per note; (2) the intended solution must use the note's core
     idea, not merely be solvable with it; (3) only problems with an official
     `cf_rating`, in the band of the note's part: Algorithms 1200–2000;
     discrete mathematics, combinatorics and probability 1500–2400; advanced
     parts (Advanced Data Structures, Advanced Algorithms, Combinatorial
     Optimization) up to 2800; (4) candidates come from the official Codeforces
     API (`problemset.problems`), filtered by tags and rating band and ranked by
     `solvedCount`, chosen by title and tags only, never from statements,
     editorials or third-party curated lists; (5) the first `practises` note is
     what the problem mainly practises, and may be a math note; (6) a candidate
     table is approved by the owner before the nodes are written. (c) Problem-first fill (owner
     decision, 2026-12-01): each 100-rating band is also brought to a target
     (1200–1300: 10; 1400–2000: 25; 2100–2400: 30; 2500–2600: 20; 2700–2800: 12;
     2900–3000: 6; none below 1200 or from 3100; raised for the hard bands by owner
     decision, 2026-12-01) by the same API ranking over rated Div.1/Div.2/Educational/Global
     round problems, without a curated list; each problem then gets the notes
     it practises, and ideas with no fitting note are skipped, not forced. USACO (usaco.org) is `unrated: true`, with one
     section node per contest division (Bronze, Silver, Gold, Platinum, in that
     order); a problem sits in its official contest division, older contests
     with other names ("Old Bronze") map to the nearest division, and a source
     that fits none gets a section named exactly as the source says, after the
     four. Problems taken from the USACO Guide carry the list `usaco-guide`;
     only the references (title, link) are taken from it. Its difficulty
     labels, module texts, hints and solutions are never copied (CC BY-NC-SA).
   - **Named lists** (owner decision, 2026-11-26), such as LeetCode's Top 100
     Liked ("Hot 100"): declared once in the resource file under `lists:`
     (`id`, `label`, `title`, `url`), and named on a node with
     `lists: [hot100]`. Cards show the label; the Practice page filters by it.
     Every problem of the Hot 100 is included. There is no limit on the number
     of problems per note; problems are chosen because their intended
     solution is the note's algorithm, preferring frequent interview problems.
     `difficulty` is the site's own rating, kept apart from a problem block's
     `level`, which only the owner fills in (§6.1).
   - The node links to the notes it practises with `practises` (§17.15.12),
     written in the resource file. They are not exercise blocks: they have no
     block id in a note, no `origin`, `source` or number, and no course scope.
   - A note page lists the problems that practise it as cards under its
     exercises (title, number, difficulty, link opening the site); the
     website also has one page listing all of them by part and branch, with
     difficulty and list filters. Each card has the same progress mark as an
     exercise (New, Learned, Reviewing, Mastered), stored under the node id.

#### 17.12.8 Build order for phase 3

Phase 3 is built in three rounds, each reviewed and committed on its own:

1. **Round A** (done 2026-11-16): the model and the CN migration. Resource
   files are read into `Repo.resources`, and resources and nodes enter the
   entity index (types `resource` and `resource-node`). The legacy key
   resolver sits behind `Sources`, and `sources.yml` was removed. Output was
   unchanged.
2. **Round B** (built 2026-11-16):
   - `@res-…` references, shown as "FIT1058 CN 5.5 Quantifiers" and linking to
     the Library; plain text in PDFs.
   - `covers` in `meta/relations.yml`, with separate `from`/`to` ends.
   - Citations resolved to nodes.
   - "covered in" on note pages (Connections).
   - The Library: `library.qmd` and one page per resource. Each node shows
     Covers, Cited by and Referenced by.

   Everything is derived from the resource model and `relations.Graph` (no
   page has data of its own), so the Library and Connections never disagree.

   What changed in the output: the body of every existing page (notes,
   branches, courses, summaries, PDFs) is unchanged. `_nav.yml` gains the
   Library entry, so the navigation bar of every rendered page changes.
   `library.qmd` and `library/` are new pages. Root-level `covers` is allowed
   only on resources without nodes (§17.12.4).
   No `covers` exist yet; they are added only as real teaching coverage,
   reviewed by the owner.
3. **Round C**: the private store (`private/`, a repository the owner
   creates), a private build, and the visibility checks and leak tests of
   §17.9 and §17.12.7.

A resource file may also carry `courses: [<course id>]`. This only records
which courses use the resource; it gives no ownership and no scope.

### 17.13 Projects

Approved by the owner on 2026-11-19. This is the schema of the second new
entity type (§17.10, phase 4). It is written before any code, and it is
built when the first real project appears (§17.1).

Revision approved by the owner on 2026-11-19: coursework is no longer a
project (item 4); projects are shown by field of knowledge (§17.13.5).

#### 17.13.1 What a project is

1. A **project** is a file-level entity: a piece of work the owner builds, such
   as a course project, a personal program, a model or a write-up. It is not a
   knowledge point. It has no place in the topic outline, no `requires` and no
   note number.
2. Projects are **public**, both course projects and personal ones (§17.9.1).
   Private entities (ideas, goals, logs) may point to a project. A project
   never points to a private entity.
   - **When to publish** (owner decision, 2026-11-19): a project is published
     as soon as it exists, with one exception. A project of a FIT unit (a
     Monash course the owner takes for credit) is published only after the
     unit has ended. Until then its project file stays in the private store
     (`private/projects/<slug>/`, §17.9) and its code repository stays
     private. Afterwards the folder moves to `projects/`, keeping its id, and
     the repository is made public.
3. A project records the work. It does not hold it: code, data and large
   outputs live in **one Git repository per project** (owner decision,
   2026-11-19), linked from the project with `repo`. There is no shared
   monorepo, so each project can be private or public on its own
   (item 2). This repository holds only the project file and its figures.
4. **Coursework is not a project** (owner decision, 2026-11-19, replacing
   the coursework projects of the same day). A course homework is split by
   the kind of work, and neither kind is a project:
   - Its *written* parts (derivations, calculations, proofs, short answers)
     stay `problem` blocks with solutions in the notes they practise (§6).
   - Its *programming* parts become **coding exercises** (§6.4): each
     algorithm, restated as one self-contained function, is a problem in the
     note it practises. The owner's full code, framework and glue included,
     lives in the course's coursework repository (§13 item 7).
   This holds for every assignment that fills in functions of a course's
   framework and is checked by a grader, whatever the course calls it
   ("homework", "lab", "project"): Stanford CS221's homework, UC Berkeley
   CS188's Pac-Man projects and EECS126's labs are all coursework.
5. **What is a project.** A project is work of the owner's own design, with
   its own repository and a full write-up: a course's open-ended project
   (`kind: course`, for example a final project where the owner chooses the
   problem and the method), or a personal one (`kind: personal`). Other work
   is a project when it needs its own repository or spans several weeks.
6. **Migration** (approved 2026-11-19): the 21 coursework projects (`prj-cs188-*`,
   `prj-cs221-*`, `prj-eecs126-*`, all `stage: planned` with empty
   write-ups) are removed with the owner's approval; their ids are not
   reused (§5). Their `applies` lists guide where the coding exercises go.
   Their `assignment` nodes stay in the resource files and become the
   `source` of those exercises.

#### 17.13.2 Storage and ids

1. One folder per project: `projects/<slug>/project.md`, a YAML header and a
   Markdown write-up, with figures beside it. Visibility follows from the
   location (§17.9.2).
2. **id**: `prj-<slug>`. The slug names the work, never a course number,
   year or position (§17.1). The `prj-` prefix keeps project ids apart from
   note paths, block ids and resource ids, and makes them citable with `@`.
3. Blocks inside the write-up (figures, remarks, claims) follow §5 and get
   ids unique across the repository.

#### 17.13.3 Schema

```yaml
id: prj-sentiment-classifier
title: Sentiment classifier
kind: course                  # course | personal (coursework is not a project, §17.13.1 item 4)
status: draft                 # draft | reviewed: the write-up (as for notes)
stage: active                 # planned | active | done | paused | dropped
course: cs221                 # optional, a course id (meta/courses/)
assignment: res-cs221-…-project   # optional, the resource node of the handout
repo:                         # optional
  url: https://github.com/<owner>/<repo>
  commit: <sha>               # the version this write-up describes
started: 2026-11-19           # optional
finished:                     # optional
relations:
  applies: [ai/machine-learning/linear-classifiers, …]
```

1. `kind`, `course` and `assignment` only describe the project. A course's
   scope still comes from its course file (§13).
2. The handout of a course project is never copied (§10). It is a node of the
   course's resource, with an own short title and a link, and the project
   points to it with `assignment`.
3. The write-up is in English and in the owner's own words: goal, approach,
   design decisions, results, what was learnt. It follows the content rules
   of notes (§5, `meta/notation.md`).

#### 17.13.4 Relationships

1. A project points to the knowledge it applies with **`applies`** (owner
   decision, 2026-11-19): project → notes, blocks; shown at the target as
   "applied in"; not symmetric; may form cycles. It is added to
   `meta/relations.yml` in the build round with `from: [projects]` and
   `to: [notes, blocks]`. Note pages then list the projects in their own
   "Applied in" group in Connections (§17.6), apart from "Used by", so every
   topic shows where it was put to work. `uses` stays between notes and
   blocks.
2. Knowledge that a project needs and no note covers yet is written as notes
   in the usual way (and added to the course's `covers` when it is course
   material). It is never written only inside the write-up.

#### 17.13.5 Pages

1. The website gets a **Projects** page: a list of projects (course and
   personal), and one page per project rendered from `project.md`, with its
   links, the notes it applies, and its backlinks.
   - **Grouped by knowledge** (owner decision, 2026-11-19), like the notes: part as
     heading, branch as subheading, in taxonomy order; each row shows kind,
     course and stage. A project's branch is derived from `applies`, never
     written: the branch that holds most of the notes it applies (a block
     counts for its note; the longest matching branch id wins); a tie goes
     to the branch that comes first in the taxonomy. A project has no place
     in the topic outline itself and no number (§17.13.1 item 1).
   - A branch's page lists the projects grouped under it.
2. A course page lists the projects whose `course` is that course. Projects
   are unnumbered (§17.8.2) and shown by title.
### 17.14 Private store and private build

Drafted 2026-11-20 for the owner's tutoring (§17.15); items 1–5 built
2026-11-20 (round 1 of §17.15.9), except `make pdf-private` (round 5). This
section fixes where private content lives and how it is built. It adds no new
entity type: private notes, courses and resources follow the schemas of their
public counterparts.

1. **Location.** The private store is a separate private Git repository
   cloned at `private/` (ignored by the public repository, §17.9.2). Its
   layout mirrors the public tree:

   | Path | Holds |
   |---|---|
   | `private/notes/<id>/` | private notes (§2–§6), same files as public ones |
   | `private/meta/taxonomy.yml` | private parts and branches, same schema as `meta/taxonomy.yml` |
   | `private/meta/courses/<id>.yml` | private course outlines (§13) |
   | `private/resources/<slug>.yml` | private resources (§17.12.3) |
   | `private/zh/<note-id>/` | Chinese versions of public notes (§17.15.4) |
   | `private/meta/glossary.yml` | English–Chinese term pairs (§17.15.5) |
   | `private/bank/<node>/` | the question bank (§17.15.10) |
   | `private/meta/problem-types.yml` | problem types (§17.15.11) |
   | `private/raw/` | the owner's reference material (textbook photos and the like); read-only, like `raw/` |

2. **ids.** Private notes are named by content like public ones (§2.8,
   §17.1.2), for example `math/trigonometry/compound-angles`; the store, not
   the id, makes them private. A private id never equals a public id or
   alias. Private notes go in private branches of private parts: a public
   branch never lists a private note, because its name would leak. A private
   part may name a public field (`field: Mathematics`); it is shown after the
   public parts of that field.
3. **Private build.** `build/model.py` reads the private store only when asked
   (`Repo(private=True)`, set by the environment variable `STUDY_PRIVATE=1`,
   which `make check-private`, `make site-private`, `make preview-private` and
   later `make pdf-private` set). Without the flag, or without `private/`, it reads the
   public tree only, so every public command, CI included, is unchanged. A
   test asserts that the public build's output is identical with and without
   `private/` present (§17.9.3.2).
4. **Checks.** `make check-private` runs every public check over both trees,
   plus: private ids clash with no public id; a public file references no
   private id (§17.9.3.1, reported by name); every Chinese version matches its
   English file (§17.15.4). The owner runs it before committing either
   repository.
5. **Output.** The private website is generated into `out/private-site/src/`
   (never into `site/`) and rendered to `out/private-site/src/_site/`, only
   previewed locally; it is never deployed. Private PDFs are built locally into
   `out/private-pdf/`; the GitHub PDF workflow never receives private options.
6. **Progress marks** (Cloudflare D1, §17.9.4) may be saved for private ids; the
   store is the owner's own and is never published.

### 17.15 Tutoring courses (UEC)

Owner decision, 2026-11-20. The owner tutors UEC Advanced Mathematics (UEC
高级数学, senior level) and builds handouts from this repository. All UEC
content is private (§17.9.1: the owner marks it private); none of it appears
in any public file or build.

1. **Courses.** Three private course outlines, one per senior year:
   `uec-amath-s1`, `uec-amath-s2`, `uec-amath-s3` (codes "UEC AM S1" and so
   on), in `private/meta/courses/` (§17.14.1). They follow §13: chapters and
   points use the textbook's own numbering with our own short titles, and
   `covers` places existing public notes and private notes without copying
   them. A course id may name the course; note and block ids never do
   (§2.8).
2. **Field.** A course file may set `field:` (owner decision, 2026-11-20). When
   set, it overrides the derived field of §13 item 6. The three UEC courses set
   `field: UEC`, so the course filter and the Courses page show a "UEC" group
   beside Mathematics, Computer Science and Artificial Intelligence, in the
   private build only. A field named only by courses comes after the taxonomy's
   fields.
3. **Resources.** The textbooks (latest edition, six volumes, two per year)
   and the past exam papers are private resources (§17.12) with the usual
   node trees and `covers`. Their exact ids, and the problem id prefixes, are
   fixed when the first textbook is mapped.
4. **Languages.** English is the canonical version. Any note file `F.md` may
   have a Chinese version `F.zh.md` (note, example, exercise, solution, code
   prose):
   - beside the file for a private note; in `private/zh/<note-id>/` for a
     public note, so public notes never change;
   - with exactly the same block ids in the same order; prose may differ in
     wording, never in content;
   - block titles are written in Chinese; the build adds the English title
     from the English block, as in "余弦定理（Law of Cosines）";
   - kind names (定义, 定理, 例题, ...) come from `build/kinds.py`, numbers
     from `build/numbering.py`, as in English;
   - **problem statements may be translated into Chinese** (owner decision,
     2026-12-04, replacing "never translated"): a Chinese statement copies the
     source's official Chinese version verbatim when there is one (§6.1);
     otherwise it is our own faithful translation of the verbatim original,
     complete and never shortened or changed in content. The original
     statement stays canonical in the English file, and a translated
     statement is marked as a translation (comment beside it). Solutions and
     our own problems may be translated as before.
   - A file without a Chinese version is shown in English in a Chinese page or
     handout, and `make check-private` lists it (warning). A Chinese file
     whose block ids differ from the English one is an error.
5. **Glossary.** `private/meta/glossary.yml` lists term pairs
   (`{en: Law of Cosines, zh: 余弦定理}`). In Chinese prose a named term or
   theorem is written 中文（English） at its first use in each note, with the
   pair from the glossary; `make check-private` warns about a pair that
   differs from it.
6. **Exercises.** Textbook exercises and past UEC exam problems may be added
   to the private store only (exception to §10, owner decision, 2026-11-20):
   statement verbatim, `origin="external"`, `source` resolving to the private
   resource. They go in the question bank (item 10), never in a note's
   `exercise.md`. Official answers, the textbook's answer section and teacher's
   manuals are never copied; solutions are written in our own words
   (`status="draft"` until the owner reviews them). Textbook prose is never
   copied; notes are written in our own words.
7. **Filters.**
   - The course filter (§13 item 5) gets the UEC group from item 2.
   - The exercise filter bar (§14) gains a **Year** facet (built 2026-11-20),
     for problems whose source has a year (past papers, dated problem sets,
     public ones included). A resource or any of its nodes may set `year:`,
     either a year (`2024`) or an academic year (`2025-26`); a problem's year
     is that of its source node, else of the nearest ancestor node that sets
     one, else of the resource. Values are listed newest first, problems
     without a year last as "Undated". Like the other facets, it is shown
     only when a page has more than one value, and what is switched off is
     not kept from page to page.
8. **Handouts.** In the private build the Export page (§15) offers the UEC
   courses and a language choice (English, 中文), and writes a local
   `make pdf-private` command instead of the GitHub workflow.
   `build/make_pdf.py` gains `--lang en|zh`.
9. **Build order** (one round each, `make check` and `make check-private`
   after each):
   1. Private build: `Repo(private=True)`, private taxonomy, courses and
      resources, the checks of §17.14.4, `make check-private` and
      `make site-private`, the identical-output test.
   2. Course `field:` override and the Year facet.
   3. UEC skeleton: textbook resources and the three course outlines mapped
      to existing notes, with a list of gaps for the owner.
   4. Question bank and problem types (items 10–11): the folders, the
      `practises` relationship, `problem-types.yml`, their checks and the
      private 题库 pages (built 2026-11-20; choosing bank problems on the
      Export page comes with round 6). A bank folder belongs to a course
      chapter when its resource lists the course under `courses:` and its
      node's top-level node has the chapter's number as locator.
   5. UEC content, one textbook chapter per round, starting with S1
      chapter 1 as a pilot: outline, knowledge points mapped to notes (private
      notes for the gaps), problem types, and every section's exercises and
      the chapter's review exercises in the bank with draft solutions. Past
      papers once the owner has chosen the years.
   6. Chinese: `.zh.md` versions, glossary and its checks, the language
      switch on private pages, `--lang zh` PDFs and the private Export page.
10. **Question bank (题库)** (owner decision, 2026-11-20). Problems kept for
    choosing from when making handouts, not for study pages.
    - **Storage.** One folder per resource node:
      `private/bank/<node-slug>/bank.md` with the problems and `solution.md`
      with their solutions, paired by id as in §6.2. `<node-slug>` is the
      node id without `res-`, for example a textbook section or one year's
      paper. Each problem's `source` lies in that node or below it (a
      section folder holds the section's practice boxes and exercises). A bank folder is not a note: it has no YAML header, no page in
      the topic outline and no number.
    - **Problems** follow §6.1 (id, `origin`, `source`, optional `level`,
      statement verbatim) and add:
      - `practises="<note id> ..."`: the notes the problem practises, at least
        one (a relationship, item 12);
      - `type="pt-..."`: its problem type (item 11), optional until the
        chapter's types are set.
    - **Where they appear.** Only in a private build: a 题库 page per course
      chapter, in textbook order, grouped by section, with filters by
      problem type, level and source (textbook exercises, review exercises,
      past papers, by year), and the Export page, which picks bank problems
      by section, note or type. Never in a note's Exercises section, a
      summary page, the course chapter pages or any other page.
    - A note's page in a private build shows only a count with a link
      ("题库：12 题") to the bank page filtered to that note.
    - Review exercises (总复习题) are bank problems whose source is the
      chapter's review node, so they can be chosen on their own.
11. **Problem types (题型)**: a new private entity type (owner decision,
    2026-11-20). Schema, in `private/meta/problem-types.yml`:

    ```yaml
    - id: pt-intersection-of-two-lines     # pt-<slug>, named by content
      title: Intersection of two lines
      title_zh: 求两直线的交点
      note: math/coordinate-geometry/straight-lines   # the one note it belongs to
    ```

    - ids follow §17.3; titles are our own short titles, never copied.
    - The order in the file is the order shown under a note (on the 题库
      page and in the Export page). Types are not numbered and have no page
      of their own.
    - Checks: unique ids that clash with nothing else, a known `note`, every
      `type=` on a bank problem names a type, and the type's note is among
      the problem's `practises`.
    - Types are private: a public file never names one.
12. **`practises`**: a new relationship type in `meta/relations.yml`
    (inverse "practised in"), from blocks and resource nodes to notes and
    blocks. It is written on bank problems and on online practice problems
    (§17.12.7 item 6); public problems may use it later. Like every
    relationship, a public block never practises a private note.


### 17.16 Paper notes

Approved by the owner on 2026-12-03. This is the schema of a new file-level
entity type (§17.10 item 4). It is written before any code.

#### 17.16.1 What a paper note is

1. A **paper note** is a file-level entity: a write-up, in our own words, of
   one paper. It says what problem the paper attacked, its key idea, what it
   contributed, its results and limitations, and where it sits among other
   work. It is not a knowledge point: it has no place in the topic outline,
   no `requires` and no note number.
2. A paper is already a resource (`kind: paper`, §17.12). The work is split
   three ways, and each fact has one home:

   | Record | Holds |
   |---|---|
   | the resource file `resources/<slug>.yml` | metadata, sections (nodes), what each section teaches (`covers`), and the paper's place in the history of ideas (`introduces`, `builds-on`, §17.16.5) |
   | knowledge notes `notes/…` | the knowledge itself: definitions, theorems, methods, proofs |
   | the paper note | the reading of the paper as a whole: problem, idea, contribution, results, limitations |

3. **A paper note holds no knowledge.** A definition, theorem or method that
   the paper presents is written in a knowledge note in the usual way, and
   the paper note links to it (as for projects, §17.13.4 item 2). So the
   one-best-version rule applies to knowledge notes alone and a paper note
   never competes with them.
4. Not every registered paper needs a paper note. A paper note is written
   only when the owner asks for one, typically for a landmark paper.
5. Paper notes are **public** by default. Personal reading records (whether
   and when the owner read it, ratings, reactions) are private
   (§17.12.7 item 5) and are not fields of a paper note; they belong to a
   later private records type. A paper note about a private resource is
   stored privately (§17.16.2).

#### 17.16.2 Storage and ids

1. One folder per paper note: `papers/<slug>/paper.md`, a YAML header and a
   Markdown write-up, with figures beside it. Private paper notes go in
   `private/papers/<slug>/paper.md`. Visibility follows from the location
   (§17.9.2).
2. **id**: `pap-<slug>`, where the slug equals the slug of the resource it is
   about: `res-vaswani-2017-attention` ↔ `pap-vaswani-2017-attention`. Paper
   resource slugs carry author and year (an existing exception to §17.1.2
   that this type inherits); the `pap-` prefix keeps the ids apart from note
   paths, block ids, resource ids and project ids, and makes them citable
   with `@`.
3. Blocks inside the write-up (figures, remarks) follow §5 and get ids unique
   across the repository. Definitions, theorems and other knowledge blocks
   are not allowed in a paper note (item 3 of §17.16.1).

#### 17.16.3 Schema

```yaml
id: pap-vaswani-2017-attention
title: Attention Is All You Need       # the paper's official title
about: res-vaswani-2017-attention      # required: a resource with kind: paper
status: draft                          # draft | reviewed: the write-up (as for notes)
```

1. `about` is required and must resolve to a resource of `kind: paper` with
   the same visibility or a public one (a private paper note may be about a
   public paper; a public paper note is never about a private one).
2. At most one paper note per resource (check error).
3. **Title**: the paper's official title. This is an exception to
   §17.12.3 item 4, like the official titles of online practice problems
   (§17.12.7 item 6): a title names the work and is not text taken from it.
4. A paper note carries no `relations` of its own. The paper's relationships
   are written once, in the resource file (§17.16.5), so a paper without a
   paper note still has them.

#### 17.16.4 The write-up

1. The body has six sections (and an optional seventh, Reading guide,
   §17.16.11 item 3), in this order, each a level-2 heading with
   exactly this text (check error when one is missing or out of order):
   1. **Problem**: what was unsolved or done badly before the paper, and why
      it mattered.
   2. **Key idea**: the central idea in one or two paragraphs.
   3. **Method**: a short account of how the idea is realised. Each piece of
      knowledge it relies on is a reference to a knowledge note or block,
      never restated in full.
   4. **Results**: the main results, with locators into the paper
      ("Table 2", "§6.1", per §17.12.5). Single numbers may be given;
      tables are not copied.
   5. **Limitations**: limits the authors state, and those that later work
      showed.
   6. **Impact**: what the paper made possible. The list of later papers that
      build on it is generated from `builds-on` (§17.16.5) and shown after
      this section; the section itself is prose.
2. Length: about 40–120 lines, like a note (§8).
3. Content rules of notes apply (§5, §7, `meta/notation.md`, English). The
   paper's text is never copied (§10): no paragraphs, no abstract, no
   figures or tables taken from the paper. At most one short quotation per
   paper note, marked as a quotation, with its locator. Figures are our
   own.
4. No problems or solutions in a paper note: exercises belong in the
   knowledge notes they practise (§6).

#### 17.16.5 Relationships

Two new relationship types, both written in the resource file of the paper,
at the resource level (not on nodes), since they describe the work as a
whole. As with `covers` (§17.12.4), a relationship in a resource file is a
field named after its type:

```yaml
# resources/vaswani-2017-attention.yml
id: res-vaswani-2017-attention
kind: paper
builds-on: [res-bahdanau-2015-attention]
introduces: [ai/sequence-models/attention-and-transformers, def-…]
nodes: […]
```

Unlike `covers`, both stay on the resource when it has nodes
(§17.12.4 item 2 does not apply to them).

1. **`introduces`** (resource → notes, blocks; shown at the target as
   "introduced in"; not symmetric; may form cycles): the paper is where the
   concept was first proposed. It records origin, not teaching: a paper may
   introduce a concept that it explains poorly, and `covers` (§17.12.4) stays
   the relation for "to study B, read A". Only resources of `kind: paper`
   may be its source (check error otherwise). A concept introduced
   independently by several papers may list each of them. Write it only
   when the origin is well established; when unsure, leave it out.
2. **`builds-on`** (resource → resource; shown at the target as "built on
   by"; not symmetric; **acyclic**): the paper directly extends, or depends
   on, the other paper. Both ends must be `kind: paper`. As with `requires`
   (§4): direct predecessors only, nothing already implied through another
   paper; the target is never later than the source by year (check
   warning).
3. Both are added to `meta/relations.yml` in the build round, with
   `from: [resources]` and `to: [notes, blocks]` for `introduces` and
   `between: [resources]` for `builds-on`.
4. Privacy as everywhere (§17.9): a private resource may introduce or build
   on public ones; a public resource never names a private one.

#### 17.16.6 Pages

1. The website gets a **Papers** page: every public paper resource, with
   or without a paper note, grouped by knowledge like the Projects page
   (§17.13.5): part as heading, branch as subheading, in taxonomy order,
   sorted by year within a branch. A paper's branch is derived, never
   written: the branch that holds most of the notes it introduces or
   covers (a block counts for its note; a tie goes to the branch that comes
   first in the taxonomy). Each paper is a card: official title, year,
   authors, its one-line summary when a paper note exists, and links to its
   paper note and reader. A filter box and one chip per part narrow the list
   (kept in the URL, `?q=`, `?part=`); a paper last opened in the reader
   (§17.16.11 item 10.6) offers to continue there (amended 2026-12-04). A
   paper resource may carry an optional `venue` (for example `NeurIPS`),
   shown on its card when present.
2. One page per paper note (and, with the reader of §17.16.11, per paper
   with a reader), rendered from `paper.md`, with a link to the paper, its
   resource page in the Library, what it introduces, and the papers it
   builds on and that build on it.
3. A **lineage graph**: the `builds-on` graph of papers, drawn like the
   `requires` graph, at the end of the Papers page and, restricted to its neighbours,
   on each paper note page.
4. Knowledge note pages gain an **Introduced in** group in Connections
   (§17.6), apart from "Covered in".
5. The Library page of a paper links to its paper note when one exists.
6. **Reading paths** are reading courses (§17.16.10): course outlines whose
   points are papers, for example an LLM reading course. They are added only
   when the owner asks for one (§17.1.6); paper notes are unnumbered outside
   them.

#### 17.16.7 Checks

`make check` reports, as errors: a paper note whose `about` is missing,
unknown or not `kind: paper`; two paper notes about one resource; an id
that does not match the resource slug; a missing or misordered write-up
section; knowledge blocks, problems or solutions in a paper note;
`introduces` or `builds-on` from a resource that is not a paper; a cycle in
`builds-on`; and privacy leaks (§17.9). As warnings: `builds-on` pointing to
a later year, and a paper note that is still `draft`.

#### 17.16.8 Build order

1. **Round 1** (code): `papers/` read by `build/model.py` into the entity
   index (type `paper-note`), the checks above, the two relationship types,
   the Papers page, the paper note pages, the lineage graph and the
   "Introduced in" group; tests. No paper note yet; the output changes only
   by the new pages and navigation entry.
2. **Round 2** (content): `introduces` and `builds-on` added to the existing
   paper resources, then the first paper notes: the seq2seq → attention →
   Transformer → foundation-model line (Sutskever 2014, Bahdanau 2015,
   Sennrich 2016, Vaswani 2017, Bommasani 2021), each reviewed by the
   owner.

#### 17.16.9 Out of scope

Personal reading records, reading queues and ratings (a later private type);
paper reproductions (a project, §17.13, which may later get a relation to
the paper); citation counts and data fetched from outside services; notes on
non-paper resources (books, videos), until a real need appears (§17.1.6).

#### 17.16.10 Reading courses

Approved by the owner on 2026-12-03. This makes the reading paths of
§17.16.6 item 6 concrete. A reading course is a course (§13) whose points
are papers: it is read like a course, keeps every link of the papers it
lists, and gets the course pages and chapter summaries (§14). It is not a
new entity type: like any course it is an outline (§17.7), and its entries
are paper resources.

1. **Storage and schema.** One file per reading course in
   `meta/courses/<id>.yml` (private ones in `private/meta/courses/`), with
   the schema of §13 and these differences:

   ```yaml
   id: read-llm-foundations     # no numbers, no years (§17.1.2)
   kind: reading                # new field; omitted = an ordinary course
   code: LLM papers             # short label, written by the owner or Claude
   name: From sequence-to-sequence models to LLMs
   status: draft                # draft | confirmed, as in §13 item 4
   exclude: []
   chapters:
     - num: 1
       title: Neural machine translation
       points:
         - id: "1.1"
           paper: res-sutskever-2014-seq2seq
         - id: "1.2"
           paper: res-bahdanau-2015-attention
           covers: [def-x]      # optional: added to the derived scope
         - id: "1.3"
           title: Background on recurrent networks
           covers: [ai/sequence-models/recurrent-neural-networks]  # no paper
   ```

   1. `kind: reading` is required for a reading course. `institution`,
      `source_prefix`, `outline_from` and `coursework_repo` are not used.
   2. A point has at most one `paper`, a resource of `kind: paper`. A point
      with a paper may omit `title`; its title is then the paper's official
      title (§17.16.3 item 3). Points without a paper are allowed, for
      background the papers assume.
   3. `paper` is allowed only in reading courses (check error otherwise),
      until an ordinary course needs it (§17.1.6).
2. **Scope is derived from the paper's relationships.** A point with a
   paper covers everything that paper's resource file says it `introduces`
   or `covers` (resource level and all nodes, §17.12.4, §17.16.5), plus the
   point's own `covers`. `exclude` removes blocks as in §13 item 1. So a
   paper's relationships are written once, in its resource file, and the
   course never repeats them. A paper with neither `introduces` nor
   `covers` contributes no scope (check warning). Placement and numbering
   of notes follow §17.7 item 3: the first point that reaches a note places
   it.
3. **Placement of papers.** Each paper is placed at most once in a reading
   course (check error). The paper takes its point's number there
   ("Reading 1.2", from `build/numbering.py` with a new `reading_word` in
   `meta/numbering.yml`); outside reading courses paper notes stay
   unnumbered (§17.16.6 item 6). A paper without a paper note can be
   placed; its pages say "no write-up yet".
4. **Reading order.** When a course holds two papers and one `builds-on`
   the other, the earlier work must come first in course order (check
   warning otherwise).
5. **Pages.** The course pages of §13 and the chapter summaries of §14,
   generated by `build/summaries.py` and `build/make_site.py`, never by
   hand:
   1. The **course page** lists chapters and points; each paper point shows
      year, authors and its one-line summary (item 6), and the page draws
      the `builds-on` graph of the course's papers (the lineage graph of
      §17.16.6 item 3, restricted to the course).
   2. The **chapter summary page** is grouped by point. For a paper point it
      shows, in order:
      1. a **card**: official title, year, authors, links to the paper
         (`url`), its Library page and its paper note, the one-line summary,
         and the draft mark while the paper note is `draft`;
      2. **Before you read**: the direct `requires` of the point's notes
         that are in the scope of neither this point nor an earlier point
         of the course, each linking to its note;
      3. **Introduces** and **Covers**: the statements of definitions and
         results in the point's scope, as in §14 (no proofs, each linking to
         its note), with the introduced ones first;
      4. **Builds on / built on by**: the paper's neighbours in the lineage
         graph, those inside the course marked with their reading number;
      5. the exercises of the point's notes, as in §14.

      A point without a paper shows items 2, 3 (as "Covers") and 5.
      The filter bar of §14 works as on other summary pages.
   3. Reading courses appear in the course filter and on the Courses page
      as their own group, **Reading courses**, after the fields of
      §13 item 6, sorted by `code`. With the course filter on, notes show
      the reading course's numbers as for any course (§16 item 6).
6. **One-line summary.** The first paragraph of the paper note's *Key idea*
   section (§17.16.4), taken at build time; nothing is copied into the
   course file. A paper without a paper note has no summary line.
7. **PDF.** `build/make_pdf.py` accepts a reading course as a scope and
   prints the knowledge notes in its scope, in course order, as for any
   course. Paper notes are not printed in this round.
8. **Privacy** as in §17.9: a public reading course names only public
   papers and notes; a private one may name both.
9. **Checks** (`make check`), as errors: `paper` in a course that is not
   `kind: reading`; `paper` that is unknown or not `kind: paper`; a paper
   placed twice in one course; a point with neither `paper` nor `covers`;
   privacy leaks. As warnings: a paper that contributes no scope; reading
   order against `builds-on` (item 4); a placed paper whose paper note is
   still `draft` is not warned again (§17.16.7 already does).
10. **Build order.**
    1. **Round 3** (code): `kind` and `paper` in `build/model.py`, derived
       scope, numbering, checks, course page, summary page layout, the
       Reading courses group, `make_pdf.py` scope; tests. No reading course
       yet, so the output does not change.
    2. **Round 4** (content): the first reading course,
       `read-llm-foundations`, drafted for the owner from the papers
       already registered (Sutskever 2014, Bahdanau 2015, Sennrich 2016,
       Vaswani 2017, Bommasani 2021) and then extended paper by paper, each
       new paper registered as a resource (§17.12) with its `introduces`,
       `covers` and `builds-on`, and a paper note written when the owner
       asks for one (§17.16.1 item 4).
11. **Out of scope** for now: reading progress and reading dates (private
    records, §17.16.9); questions or exercises attached to a paper rather
    than to a knowledge note (§17.16.4 item 4); papers in ordinary courses.

#### 17.16.11 Paper reader

Approved by the owner on 2026-12-04. A paper can be read on the site in
two ways: **Full**, the whole paper as published, and **Sections**, one
section at a time with our own layer beside it (the knowledge notes it
covers, what it introduces, an optional reading guide). The paper's text is
never stored in the repository or in the built site (§10, §17.16.4 item 3):
the reader's browser fetches the original from its publisher when the page
is opened, as a PDF viewer would.

1. **Where the original comes from.** An edition of a paper resource
   (§17.12.5) may name its original, with versioned URLs:

   ```yaml
   editions:
   - id: arxiv-v2
     current: true
     html: https://arxiv.org/html/1810.04805v2   # optional
     pdf: https://arxiv.org/pdf/1810.04805v2     # optional
   ```

   1. A paper has a reader when its current edition has `html` or `pdf`.
      This does not need a paper note.
   2. The reader prefers `html` and falls back to `pdf`. Both URLs must be
      https and on a host listed in `meta/reader-hosts.yml` (today only
      `arxiv.org`): a host whose terms allow this use and whose server
      allows cross-origin reading. A URL on another host is a check error.
   3. The URLs name a fixed version, so locators stay valid (§17.12.5).
2. **The whole structure.** A paper with a reader lists every numbered
   section and appendix of its current edition as nodes, in paper order,
   subsections as child nodes where they exist. Today only the sections that
   cover something are nodes; with a reader all of them are.
   1. Ids, titles and `at` follow §17.12.3 and §17.12.5: ids name the
      content, titles are our own short titles, never the paper's headings
      copied; the locator is the section number ("3.1", "A.2").
   2. Unnumbered parts (abstract, references, acknowledgements) are not
      nodes. The Full view shows them; the Sections view does not.
   3. A node that teaches nothing has no `covers`; §17.12.4 is unchanged.
   4. **Position in the original**, per edition, in an optional node field
      `reader`:

      ```yaml
      - id: res-devlin-2019-bert-pretraining-tasks
        title: Pretraining tasks
        at: {arxiv-v2: '3.1'}
        reader: {arxiv-v2: {pages: '4-5'}}   # PDF pages of the file, 1-based
        covers: [def-masked-language-modeling, rmk-masked-language-models-1]
      ```

      For `html` the section's element id is derived from the locator by the
      arXiv rule (`3` → `S3`, `3.1` → `S3.SS1`, `3.1.2` → `S3.SS1.SSS2`,
      `A` → `A1`, `B` → `A2`, `A.2` → `A1.SS2`); `reader: {<edition>: {anchor: …}}`
      overrides it when the rule fails. `pages` is required for every node
      when the edition has `pdf` and no `html`, and optional otherwise.
3. **Reading guide** (optional). The paper note may end with a seventh
   section, `## Reading guide`, after Impact (an exception to §17.16.4
   item 1). It holds one entry per node that has a guide: a level-3 heading
   that is the node's reference (`### @res-devlin-2019-bert-pretraining-tasks`)
   and one to three sentences of our own on what the section does and what
   to look for. No copied text, no restated knowledge (§17.16.1 item 3).
4. **The paper page.** Every paper with a reader or a paper note gets the
   page `papers/<slug>/`. It has three tabs:
   1. **Summary**: the paper note's six sections, as now (§17.16.6 item 2),
      or "no write-up yet".
   2. **Full**: the whole original. HTML: the article fetched and shown in
      the page with its figures and formulas (MathML), links and image paths
      made absolute to the host, scripts and the host's page furniture
      removed. PDF: every page rendered with pdf.js.
   3. **Sections**: one node at a time. Top: a breadcrumb with the node's
      number and our title, and previous and next. Then the original
      section only, with its own heading (HTML: that section's element;
      PDF: its pages); our title is not repeated as a heading above it.
      Our layer: the guide entry and the row of note links (item 10.2) at
      the top of the section, then **Introduces** and **Covers** as
      statements linking to their notes, as on summary pages (§14), then
      the course points that place the paper (§17.16.10). On wide screens
      the layer sits beside the text instead (item 10.3). At the end of the
      section: previous and next again, and the whole contents, folded.
   4. A **contents panel** shows the whole node tree with numbers and our
      titles, marks the nodes that cover or introduce something, and in
      either tab jumps to that node. It takes the place of the site's
      sidebar (item 10.1); our titles appear only here and in the
      breadcrumb. The URL keeps the tab and node
      (`#sections/res-…-pretraining-tasks`), so a section can be linked.
   5. Every view names the source with one short link, for example
      "arXiv, version 2 ↗" (amended 2026-12-04).
   6. When the original cannot be fetched (offline, host down), the page
      shows the contents panel, the Summary and our layer, and a link to
      the original.
5. **Links into the reader.** The Papers page, the Library page of a paper,
   Connections ("Introduced in", "Covered in") and reading courses link to
   the paper page; links to a node open the Sections tab at that node.
6. **Code.** `build/web.py` writes the page and its data (the node tree, our
   layer, the source URLs) as JSON in the page; one script,
   `site/_assets/paper-reader.html`, fetches and splits the original. pdf.js
   is loaded from a pinned version with an integrity hash. Nothing of the
   original passes through the build, so CI and `make check` never fetch
   it.
7. **Checks** (`make check`), as errors: `html` or `pdf` not https or not on
   a listed host; a node without `pages` when they are required; `pages`
   that are not a page or a range `a-b` with `a ≤ b`; page ranges of nodes
   at one level out of paper order; a `reader` entry for an unknown
   edition; a Reading guide heading that is not a node of the paper; a
   Reading guide entry out of node order. As warnings: a paper with a
   reader whose nodes skip a section number at one level (a section may be
   missing).
8. **Build order.**
   1. **Round 5** (code): editions' `html` and `pdf`, `meta/reader-hosts.yml`,
      node `reader`, the anchor rule, the Reading guide section, the page
      with its three tabs, the reader script, the links of item 5, checks
      and tests. Only papers that already have `html` or `pdf` get the new
      tabs, so existing pages change only by the tab bar.
   2. **Round 6** (content): the seven registered papers get `html` and
      `pdf`, the full node tree and, for PDF-only editions, page ranges,
      checked against the PDF in `raw/papers`. Reading guides are written
      only when the owner asks, paper by paper.
   3. **Round 7** (code, no data change): item 10 and the changes to items
      4.3 and 4.4; the note links of item 10.2 written into the page data
      by `build/web.py`; tests; a browser check at the three widths of
      item 10.3 and in both themes, on an HTML and a PDF-only paper.
9. **Out of scope** for now: highlights, annotations and reading progress
   kept as records outside the reader's browser (private records,
   §17.16.9; item 10.6 is not one); hosts other than arXiv; storing or
   caching any copy of a paper; splitting a PDF finer than pages.
10. **Layout** (amended 2026-12-04, approved by the owner). How the paper page is laid
    out; item 4 says what it holds.
    1. **Contents in the sidebar.** On a paper page with a reader, the left
       sidebar shows the contents panel instead of the site navigation,
       with a link at its top that switches back to the site navigation.
       On narrow screens it opens as the site's sidebar drawer does.
    2. **Links to notes.** Every node that introduces or covers something
       shows a row of links under its heading, in both the Sections and
       the Full tab: one per referenced note or block, Introduces first,
       each linking straight to its note or block. A block is labelled as
       on summary pages (kind, number, title); a whole note by its title,
       never by its id. In the contents panel the marker of such a node
       lists the same links on hover or focus.
    3. **Width.** The page uses the full width. The original's text keeps a
       reading width of about 75 characters; figures, tables and display
       formulas may be wider, and scroll sideways when wider than the
       screen. Three widths:
       - wide (1400 px and up): contents | text | our layer, the layer
         staying in view while the text scrolls;
       - medium: contents | text, the layer at the top of the section;
       - narrow (below 768 px): one column, the contents in the drawer.
    4. **Header.** Year, authors, status, then short links: the original,
       the Library entry, and the reading courses that include the paper.
       Introduces, Builds on and Built on by move into the Summary tab.
    5. **Reading aids.** The tab bar and previous / next stay in view on
       scroll. In the Sections tab the left and right arrow keys move to
       the previous and next node. In an HTML original, citation and
       footnote marks open a popover with the entry from the same fetched
       document instead of leaving the page. A placeholder shows while the
       original loads; a failure shows item 4.6's fallback with one short
       message.
    6. **Last position.** The page may remember, in the reader's browser
       only (`localStorage`), the last node opened per paper and offer
       "Continue at 3.3". Nothing is sent anywhere or stored on the site or
       in the repository; it is a convenience of the browser, not a
       reading record (item 9, §17.16.9).
    7. **Themes.** The layout works in the light and the dark theme.
