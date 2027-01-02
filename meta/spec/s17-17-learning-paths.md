### 17.17 Learning paths

Status: approved by the owner and built (checklist 2026-12-22; stages, file
format and page design 2026-12-23; course stages 2026-12-23; methods in Python
and the theory line 2026-12-24). Owner decisions: two paths, algorithms (to
Codeforces 2100) and AI (to undergraduate research), each cut into stages no
larger than one university course, about 144 hours; the owner sets the pace, so
the pages show no schedules, hours or dates; the algorithms path holds MIT 6.006
and 6.046 completely, the classical results proved by the owner, and every stage
runs two lines side by side, Problems and Theory; CSES, LeetCode and Codeforces are mixed in one list;
the owner writes C++ in VS Code and submits on the judge's own site; a problem
solved with help is written again after 7 days. From the AI path's third stage
on, methods are written by hand in Python, and a few core ones also in C++.

#### 17.17.1 What a path is

1. A **path** is a file-level entity: an ordered selection of existing
   content that leads to one goal, cut into **stages**. It owns no text and no
   problems. It only names notes, blocks, courses, resource nodes and practice
   problems (§17.12.7 item 6), and their order.
2. A path is not a course (§13): it sets no scope and gives no numbers. It is
   public and never names a private entity (§17.9).
3. A stage's list is of one of two kinds. A **problem stage** (the algorithms
   path) has two lines: a **problem line**, topics of notes to read and the
   problems that practise them, and a **theory line**, topics of notes to read,
   methods to write in C++, proofs and homework. A **course stage** (the AI
   path) follows courses: each topic is whole notes to read, methods to write by
   hand in Python or C++, written homework and the course's projects.

#### 17.17.2 The files

One file for the whole path, `meta/paths/<slug>.yml` (the id is `path-<slug>`),
and one file per stage that has a list, `meta/paths/<slug>/<stage id>.yml`.
A stage without its own file appears on the overview and in the row of stages,
and is not a link.

```yaml
# meta/paths/algorithms.yml
id: path-algorithms
title: Algorithms
status: confirmed
goal: 2100
courses: [mit6006, mit6046]
stages:
- {id: foundations, title: Foundations, from: 800, to: 1400}
- {id: search-and-number-theory, title: Search and number theory, from: 1200, to: 1500}
```

```yaml
# meta/paths/algorithms/foundations.yml
topics:                               # the problem line
- title: Sorting                      # optional short title; default: the first note's title
  read: [cs/sorting/comparison-sorting]
  problems:
  - res-codeforces-helpful-maths
  - res-cses-distinct-numbers
theory:                               # the theory line
- title: Comparison sorting
  read: [cs/sorting/comparison-sorting, cs/sorting/merge-sort]
  code:
  - {id: merge-sort, title: Merge sort, block: def-merge-sort}
  prove: [thm-merge-sort]
  homework: [prob-mit6046s15-1-q12]
```

```yaml
# meta/paths/ai.yml
id: path-ai
title: AI
status: confirmed
goal: Reproduce a paper
stages:
- {id: classical-machine-learning, title: Classical machine learning, courses: [CS229]}
- {id: language-and-attention, title: Language and attention, courses: [CS224N],
   milestone: Contact a lab}
directions:
- {id: large-language-models, title: Language models, courses: [CS336]}
- {id: control-and-exploration, title: Reinforcement learning, courses: [CS285]}
- {id: vision-and-generation, title: Vision and generation, courses: [CS231n, CS236]}
```

| Key | Required | Meaning |
|---|---|---|
| `id`, `title`, `status` | yes | as for every entity; `status` is `draft` until the owner has approved the stages and lists, then `confirmed` |
| `goal` | yes | the end of the path: a Codeforces rating (algorithms) or the last task (AI) |
| `courses` | no | the course files the theory line covers (algorithms): the course of a theory topic and homework, and the overview's bricks |
| `stages` | yes | the stages in order |
| `stages[].id`, `title` | yes | the id is lowercase words joined by hyphens (no numbers), unique in the path |
| `stages[].from`, `to` | no, both or neither | the stage's Codeforces ratings; in a path with a rating goal, a stage without them comes after the goal |
| `stages[].courses` | no | course numbers shown under the title. Labels, not references: a course need not have a course file |
| `stages[].milestone` | no | what is done once the stage is finished |
| `directions` | no | the branches after the last stage, side by side, of which the owner takes one. Each has an `id`, a `title` and optional `courses`, as a stage has, and its list is a course stage's file |

A problem stage's file has `topics` and `theory`:

