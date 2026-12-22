## 7. Writing conventions

1. Notes are in English. Private tutoring notes may add Chinese versions
   (§17.15.4).
2. Main formulas in definitions and theorems use display maths, not inline.
3. Proofs are stepwise: numbered steps or separate paragraphs, never one dense
   block.
4. Cross-references use labels only (compiled to `\label`/`\ref`/`\eqref`).
   Never plain text such as "§1.6" or "Theorem X".
   - Blocks: `@thm-sum-rule`. The build writes the label with its number,
     "Theorem 8.1.2" (§16), as a link.
   - Knowledge points: `@sec-` plus the id with `/` replaced by `-`, e.g.
     `@sec-math-discrete-counting-derangements`. The build gives each note this
     section label.
   - Problem statements are verbatim and may keep the source's plain-text
     references (e.g. "§8.9").
5. Symbols follow `meta/notation.md`. Notation differences between sources are
   recorded in the `sources/` mappings.
6. Heading levels are not hard-coded in notes. The build derives
   `\section`/`\subsection` from directory depth.
7. Mechanical migration means convert and tag only. The author's wording is not
   rewritten.
8. One best version per item (owner decision, 2026-11-17). When several
   sources cover the same definition, theorem, proof or example, the notes keep
   one block with the best version. Criteria, in order: correctness and rigour,
   clarity, consistency with `meta/notation.md` and the surrounding notes,
   brevity. If each source is better in some respect, the versions are combined.
   - The merged block keeps one of the existing ids (ids are never renamed). A
     block it replaces is removed only with the owner's approval, and every
     reference to the removed id (`@` references, course `covers` and
     `exclude`) is pointed to the kept id; blocks have no aliases.
   - Every source is listed in the note's `sources`; a comment next to the block
     records which part came from which source.
   - Only content the sources share is merged. Material that only one source has
     goes into its own block (an example or corollary; no remarks, rule 9), so that course
     scope (§13) stays exact per block.
   - A note with a merged block has `status: draft` until the owner reviews it
     (block-level status exists only for solutions), and merges are proposed
     as a list before they are made.
   - Rule 7 still holds for migration itself: a note is first migrated without
     rewriting; merging is a separate, later step.
9. Note style (owner decisions, 2026-12-06). Notes keep what makes good lecture
   notes worth reading, in little space. This applies to every note written or
   revised in our own words, and to reviews of existing notes.
   - Motivation comes from the source itself: its framing, motivating question
     or example, in one or two sentences. No generic connecting text.
   - Proofs spell out every key equality or inequality chain and computation
     step; a step is never compressed into a phrase such as "by subadditivity
     in the other direction".
   - Concise: about 100 lines per `note.md`, figures included, usually one
     figure. Examples that live in `example.md` are linked, not retold.
   - No remark blocks. What a remark would say (meaning, intuition, a caveat, a
     connection) is written as an ordinary paragraph between blocks, and only
     if it is worth keeping. A review turns each existing remark into prose or
     drops it; the remark's id goes, and course files that named it are
     updated.
   - Flow (owner decision, 2026-12-22):
     - The first one or two sentences say which question the note answers, in
       the source's framing where it has one.
     - A term, symbol or result is used only after it is defined or proved,
       earlier in the note or in its `requires` chain. An example that needs a
       later result moves below it (ids unchanged).
     - A result without a proof says so in the visible text ("not proved here",
       with a link to the exercise or source), not only in a comment. The
       introduction claims no more than the results do.
     - Between two blocks, add a sentence only where a reason or a relation is
       missing (special case, converse, why a condition is needed). It must be
       checkable from the page: no new claims, no invented history, no filler.
       Adjacent blocks whose relation is clear need no sentence.
     - A note edited for flow stays `draft` until both its flow and its
       correctness are checked.
10. Tool notes (owner decision, 2026-12-08): notes about software tools (the
    Developer Tools part; later other tool content) read like documentation,
    not a textbook. Order: the problem in one or two sentences from the
    source; concepts (`concept` blocks) with a figure; commands (`command`
    blocks, a `panel-tabset` for platform or version variants); one walkthrough
    `session` with real output; pitfalls (`pitfall` blocks); an optional
    collapsed extra. No `definition`, `example` or theorem blocks unless a
    real mathematical fact needs one. Sample: `cs/version-control/branching-and-merging`.
