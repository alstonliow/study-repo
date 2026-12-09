# Working on the notes

How the repository is organised, how to add content, and how to build it.
The full conventions are in [`SPEC.md`](SPEC.md); this guide is the practical
summary. For what the project is, see the [README](../README.md).

## How the notes are organised

- Each knowledge point is one folder under `notes/`, e.g.
  `notes/math/combinatorics/foundations/derangements/`:
  - `note.md` – definitions, theorems, proofs, examples
  - `exercise.md` – problems
  - `solution.md` – solutions, paired with problems by id
- Notes are Markdown with YAML front matter and Pandoc fenced divs
  (`::: {#thm-… .theorem}`).
- Sources (courses, textbooks) are metadata, not folders. `sources`/`source`
  only record where content came from.
- Which course needs which content is defined in one file per course,
  `meta/courses/<id>.yml`: the course outline, and for each outline point the
  notes (or single blocks) it covers. Blocks outside a course's scope are folded
  on the website when that course is selected in the course filter.

The full conventions are in [`meta/SPEC.md`](SPEC.md). The topic tree is in
[`meta/taxonomy.md`](taxonomy.md) and the notation in
[`meta/notation.md`](notation.md).

## Adding content

### A solution

Every problem already has a stub in the `solution.md` of its folder:

```markdown
::: {.solution for="prob-proofs-11"}
<!-- TODO: solution -->
:::
```

Replace the TODO line with the solution. Write proofs as numbered steps. Empty
stubs are not shown on the website, and `make check` lists them as warnings.

### A problem

Add it to the folder's `exercise.md`, and add a matching stub to `solution.md`:

```markdown
::: {.problem #prob-proofs-20 origin="self" source=""}
<!-- TODO: source -->
Problem statement, copied verbatim.
:::
```

- The id is unique across the repository. Continue the folder's numbering.
- `origin` is `self` (written by me) or `external` (from a textbook or course).
- `source` is a source key, e.g. `fit1058-cn-8.10-q5`. If it is unknown, leave
  it empty and add a TODO comment. It records provenance only; the problem is
  in a course's scope when its note is (see "A course" below).
- `level="easy|medium|hard"` and `tags="a,b"` are optional.

### A knowledge point

1. Create a folder under an existing branch (see `meta/taxonomy.md`), with a
   lowercase hyphenated name, e.g. `notes/math/discrete/counting/stars-and-bars/`,
   and add the folder name to that branch's `notes:` list in
   `meta/taxonomy.yml`, at the place where it should appear.
2. Write `note.md`:

   ```markdown
   ---
   title: Stars and Bars
   sources: [fit1058-cn-8.6]                         # [] plus a TODO if unknown
   requires: [math/discrete/counting/combinations]   # ids, may be empty
   status: draft
   ---

   ::: {#def-xxx .definition name="..."}
   ...
   :::

   ::: {#thm-xxx .theorem name="..."}
   ...
   :::

   ::: {.proof}
   1. ...

   2. ...
   :::
   ```

   Every block except a proof needs an id: `def-`, `thm-`, `prp-`, `lem-`,
   `cor-`, `exm-`, `fig-`, and `rmk-` for remarks (`rmk-<folder>-<n>`),
   `clm-` for claims. Ids never change once given. A proof belongs to the
   block before it.

3. Optionally add `example.md`, `exercise.md` and `solution.md`.
4. Refer to blocks with `@thm-xxx` and to knowledge points with
   `@sec-` plus the id with `/` replaced by `-`.
5. Keep it to about 30–150 lines. Split above 200 lines.

### A figure

Draw with TikZ in a ```` ```{=latex} ```` block, using only the shared styles
and colours (`graph`, `hl`, `lbl`, `bold`, `box`, `primary`, `accentLight`, …
listed in `meta/SPEC.md` §5). Do not write raw colours (`defc!30`), line
widths, font sizes or node sizes; `make check` warns if you do, and changing
a style in `build/make_site.py` restyles every figure. To give it a number and a caption, wrap it in a `fig-` div
with the caption as the last paragraph, then refer to it as `@fig-trees-1`:

````markdown
::: {#fig-trees-1}

```{=latex}
\begin{tikzpicture}[dotgraph]
  \node (a) at (0,0) {}; \node (b) at (1,0) {};
  \draw (a) -- (b);