| Key | Required | Meaning |
|---|---|---|
| `topics[].read` | yes | the notes the topic practises, in reading order |
| `topics[].title` | no | a short title for the page |
| `topics[].problems` | yes | practice problem ids, in the order to solve them |
| `topics[].optional` | no | those of the `problems` that are not required. They keep their place in the list |
| `theory[].title`, `read` | yes | the topic and its notes, in reading order |
| `theory[].code` | no | as `code` of a course stage |
| `theory[].prove` | no | theorem, proposition, lemma or corollary blocks with a proof, in a note of this topic's `read` |
| `theory[].homework` | no | exercise ids (`prob-…`) of notes of this topic's `read` |

A course stage's file has `topics` only, none with `problems`:

```yaml
# meta/paths/ai/search-games-and-decisions.yml
topics:
- read: [ai/games/game-trees, ai/games/alpha-beta-pruning]
  code:
  - {id: minimax, title: Minimax, block: def-game-recurrences}
  - {id: expectimax, title: Expectimax, block: def-game-recurrences}
  homework: [res-ucb-cs188-fa25-hw-ps3]
  projects:
  - {id: res-ucb-cs188-projects-multiagent, parts: 5}
  optional: [res-stanford-cs221-hw-pacman]
```

| Key | Required | Meaning |
|---|---|---|
| `topics[].title` | no | default: the title of the branch of the first note read |
| `topics[].read` | yes | whole notes, in reading order. A topic that only has a project, whose notes an earlier topic or stage reads, has a `title` and no `read` |
| `topics[].python` | no | the methods to write by hand in Python: `id`, `title`, `block`, as in `code` |
| `topics[].code` | no | the methods to write by hand. `id`: lowercase words and digits joined by hyphens; it names the mark, so it is never changed. `title`: its name on the page. `block`: the block that states the method, in a note of this topic's `read` |
| `topics[].homework` | no | homework nodes of a resource. Their questions are the exercises of public notes that cite the node |
| `topics[].projects` | no | project nodes: `id` and `parts`, the number of questions of the handout. The node needs a `url` |
| `topics[].optional` | no | homework nodes that are not required. Each needs a `url` |

Titles, judges, ratings and links of notes, problems, homework and projects are
never written in a path file: they come from the notes and the resource files.
The remaining problems of a topic of a problem stage are not listed either:
they are the notes' own Practice lists. A course label gets a link when a public
course has that id in lowercase (`CS188` → `cs188`).

#### 17.17.3 Choosing problems and lists

Problem lines:

1. 8 to 10 problems per topic, from easy to hard, from CSES, LeetCode and
   Codeforces. LeetCode's and CSES's places in the order are a judgement;
   Codeforces problems follow their rating.
2. Every problem practises one of the topic's notes (`practises`, any position).
3. Of problems with nearly the same solution only one is chosen; the others
   stay in the note's Practice list.
4. A problem is in a path at most once, in one stage.
5. Within a stage a topic comes after the topics whose notes its own notes
   require.
6. The owner approves a stage's list before it is added (both kinds). An
   optional problem counts towards item 1, and a topic has at least one
   problem that is required.

Course stages:

7. A stage reads every note of the lectures it covers, so that every method
   and every homework question has its note. In reading order a note never
   comes before a note it requires. Maths a stage really uses is listed where
   it is first needed, whether or not the owner knows it (owner decision,
   2026-12-24); other prerequisites outside the stage are not listed.
8. A note, a method, a homework and a project are each in a path at most once.
   A method is listed at most once under `python` and once under `code`; a method
   written in both has the same `id` in both. No two paths share a method id.
9. Optional homework and optional problems never stand in the line of what
   to do next (an optional problem that is due again does, §17.17.4 item 3).

Theory lines:

10. A note, a method, a proof and an exercise are each in a path's theory line at
    most once. A note may also be read in problem topics, of later stages too.
11. Within a stage a note comes after the notes it names in `requires`; this is
    a warning, and only direct prerequisites count.

#### 17.17.4 Marks

Marks are the usual records (§17.9.4). A problem's, a note's and an exercise's
mark is its usual mark, so the path, the Practice page and the note agree.

In a problem line:

| On the path | Mark | Set by |
|---|---|---|
| Not started (ring) | new | |
| Solved alone (disc with a tick) | learned | Alone |
| Needed help (half disc) | reviewing | With help |
| Due again | reviewing, marked at least 7 days ago | time |
| Solved again (diamond with a tick) | mastered | Alone on a due problem |

1. "Solved again" comes only from a due problem: With help and then Alone at
   once is just "learned".
2. The same button again, on a later visit too, never takes a mark back. Only
   Undo does, during the visit. Because sync keeps the newer mark (§17.9.4),
   an undone mark gets a new time; the browser keeps the old time as `since`,
   and the 7 days count from it.
3. Due problems come first, at most two in the line, and a due problem hides
   its topic and note until it is marked. Later puts a due problem off for the
   visit. An optional problem that needed help comes back like any other.
4. The site cannot see the owner's code. Every mark is the owner's own word.

In a course stage and a theory line an item is done or not, and Done sets
Learned:

