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

Branch, part and course pages list notes in one way (2026-12-22): the reader's
state, number, title, number of exercises (in the course's scope on a course
page) and, on a course page, the course's own section numbers; a branch and a
course chapter end with their summary. A chapter is one section of the page
(2026-12-29): at the left its name, what it is about, the share of its notes
that is studied once one is, and on part and branch pages the first drawing of
its notes that is small enough, a link to that note; at the right its notes.
At the top a button opens the first note of the page not studied yet, beside
the progress over all of them; no other counts are given. These pages have one
wide column; their contents open from the bar. Course
pages, chapter summaries and Library resources have breadcrumbs (Courses,
course, chapter), and a chapter summary links to the previous and next one.

The home page is a study desk (owner decisions, 2026-12-22 and 2026-12-29). At
the left: the note opened last ("Continue"); one card per learning path with
the thing to do now, the same card as on the overview of the paths (§17.17.5
item 2); and at most three marked items that are due again ("Review",
§17.9.4), with the number of all that are due. A card with nothing to show is
left out. At the right the parts are drawn as a graph: a part stands under the
parts it builds on, with a line for each direct prerequisite (at least two
notes that need the other part; lines implied by others are left out). A part
with marked notes is filled and has a ring for their share, a part that
follows from one is drawn full, the others are pale; the parts of the cards
at the left have a halo. The graph is not shown on phones. Below stands the
reader's activity, then the parts by field, each a link to its page, with the
same share. The chapters are
in the drawer behind Topics, and the courses have their own page,
`courses/index.html`, by field and by code inside a field: a row per course
with its code, its name, the number of its notes and the share studied.

The activity on the home page (owner decision, 2026-12-29; before, it ended the
overview of the paths) is a heatmap of the last 53 weeks: one square per day,
shaded by the number of progress marks changed that day, with a filter by state,
streaks and, beside it, the marks of a chosen day, notes and exercises listed
apart, each exercise by its label in topic numbering and its note's title. It is
drawn in the browser from the local change log of §17.9.4 and is never stored in
the repository.

The Map (`map.html`) is the graph of the home page, with the same places and the
same lines, on a canvas that pans and zooms (2026-12-29). A part that is chosen
lights what it builds on and what builds on it, and opens a column with its
page, its chapters and their notes, and the notes to read first; a part set as
the goal keeps the way to it lit; the chapters of a part have their own graph.
On phones and on paper the Map is a list of the parts by field.
