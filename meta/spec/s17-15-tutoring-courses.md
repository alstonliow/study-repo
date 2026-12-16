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
   manuals may be opened and copied here, in the private store only (owner
   decision, 2026-12-16); solutions stay `status="draft"` until the owner
   reviews them. Textbook prose is never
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