\end{tikzpicture}
```

A tree

:::
````

The website numbers pages automatically. Within a branch, pages are ordered by
their first source key.

### Visualising a course

Static figures first (website and PDF), then interactive widgets (website only).

1. **Choose.** In each note pick 1–3 places where seeing the process helps
   most: key steps of an algorithm, how a data structure changes, a DP table.
2. **Simulate.** Run the algorithm in a short script on the note's own example
   and record the state after each step, so every number in a figure is computed,
   not typed by hand.
3. **Generate.** Turn the states into TikZ with the shared styles only, as a
   `fig-<folder>-<n>` div with a one-sentence caption (see "A figure"); round
   coordinates to two decimals.
4. **Preview and place.** Compile each figure on its own (the preamble is in
   `build/tikz.py`), fix overlaps, then insert it after the block it illustrates.
5. **Widgets.** For figures that read better step by step, register a widget in
   `site/_assets/widgets.html` under the figure's id: a function from the inputs
   to a list of frames (picture plus one sentence). Reuse the existing drawing
   helpers (cells, trees, graphs, tables); let the reader enter their own input
   where it makes sense. Every widget needs its static figure (`meta/SPEC.md` §5).
6. **Verify.** Run `make check` (it also reports widgets attached to unknown
   figures), `make test` and `make site`; look at a few PDF pages; in the browser,
   step every widget to the end and try a bad input and the Example button.

### A course

Add `meta/courses/<id>.yml` (format in `meta/SPEC.md` §13; see
`meta/courses/fit1058.yml`). List the course's chapters and outline points, and
for each point the note ids (or single block ids) it covers. Put blocks inside a
covered note that the course does not need under `exclude`. Keep
`status: draft` until the mapping has been reviewed. A new note that a course
needs must be added to that course's file; `make check` lists notes drawn from a
course's material that its file does not cover.

### Moving or renaming notes

Never move note folders by hand. Use

```bash
python3 build/move_note.py math/discrete/counting/stars-and-bars math/discrete/counting/multisets
```

It works for a single note or a whole folder (`math/discrete/graph`), updates
every reference, `requires`, the course files and `meta/taxonomy.yml`, and
records the old id under `aliases`, so old links redirect and progress marks
follow. Add `--dry-run` to see what it would change.

### Prerequisites, summaries and PDFs

- `requires` in a note's YAML lists its **direct** prerequisites only (see
  `meta/SPEC.md` §4); the website draws every prerequisite graph from it, and
  `make check` rejects cycles.
- Other relationships (`uses`, `generalizes`, `equivalent`, `related`; the
  list is `meta/relations.yml`) are written once, at their source: in a note's
  YAML as `relations: {uses: [<note id>]}`, or on a block as
  `::: {#thm-x .theorem uses="def-a def-b"}`. Never write the reverse ("used
  by"): each page's **Connections** section shows both directions, plus every
  `@` reference from other pages ("Referenced by"). See `meta/SPEC.md` §17.
- Resources (books, course notes) are YAML files in `resources/` (SPEC §17.12).
  To record that a section teaches a topic, add `covers: [<note or block id>]`
  to that node in the resource file (a resource without chapters or sections
  puts `covers` at its top level). Only add real teaching coverage ("to study
  B, read A"), not mentions. Cite a section in text with `@res-<node id>`. The
  website's **Library** shows each resource's sections with what they cover
  and what cites them.
- Synthesis problems for a branch go in `notes/<branch>/review/exercise.md` and
  `solution.md`; they appear at the end of the branch's summary page.
- Summary pages (one per branch, one per course chapter) are generated.
- PDFs: nothing builds them automatically. On the website, the **PDF** page lets
  you tick what to print and save it as a PDF from the browser, or copy a
  command that builds a LaTeX PDF (or, with `--tex`, its LaTeX source) locally:

  ```bash
  python3 build/make_pdf.py --help           # every option
  python3 build/make_pdf.py --scope course:fit1058 --extra omit --solutions separate --layout document --style plain
  ```

### Before committing

```bash
make check   # must report 0 errors; warnings are open TODOs
make test    # only needed after changing build/ or site/ scripts
make site    # optional local preview
```

## Search

The search box (navbar button, `/`, `s`, Ctrl/Cmd-K) is `site/_assets/search.html`, not Quarto's. It
matches typo-tolerantly over the sources listed in `site/search/manifest.json` (titles of notes, named
blocks, branches, pages and courses, written by `build/search_index.py`) and falls back to Quarto's
`search.json` for text. A new kind of searchable thing is one source function in `SOURCES` there.
It also finds exercises, papers and online practice problems (a practice problem opens on its judge).
Filters narrow it: `kind:thm`, `course:6.046`, `part:prob`, `origin:external`, `status:draft`,
`judge:cses`, `list:hot100` (or a start of the facet's name,
`k:thm c:6.046`: the first facet in that order). A finished filter becomes a chip under the input;
filters alone list everything that passes them.
Relationships filter too, one facet per type in `meta/relations.yml` and per inverse, plus
`@`-references: `uses:bayes`, `used-by:thm-bayes-theorem`, `requires:`, `references:`, ...
Math symbols typed as characters match their TeX names (`σ-algebra` finds `$\sigma$-algebra`).

## Progress tracking

Every knowledge point and exercise on the website has a mark:
**New → Learned → Reviewing → Mastered**, shown as three steps: tap a step to
set that state, tap the top filled step to go back one. Branch pages and the
home page show the totals.

Marks are saved in the browser. To sync them across devices, choose
"Sync progress" at the bottom of the sidebar and enter the sync key once per
browser. Sync uses a Cloudflare Worker with a D1 database, in `sync/`; how to
set it up is in [`sync/README.md`](../sync/README.md).

## Repository layout

| Path | Contents |
|---|---|
| `notes/` | The notes: one folder per knowledge point, `<field>/<area>/<branch>/<note>/` with `note.md` and optional `example.md`, `exercise.md`, `solution.md` |
| `meta/` | Specification (`SPEC.md`), taxonomy (`taxonomy.yml`, the list of parts, branches and notes; `taxonomy.md`, its rules and history), notation, course files (`courses/`), relationship types (`relations.yml`), numbering formats (`numbering.yml`), parked ideas (`ideas.md`) |
| `resources/` | One YAML file per resource (book, course notes, ...): its chapters and sections as nodes, editions, and the format of its source keys (`meta/SPEC.md` §17.12) |
| `build/` | `model.py` (the one parser), registries (`kinds.py`, `sources.py`), `outline.py` and `numbering.py`, `refs.py`, `filters.py`, `transforms.py`; site (`make_site.py`, `web.py`, `summaries.py`, `graphs.py`, `tikz.py`), PDF (`make_pdf.py`, `book.py`), shared figure styles (`figures.tex`), checks (`check.py`), `move_note.py` |
| `site/` | Quarto website: `_quarto.yml` and `_assets/` (themes, styles, page scripts, Lua filter, favicon) are hand-written; everything else there is generated and not committed |
| `sync/` | Cloudflare Worker and D1 migration for syncing progress marks (`sync/README.md`) |
| `tests/` | Tests of the build scripts on a small fixture (`make test`) |
| `.github/workflows/` | Publishes the website on every push to `main` (pages rendered in parallel shards by `build/site_shards.py`; pushes that touch only the README, guides or licences are skipped) |

Local only, never committed: `raw/` (reference material: course notes and solutions, one folder per course under `raw/<field>/<group>/` (field `math`, `cs` or `ai`; group a subject such as `probability`), textbooks in `raw/textbooks/<field>/<group>/`, papers in `raw/papers/<field>/<group>/`), `out/` (PDFs and LaTeX sources you build), `private/` (the private store).

## Building

Requirements: Python 3 with PyYAML, [Quarto](https://quarto.org), a TeX
distribution (`pdflatex`) and `pdftocairo` (Poppler) for the diagrams.

```bash
make check     # validate notes (ids, references, YAML, problem/solution pairs)
make site      # generate and render the website into site/_site/
make preview   # live local preview
make test      # type checks and tests of the build scripts
make clean-site  # remove the generated website files
```

