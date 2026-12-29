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
        covers: [def-masked-language-modeling]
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
      either tab jumps to that node. It stands at the left of the view
      (item 10.1); our titles appear only here and in the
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
10. **Layout** (amended 2026-12-04, approved by the owner; items 1 and 3
    amended 2026-12-29 with the site's redesign). How the paper page is laid
    out; item 4 says what it holds.
    1. **Contents at the left.** On a paper page with a reader, the contents
       panel is the left column of the view and stays while the text
       scrolls. On narrow screens a button in the top bar opens it, as it
       opens the contents of a note. The site navigation is in the drawer
       behind Topics, as on every page.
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
       - narrow (below 992 px): one column, the contents behind the button
         in the top bar.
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
