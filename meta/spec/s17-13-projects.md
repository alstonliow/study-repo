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
