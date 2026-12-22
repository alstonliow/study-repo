### 17.17 Learning paths

Status: approved by the owner and built (2026-12-22). Owner decisions: the algorithms path is a checklist; CSES,
LeetCode and Codeforces are mixed in one list; the owner writes C++ in VS Code
and submits on the judge's own site; a problem solved with help is written
again after 7 days.

#### 17.17.1 What a path is

1. A **path** is a file-level entity: an ordered selection of existing
   content that leads to one goal. It owns no text and no problems. It only
   names notes and practice problems (§17.12.7 item 6) and their order.
2. A path is not a course (§13): it sets no scope and gives no numbers. It is
   public and never names a private entity (§17.9).
3. This section describes the checklist form, used by the algorithms path.
   The AI path reads whole notes and needs its own keys; they are added here,
   with approval, when that path is built.

#### 17.17.2 The file

One file per path, `meta/paths/<slug>.yml`; the id is `path-<slug>`.

```yaml
id: path-algorithms
title: Algorithms
status: draft
topics:
- note: cs/sorting/comparison-sorting
  title: Sorting                      # optional short title; default: the note's title
  problems:
  - res-codeforces-helpful-maths
  - res-cses-distinct-numbers
```

| Key | Required | Meaning |
|---|---|---|
| `id`, `title`, `status` | yes | as for every entity; `status` is `draft` until the owner has approved the list, then `confirmed` |
| `topics` | yes | topics in learning order |
| `topics[].note` | yes | the one note the topic practises |
| `topics[].title` | no | a short title for the checklist |
| `topics[].problems` | yes | practice problem ids, in the order to solve them |

Titles, judges, ratings and links are never written in the path file: they come
from the resource files. The remaining problems of a topic are not listed
either: they are the note's own Practice list.

#### 17.17.3 Choosing problems

1. 8 to 10 problems per topic, from easy to hard, from CSES, LeetCode and
   Codeforces. LeetCode's and CSES's places in the order are a judgement;
   Codeforces problems follow their rating.
2. Every problem practises the topic's note (`practises`, any position).
3. Of problems with nearly the same solution only one is chosen; the others
   stay in the note's Practice list.
4. A problem is in a path at most once.
5. A topic comes after the topics whose notes its own note requires.
6. The owner approves the list before `status` leaves `draft`.

#### 17.17.4 Marks

A path adds no new kind of record. A row shows and sets the problem's usual
mark (§17.9.4), so the checklist, the Practice page and the note agree.

| On the checklist | Mark | Set by |
|---|---|---|
| ☐ open | new | |
| ☑ solved alone | learned | one click |
| ↻ solved with help, or given up | reviewing | one click |
| ↻ due | reviewing, set at least 7 days ago | time |
| ☑ written again from an empty file | mastered | one click on a due row |

The site cannot see the owner's code. Every mark is the owner's own word.

#### 17.17.5 The page

1. `site/paths/<slug>.qmd` is generated from the file. It has no site sidebar
   and one column that reads well at half a screen's width.
2. Order on the page: the rows that are due, then the topics, each with its
   count of done problems. The first open row is marked as the next one.
3. A row holds the mark, the title (opens the judge's page in a new tab), the
   judge, and the judge's own difficulty where it has one.
   Two buttons set the mark: a box (solved alone) and arrows (solved with
   help, or given up). The same button again takes the change back.
4. Each topic can open its whole note, or the note's Practice list, over the
   checklist; Back or Esc returns to the same row. Notes are shown whole,
   never in pieces.
5. The page has no code editor, no timer and no explanatory text.

#### 17.17.6 Checks

`make check` reports an error when an id does not resolve, a listed node is not
a practice problem, a rule of §17.17.3 items 2, 4 or 5 is broken, or a private
id appears; and a warning when a topic has fewer than 8 or more than 10
problems. `build/move_note.py` rewrites `note` when a note moves.
