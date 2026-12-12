# Course integration pipeline — proposal (2026-12-13, DRAFT for owner review)

Status: PARKED (owner, 2026-12-13: no new courses for now; the current phase is improving content). Revisit when course integration resumes; §5 (course report) and P1 (consolidate and test the scripts) are useful for content work too.

Proposal only. Nothing below is implemented; no SPEC section, YAML field or
script has changed. Decisions the owner must take are collected in §7.

## 1. Why

Course integration has run 30+ times (`meta/courses/` holds 55 course files). Each run
re-derives the same steps in a fresh session, and the costly parts are not the notes
themselves but the scaffolding, hand-over and re-checking around them.

Evidence from the last integrations (cs255, camia-groups, dewolf-qc ×3, camib-grm,
cs285, cmu36705, cs236, cs228, mit1804 ×3, mit18225 ×3):

| Finding | Where it shows |
|---|---|
| Sessions rebuild tools the skill already has, with slight variations | 18.225 wrote `toc.txt` + `gen.py` (≈ `gen_yaml.py`), `addex.py` (≈ `add_problem.py` without solutions), `reg.py` (≈ `new_note.py` taxonomy step) |
| The skill contradicts the current owner rules, so every brief must override it | skill says 1–5 figures, widgets, draft solutions, recitations; cheap mode (token-saving-plan) says 1–2 figures, no widgets, solutions deferred, lecture notes only; skill still mentions `rmk` in places |
| The skill never mentions `build/new_note.py` | taxonomy entries added by hand or by private scripts |
| Two copies of skill and scripts drift | `.claude/skills/integrate-course` vs `.agents/skills/integrate-course` (different text; Codex copy points to `.Codex/…`, still allows `rmk`) |
| Scripts have no tests and resolve the repo by `parents[4]` | none of the 10 scripts is in `make test` |
| `add_problem.py` requires a solution, cheap mode has none | every cheap course hand-rolls a statement-only writer |
| Hand-over is free text in side-session folders; working caches live in `$TMPDIR` and vanish | mit1804 and mit18225 hand-overs re-explain spec location, ids to reuse, pending problems, "text cache may vanish" |
| `gen_yaml.py --force` resets hand edits | 18.650 resource header had to be redone |
| Global `make check` noise hides course-level problems | 1263 warnings today, 1106 of them "has no solution" |
| Scope excludes and the taxonomy.md sources/history rows are done by hand at the end and sometimes forgotten | "Final session: taxonomy.md, scope_excludes, verify" in every hand-over |
| The lecture→note mapping is done by grepping a whole-repo index | the largest single reading cost before any note is written |

Conclusion: the judgement work (which notes are missing, writing them, placing a
problem) is irreducible; everything around it can become a deterministic, tested,
resumable pipeline whose state lives in one file per course.

## 2. Design principles

1. **One state file per integration** (the "course spec"): the mapping table that
   `gen_yaml.py` already reads, extended with mode, problem placement and skip reasons.
   Every generated artefact (resources, course outline, taxonomy entries, note stubs,
   exercises, excludes, report) is a pure function of the spec plus `notes/`.
   Re-running a stage is safe; a new session resumes from the spec, not from prose.
2. **Shared files are written only by the pipeline.** `meta/taxonomy/*.yml`,
   `meta/courses/<id>.yml`, `resources/*.yml` and other courses' `exclude:` lists are
   written by stage scripts run by the coordinator. Writer sessions touch only their own
   note folders. This is what makes parallel sessions conflict-free.
3. **Scripts build on `build/model.py`** (the only parser), live under `build/`, and are
   covered by `make test` with a fixture course.
4. **Modes, not overrides.** `mode: cheap | full` in the spec decides figures per note,
   solutions, recitations and widgets; the skill and briefs stop restating it.
5. **Gates are course-scoped.** A course report checks only what this integration
   touched and diffs warnings against a baseline, so a new problem is never lost in the
   1263 existing warnings.

## 3. The pipeline

Command family: `python3 build/course.py <stage> <course>` (one entry point, stages as
subcommands; names provisional). The spec lives at `meta/integrations/<course>.txt`
(decision D2).