| Item | Mark | Done when |
|---|---|---|
| Read | the note's own | it is marked |
| Prove | the block's own (§17.9) | it is marked |
| In Python | `py:<method id>` | it is marked |
| In C++ | `cpp:<code id>` | it is marked |
| Homework | those of its exercises; Done sets the ones not set (theory line: the one exercise) | all are marked |
| Project | one for each question, `<node id>:<n>` | all are marked (the project has no mark of its own) |
| Optional homework | the node id | it is marked |

5. No entity id contains a colon, so `py:`, `cpp:` and `:<n>` marks clash with no
   other mark.
6. A mark that no other page shows (method, project question, optional
   homework) is taken off by pressing its button again, since there is nowhere
   else to change it. Other marks are never taken back by a second press
   (item 2).
7. A note, block or exercise listed in both lines or in two stages has one mark,
   done everywhere at once.

#### 17.17.5 The pages

1. `build/web.py` writes `site/paths/index.qmd` (the overview of all paths) and
   `site/paths/<slug>/<stage id>.qmd` for every stage with a file. The navbar
   entry "Paths" opens the overview; the old address of a path,
   `paths/<slug>.html`, redirects to its first stage with a file.
2. **Overview**: at the top one block per path, which the home page shows too
   (§13): the path, the topic with its marks, and the thing to do now (a
   problem: Open, Alone, With help; an item of a course stage: Open, which goes
   to the stage page, and Done), then the algorithms stages as rising steps to
   the goal and the AI stages as one line with its milestone and its
   directions. Once the stages are done, the block goes on with the directions
   that have a mark; while none has one, it links to all of them. The algorithms
   block has one more line, the next theory item,
   which opens its stage with Theory shown. Under the steps a row of bricks for
   each of the path's `courses`: one brick per note the course covers as a whole,
   in lecture order, filled when the note and the proofs listed for it are
   marked. A block with no list behind it has no mark buttons; it links to the
   course page, if there is one.
3. **Problem stage**: the row of stages; on the left two cards, always both
   there, neither waiting for the other; on the right a switch Problems |
   Theory over one list at a time (tabs; the last choice is kept on the device).
   - The problem card: the one problem to do now (Open, Alone, With help), due
     ones first, and Read first, the first note of its topic not done. A due
     problem does not say its topic.
   - The theory card: the first item not done, in the order of the list (within
     a topic: Read, In C++, Prove, Homework), with Open and Done.
   - A card whose line has nothing left in this stage goes on with the first
     item of a later stage, named under the title; else it says nothing is left.
   - Problem topics hold Read (each note with its mark) and Problems (mark, title
     that opens the judge's page in a new tab, judge, difficulty). An optional
     problem has a dashed ring and the word "optional"; it has no brick on the
     overview.
   - Theory topics hold Read, In C++, Prove and Homework (a group without items
     is not shown). A closed topic shows a ring for each item and its course,
     that of the path's courses holding most of its notes. A homework row shows
     the course that set it, or CLRS.
   - A Prove item is named by its block. It opens the note at the block with the
     proof folded and a button that shows it; opened any other way the note is
     unchanged.
   - On a narrow screen the labels stand above their rows, and the thing to do
     now of the line shown also stays at the bottom.
4. **Course stage** (a direction's page is one too): the row of stages, the
   directions at its end by name; on the left the one item to do now
   (Read, Open the note or Open; Done; then the next three), on the right
   every topic, all open, with its groups Read, In Python, In C++, Homework and
   Project (a group without items is not shown). A method opens its note at the
   block, homework opens a note at its first question not done, optional homework
   and projects open the official page in a new tab. A project has one numbered
   button for each question.
5. A note opens over the page, whole; Back or Esc returns to the same place.
   Keys: Enter open, A alone and H with help (problems), D done (course and
   theory items), Z undo, j and k move in the list shown. The page works without
   scripts as lists with links (both lines).
6. No figures beside topics, no legend, percentages, hours, dates or
   explanatory text, no code editor, no timer.
7. On a phone every button and every link of a list is at least 44 px high.

#### 17.17.6 Checks

`make check` reports an error when a file has an unknown key, a stage file has
no stage or direction (or a path folder no path file), a direction has problems
or a theory line, an id does not resolve or is private, a
path's `courses` entry is no public course, a listed node is not a practice
problem, a rule of §17.17.3 items 2, 4, 5, 7, 8 or 10 is broken, a topic's
`optional` names something that is not one of its `problems` or names them all,
a method's or a proof's block is in no note its topic reads, a `prove` block is
no theorem, proposition, lemma or corollary or has no proof, a theory homework
is no exercise of a note its topic reads, a homework node is cited by no public
exercise, or a project or an optional homework has no `url`; and a warning when
a topic of a problem line has fewer than 8 or more than 10 problems, or item 11
is broken. `build/move_note.py` rewrites the note ids in the stage files when a
note moves.
