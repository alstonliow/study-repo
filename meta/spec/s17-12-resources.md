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
   papers, course notes, homework, ...): a row per resource with the numbers of
   its topics and citations, narrowed by one kind (at the left), one field and
   a search box; a resource page's hierarchy is a tree whose nodes can
   be folded (amended 2026-12-04 and 2026-12-29).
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
     2900–3000: 6; none from 3100; raised for the hard bands by owner
     decision, 2026-12-01) by the same API ranking over rated Div.1/Div.2/Educational/Global
     round problems, without a curated list; each problem then gets the notes
     it practises, and ideas with no fitting note are skipped, not forced. (d) Beginner fill
     (owner decision, 2026-12-22, replacing "none below 1200"): problems rated 800–1100 for
     the first topics of the algorithms path, 2–4 per topic, chosen by rule (4) and approved
     by the owner as in rule (6); rules (1) and (3) do not apply. USACO (usaco.org) is `unrated: true`, with one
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
     That page filters by judge (one at a time), list and the reader's own
     marks; a judge's own scale appears once that judge is chosen.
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
     website also has one page with all of them (amended 2026-12-29): the
     branches, grouped by part, at the left, and the problems of the chosen
     one at the right; with few problems left under a filter all their
     branches are shown. Each problem has the same progress mark as an
     exercise (New, Learned, Reviewing, Mastered), stored under the node id;
     the Practice page sets it as the learning paths do (§17.17.4), with
     Alone and With help.
7. **Recordings of lectures** (owner decision, 2026-12-28). A node may name the
   recording of the lecture it stands for. The first four courses are MIT
   18.06, 18.02, 6.006 and 6.046; any other host works the same way:

   ```yaml
   - id: res-mit-6006-lectures-sorting
     kind: lecture
     title: Sorting
     at: {2020-spring: '3'}
     video:
       page: https://ocw.mit.edu/courses/.../resources/lecture-3-sets-and-sorting/
       youtube: oS9aPzUNG-s
     covers: [cs/sorting/merge-sort]
     starts:
       cs/sorting/merge-sort: 2487            # whole seconds (41:27)
     frames:
       cs/sorting/merge-sort: 2667            # the picture in the preview (44:27)
   ```

   - `video` has `page` (the lecture's own page), `youtube` (the id of the
     video), or both. An OCW page must be the page of one lecture, and the
     number in its address must be the node's locator.
   - `starts` says at which second the recording begins to teach a note or block
     this node `covers`. It needs `video.youtube`, because the seconds belong to
     that one recording: a recording is never exchanged while `starts` is there.
     Seconds, not `41:27`, which YAML reads as a number of its own.
   - `frames` (owner decision, 2026-12-28) says which second the picture in the
     note's preview is taken from. It is chosen by looking at the picture, never
     derived from `starts`: the board is filled minutes after the talk starts,
     so a picture at the start still shows the topic before. The pictures are
     `resources/frames/<node id>-<second>.jpg`, at most 640 pixels wide, taken
     from the video file MIT publishes itself (CC BY-NC-SA 4.0, NOTICES.md),
     not from YouTube. `make check` reports a missing and an unused picture.
     Without `frames` a recording is shown by its name only.
   - A recording is given once, on one node; never on a `problem` node or on
     the resource itself. It is not the node's `url`.
   - A note is linked to a recording only through `covers` (§17.12.4), checked
     against what the lecture really teaches, never through `sources`.
   - **Preview at the top of a note:** the picture beside the title; on a phone,
     and while it plays, under the prerequisites at full width. A click plays the
     recording in the page from its second (youtube-nocookie, loaded only on that
     click; nothing is asked of another site before it). The lecture's name under
     the picture opens YouTube at the same second. With several lectures there is
     one picture and the names choose it; those that teach the whole note come
     first. Without scripts, or without a network, all of it is plain links.
     Notes without a recording show nothing. Such a lecture is not named again
     under Connections. The minute is in the link's title only, because beside a
     play button it reads as the length. Nothing of this is printed.
   - **Course page:** when a course's chapters are its lectures, the recordings
     are named under each chapter's heading and open `page`; a lecture without a
     chapter there goes with the chapter before it. The Library has the same link
     on the lecture's row.
   - Of the recordings only addresses, ids, seconds and these pictures are
     stored. Captions and transcripts are read outside the repository to find
     the seconds and are never copied.
   - `build/videos.py` does the work: `add` fills `video` from the course's video
     gallery, matching by lecture number; `captions` fetches what is to be read;
     `cover` writes the table the owner has reviewed; `frames` fetches the
     pictures; `gaps` lists notes that cite a lecture without being covered by
     it; `check` asks the sites whether the recordings are still there. It needs
     the network, so it is not part of `make check` or CI.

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
