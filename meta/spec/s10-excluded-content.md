## 10. Excluded content

Never in the repository: quizzes, exams, original lecture slides,
original course-note or textbook text, textbook PDFs, anything from `raw/`,
build artefacts (`*.aux`, `*.log`, PDFs, `out/`, `_site/`).

Homework problems are allowed as exercises (owner decision, 2026-11-17): the
statement is copied verbatim with `origin="external"` and a `source` key of a
homework resource. Official homework solutions provided by the course itself may be copied or
adapted (owner decision, 2026-12-16; before that they were never copied);
solutions stay `status="draft"` until the owner reviews them. Textbook answer
sections and solution manuals stay excluded from the public tree; in the
private store they are allowed (owner decision, 2026-12-16; §17.15).

Problems printed in a course's own lecture or course notes are allowed the
same way (owner decision, 2026-11-24): they belong to the course like its
homework. Statement verbatim, `origin="external"`, `source` a key of the
course-notes resource (`<prefix><section>-q<n>`, numbered in the order the
problems appear in that section); any solution printed in the notes is never
copied, ours is written in our own words with `status="draft"`. Textbook
problems stay excluded except as below.

Textbook exercises and past exam problems are allowed in the private store
only, for the owner's tutoring (§17.15.6, owner decision, 2026-11-20).

One public exception (owner decision, 2026-11-23): the problems of Sipser's
*Introduction to the Theory of Computation* (3rd edition) that MIT 18.404J
assigns in its problem sets, which cite them by number only. They follow the
homework rule above: statement verbatim, `origin="external"`, `source` a key of
the Sipser resource, solutions in our own words with `status="draft"`. The book's Selected Solutions are never read or copied.

Sipser's worked examples and section content are also allowed (owner decision,
2026-12-09): an example in `example.md` may treat the same object as one of the
book's Examples (the same language, machine, grammar or reduction), and the
book's definitions, theorems and proofs may be integrated into notes. The text
and every worked step are written in our own words; the book's prose is never
copied. `sources` uses the chapter key (`sipser3e-<ch>`) and a comment names
the book's Example or Theorem number. The Selected Solutions stay excluded.

A second public exception (owner decision, 2026-11-25): from Cormen, Leiserson,
Rivest and Stein, *Introduction to Algorithms* (3rd edition, resource `res-clrs`),
the chapter-end Problems of the chapters the resource lists, and the section
Exercises that MIT 6.046 (Spring 2015) assigns in its problem sets. They follow
the homework rule above: statement verbatim, `origin="external"`, `source` a key
of the CLRS resource (`clrs3e-<chapter>-q<n>` for Problem <chapter>-<n>,
`clrs3e-<chapter>.<section>-q<n>` for Exercise <chapter>.<section>-<n>; block ids
`prob-clrs3e-<chapter>-q<n>` and `prob-clrs3e-<chapter>-<section>-q<n>`),
solutions in our own words with `status="draft"`. A problem goes into the
`exercise.md` of the note whose content it practises; one with no fitting note
is skipped and listed for the owner. No solution manual, official or not, is
read or copied. The problems belong to no course: a course whose covered notes
receive them lists them under `exclude`, except that MIT 6.046 keeps the
Exercises its problem sets assign. No other textbook problems.

CLRS worked examples and section content are also allowed (owner decision,
2026-12-09), on the same terms as Sipser's: an example in `example.md` may
treat the same object as one of the book's worked examples or figures (the same
input, graph, recurrence or instance), and the book's definitions, theorems,
lemmas and proofs may be integrated into notes. The text and every worked step
are written in our own words; the book's prose and pseudocode are never copied.
`sources` uses the chapter or section key (`clrs3e-<ch>` or `clrs3e-<ch>.<sec>`)
and a comment names the book's figure, lemma or theorem number. Solution
manuals stay excluded, and section Exercises beyond those MIT 6.046 assigns stay
excluded.

Code under a permissive licence (MIT, BSD, Apache) may be copied in excerpts
into `code.md` (owner decision, 2026-11-18; §5.9), with `origin="external"` or
`"adapted"` and a `source` key. Only the code is copied, never the lecture
prose around it. The resource file records the licence and copyright line, and
`NOTICES.md` at the repository root lists every such resource with its notice.

Some course code is free to use only if solutions are not published (UC
Berkeley CS188's projects, whose licence asks that solutions are not
distributed or published).
Problems from such a source are `solution="withheld"` (§6.2 item 6): no
solution in this repository, on the website or in a PDF, and the owner's own
code for them stays in a private repository. The resource file records the
condition. (Owner decision, 2026-11-19.)