| # | Stage | Command | Kind | Output |
|---|---|---|---|---|
| 0 | Fetch | `course.py fetch <course> --ocw slug` / `--url …` | mechanical; **owner runs** the printed command (raw/ is theirs) | files in `raw/<field>/<group>/<COURSE>/<term>/` |
| 1 | Inventory | `course.py inventory <course>` | mechanical | `$cache/inventory.json`: every file classified lecture / recitation / pset / solution / exam / slides / other by name + first page; pages; headings; problem count per pset; exams, slides and solutions flagged **excluded** by rule |
| 2 | Candidates | `course.py candidates <course>` | mechanical | spec skeleton: one `L n \| title` line per lecture with its headings, each followed by the top-3 existing note / block ids from a lexical search over titles, block names and `index.py` (reuse `build/search_index.py` tokenisation), marked `?` |
| 3 | Map | — | **judgement** (main writer model) | the model edits the spec: confirms or replaces each `?`, writes `NEW <id> after <slug> requires …` lines, marks skips with a reason; new branch / part lines are flagged for the owner |
| 4 | Scaffold | `course.py scaffold <course>` | mechanical | resources + course outline + taxonomy entries (existing `gen_yaml.py` logic, now merging instead of overwriting hand edits), one stub per `NEW` via `new_note.py` (front matter, sources, requires), and **work packets** (below) |
| 5 | Write notes | — | **judgement**, parallel | note.md / example.md per packet |
| 6 | Problems split | `course.py problems <course>` | mechanical | `$spec-dir/<course>.problems.yml`: every pset problem with set, q, verbatim statement, flags (`textbook-reading`, `figure`, `garbled-math`, `repeats`), page number; candidate notes by lexical match against the packet notes |
| 7 | Problems place | — | **judgement**, cheap model | per problem: `note:` and fixed maths (page image only for `garbled-math`); `skip: <reason>` |
| 8 | Problems write | `course.py add-problems <course>` | mechanical | exercise.md blocks (`origin="external"`, source keys), solution.md stubs only in `full` mode; idempotent by id |
| 9 | Scope | `course.py scope <course> --write` | mechanical | `exclude:` entries with a comment line in this and other course files (today's `scope_excludes.py`, writing instead of printing) |
| 10 | Gates | `course.py report <course>` + `verify.py` | mechanical | course report (§5); scoped quarto renders |
| 11 | Record | `course.py record <course>` | mechanical | taxonomy.md sources/history rows, changed-file list, a draft memory line, ONE commit message proposal |

### Work packets (stage 4 output)

One small file per new note (or per group of ≤5 notes in one branch), e.g.
`$cache/packets/<branch-slug>.md`, containing:
- the note ids to write, their title, `requires`, `sources` (already in the stubs);
- the exact source excerpt locations (`<txt file>:<line range>`, page numbers) — the
  writer runs `sed -n` on them, never the whole lecture;
- existing ids to reuse and link (from the spec's confirmed mappings);
- the mode's style budget (≈100 lines, figures N, no remark blocks, motivation from the
  source, proof steps) and the commands to verify (`make check`, `course.py report
  <course> --notes <ids>`).

A packet is a complete brief: a fresh Sonnet session needs nothing else, which removes
the hand-over notes. Packet files for cross-session work live in the shared notes folder
or in a durable cache (D2), not in `$TMPDIR`.

## 4. Judgement vs mechanical; who runs what

| Work | Kind | Model (per owner's cheapest-model rule) |
|---|---|---|
| Fetch, inventory, candidates, scaffold, problem split, add-problems, scope, report, record | scripts | none (Haiku only to run them if a session is needed at all) |
| Mapping (stage 3): gaps, branch placement, requires | judgement, needs taxonomy sense | coordinator: Sonnet (Opus only when a new part/field is proposed) |
| Writing notes and examples (stage 5) | judgement, the quality core | Sonnet, one session per packet group, in parallel |
| Problem placement and garbled-maths repair (stage 7) | light judgement | Haiku, batched per problem set |
| Draft solutions (only `full` mode or later review rounds) | judgement | Sonnet; checked by a Python computation where numeric |
| Figures (1–2 per note in cheap mode) | judgement + `figtools.py` | the note's writer session |
| Merge proposals (best-version rule) | judgement, owner approves | coordinator lists them from report §5 "overlaps" |

### Parallel layout of one course

```
coordinator (Sonnet)          stages 1–4, 6, 9–11, owner questions, final report
  ├─ writer A (Sonnet)         packet group 1 (branch X)  ── edits notes/<X>/… only
  ├─ writer B (Sonnet)         packet group 2 (branch Y)
  ├─ writer C (Sonnet)         packet group 3
  └─ placer   (Haiku)          stage 7 on <course>.problems.yml (one file, one writer)
```

Rules that make this safe: all stubs exist before writers start, so `requires` and
`@sec-` links between new notes resolve; writers never edit taxonomy, course or resource
files; only the coordinator runs stages 8–11; the owner commits once at the end
(existing commit rule). Several courses can run at once under the same rules, because
their shared-file edits are serialised through the coordinator.

## 5. Quality gates (course report)

`course.py report <course>` prints one line per check, nonzero exit on a hard failure:

- every lecture node in the course resources has `covers`, every course point covers
  something, every spec line is either mapped, `NEW` or `skip: reason`;
- every `NEW` note exists, is non-empty, has a body length within the style budget
  (warn outside 30–150 lines, SPEC §7.9), has no `rmk` blocks, has the mode's figure
  count, has `sources` resolving to this course's resources;
- problem count written = problems in inventory − skips (each skip has a reason);
- statements byte-equal to the split text after the recorded maths fixes (verbatim gate);
- no private id in public files, no copied text (n-gram overlap of note body vs source
  text above a threshold → warning; catches accidental copying);
- `make check` errors = 0 and **new** warnings vs a baseline saved at stage 1 (the
  1106 known "has no solution" warnings are not shown again);
- `requires` warnings (implied / later) for this course's notes only;
- overlaps: new blocks whose names match an existing block (merge candidates for the
  owner).

The same report run over all existing course files gives a retro backlog (D8).

## 6. Files to add or change (when approved)

| File | Change |
|---|---|
| `build/course.py` (new) | entry point; stages as subcommands, each a small function in `build/course_*.py` modules or one module, using `model.py` |
| `build/integrate/` or same modules | moved from `.claude/skills/integrate-course/scripts/`: `materials.py`, `index.py`, `gen_yaml.py` (merge mode), `split_problems.py`, `add_problem.py` (solution optional), `scope_excludes.py` (`--write`), `ocw_pdfs.py`, `verify.py`, `figlib.py`, `figtools.py` |
| `tests/` | fixture course (two lectures, one pset) exercising every stage; added to `make test` |
| `Makefile` | `make course-report C=<id>` convenience target (no git commands) |
| `meta/integrations/<course>.txt` (new, D2) | the spec per course; backfilled for future courses only |
| `.claude/skills/integrate-course/SKILL.md` | shrinks to ≈60 lines (below) |
| `.agents/skills/integrate-course/SKILL.md` | generated from the Claude copy by a tiny script or replaced by a pointer (D6) |
| `meta/spec/` | only if the owner wants the spec file format and course report described in SPEC (D2); no YAML field changes are proposed |

### What the skill shrinks to

1. When to use; reply in Chinese; never git; never write raw/.
2. Mode table (cheap / full) — the only place these rules live.
3. The stage list with one command per stage and who runs it (the §3 table, short).
4. The judgement rules a script cannot enforce: own wording, verbatim statements,
   source motivation, proof steps, best-version merges proposed not done, new parts or
   fields need the owner, which materials are allowed (homework, hard recitation, course
   notes' problems; never exams, slides, textbook text except listed exceptions).
5. How to split work into packets/sessions and what each brief contains (packet path +
   mode).
6. Done = `course.py report` clean + `record` output pasted into the Chinese report.

YAML formats, examples of resource files, figure helpers and widget templates move into
the scripts' docstrings (they are reference, not instructions).

## 7. Decisions for the owner

| # | Decision | Recommendation |
|---|---|---|
| D1 | Where the tooling lives | `build/` (tested, one copy, usable by every agent) rather than the skill folder |
| D2 | Keep the course spec durable in the repo at `meta/integrations/<course>.txt` (a new kind of file) | yes: it makes re-runs and multi-session courses resumable; it holds only ids, titles we wrote and paths — no private data, no copied text |
| D3 | Default mode and its contents | `cheap` default = lecture notes only, 1–2 figures, no widgets, statements without solutions; `full` = + recitations, draft solutions, widgets |
| D4 | Course report thresholds (note length 30–150, n-gram copy check, figure count) as warnings or hard failures | length and figures warn; verbatim-statement and copy checks fail |
| D5 | Default parallel layout and models | coordinator Sonnet, writers Sonnet ×≤3, placer Haiku; Opus only for new parts or merges |
| D6 | Codex copy `.agents/skills/integrate-course` | generate it from the Claude copy (one script), or delete if Codex is no longer used |
| D7 | Candidate search | lexical over existing index/search tokens (no new dependency); embeddings not worth a dependency |
| D8 | Run the course report over the 55 existing courses once for a backlog (uncovered lecture nodes, missing figures, skips without reasons) | yes, as a separate task after phase P4 |
| D9 | Where packets and caches live across sessions | the group's shared side-session notes folder (outside the repo) |

## 8. Build phases

| Phase | Scope | Done when |
|---|---|---|
| P1 Consolidate | move scripts to `build/`, fix stale skill text (taxonomy files, raw layout, remark blocks, figures/widgets per mode, `new_note.py`), single skill copy, fixture tests | `make test` covers every existing script; skill has no rule contradicting CLAUDE.md or memory |
| P2 Front half | `inventory`, `candidates`, `scaffold` (merge-safe `gen_yaml`, `new_note.py` per NEW), packets | fixture course scaffolds from spec with no hand edits; re-run is a no-op |
| P3 Problems and scope | `problems`, `add-problems` (statement-only allowed), `scope --write` | fixture pset round-trips; excludes written with comments |
| P4 Gates and record | `report` with baseline diff, `record` | report on a past course (e.g. cmu36705) runs clean or lists real gaps |
| P5 Pilot | next roadmap course with the new skill and parallel packets; measure messages/tokens vs cmu36705 | owner accepts the pilot output; skill rewritten to ≈60 lines |

P1 is low-risk and independent; P2–P4 can each be one session (Sonnet), in order.
