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

## Sections

The specification is split into one file per section in `meta/spec/`
(§17 one file per subsection). References of the form `meta/SPEC.md §N`
mean the file for §N below. Open only the file a task needs.

| § | Title | File | Lines |
|---|---|---|---|
| 1 | Scope | [spec/s01-scope.md](spec/s01-scope.md) | 17 |
| 2 | ids and naming | [spec/s02-ids-and-naming.md](spec/s02-ids-and-naming.md) | 33 |
| 3 | Folder contents | [spec/s03-folder-contents.md](spec/s03-folder-contents.md) | 13 |
| 4 | YAML header (`note.md`) | [spec/s04-yaml-header.md](spec/s04-yaml-header.md) | 34 |
| 5 | Block types | [spec/s05-block-types.md](spec/s05-block-types.md) | 144 |
| 6 | Problems and solutions | [spec/s06-problems-and-solutions.md](spec/s06-problems-and-solutions.md) | 207 |
| 7 | Writing conventions | [spec/s07-writing-conventions.md](spec/s07-writing-conventions.md) | 57 |
| 8 | Granularity | [spec/s08-granularity.md](spec/s08-granularity.md) | 22 |
| 9 | Freeze | [spec/s09-freeze.md](spec/s09-freeze.md) | 7 |
| 10 | Excluded content | [spec/s10-excluded-content.md](spec/s10-excluded-content.md) | 57 |
| 11 | Checks (`make check`) | [spec/s11-checks.md](spec/s11-checks.md) | 32 |
| 12 | Open questions | [spec/s12-open-questions.md](spec/s12-open-questions.md) | 4 |
| 13 | Courses and scope | [spec/s13-courses-and-scope.md](spec/s13-courses-and-scope.md) | 87 |
| 14 | Chapter summaries | [spec/s14-chapter-summaries.md](spec/s14-chapter-summaries.md) | 11 |
| 15 | PDF export | [spec/s15-pdf-export.md](spec/s15-pdf-export.md) | 42 |
| 16 | Numbering | [spec/s16-numbering.md](spec/s16-numbering.md) | 34 |
| 17 | Domain model | [spec/s17-00-domain-model.md](spec/s17-00-domain-model.md) | 7 |
| 17.1 | Principles | [spec/s17-01-principles.md](spec/s17-01-principles.md) | 17 |
| 17.2 | Entities and entity types | [spec/s17-02-entities-and-entity-types.md](spec/s17-02-entities-and-entity-types.md) | 23 |
| 17.3 | Identity | [spec/s17-03-identity.md](spec/s17-03-identity.md) | 30 |
| 17.4 | References | [spec/s17-04-references.md](spec/s17-04-references.md) | 19 |
| 17.5 | Relationships | [spec/s17-05-relationships.md](spec/s17-05-relationships.md) | 52 |
| 17.6 | Backlinks | [spec/s17-06-backlinks.md](spec/s17-06-backlinks.md) | 49 |
| 17.7 | Outlines, collections and placement | [spec/s17-07-outlines-collections-and-placement.md](spec/s17-07-outlines-collections-and-placement.md) | 27 |
| 17.8 | Numbering context | [spec/s17-08-numbering-context.md](spec/s17-08-numbering-context.md) | 11 |
| 17.9 | Visibility and the privacy boundary | [spec/s17-09-visibility-and-the-privacy-boundary.md](spec/s17-09-visibility-and-the-privacy-boundary.md) | 41 |
| 17.10 | Phases | [spec/s17-10-phases.md](spec/s17-10-phases.md) | 18 |
| 17.11 | Compatibility with v0.2 | [spec/s17-11-compatibility-with-v0-2.md](spec/s17-11-compatibility-with-v0-2.md) | 12 |
| 17.12 | Resources | [spec/s17-12-resources.md](spec/s17-12-resources.md) | 328 |
| 17.13 | Projects | [spec/s17-13-projects.md](spec/s17-13-projects.md) | 123 |
| 17.14 | Private store and private build | [spec/s17-14-private-store-and-private-build.md](spec/s17-14-private-store-and-private-build.md) | 50 |
| 17.15 | Tutoring courses (UEC) | [spec/s17-15-tutoring-courses.md](spec/s17-15-tutoring-courses.md) | 145 |
| 17.16 | Paper notes | [spec/s17-16-paper-notes.md](spec/s17-16-paper-notes.md) | 476 |
| 17.17 | Learning paths | [spec/s17-17-learning-paths.md](spec/s17-17-learning-paths.md) | 157 |
| 18 | Algorithm animations (draft) | [spec/s18-animations.md](spec/s18-animations.md) | 128 |
