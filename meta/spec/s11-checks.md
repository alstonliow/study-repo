## 11. Checks (`make check`)

`build/check.py` must report:

1. Duplicate ids.
2. Broken cross-references.
3. Missing required YAML fields (§4).
4. `problem` blocks missing `origin` or `source` (§6.1).
5. Problems without solutions and solutions without problems.
6. `requires` entries pointing to non-existent ids.
7. Files that must not be committed: anything under `raw/`, PDFs, `.aux` and
   similar artefacts.
8. Blocks without an id (§5), and `@`-references to `rmk-`/`clm-` ids.
9. Notes missing from `meta/taxonomy.yml`, or listed there but absent (§2.5);
   aliases that clash with a note id or with each other (§2.7).
10. Course files (§13): unknown note or block ids in `covers`/`exclude`, duplicate
   point ids, points that cover nothing (warning), and notes whose `sources`
   name a course that does not cover them (warning: provenance without scope).
11. Relationships (§17.5.8), and old ids (aliases) used in `requires`,
   `relations` or `@sec-` references (§17.3.3).
12. Coding exercises (§6.4): form, `origin`/`source`, packages; each
   solution passes its tests and each starter fails them; `withheld`
   problems have no solution (owner decision, 2026-11-19).
13. Text pandoc would swallow or print raw: an unclosed comment, code fence,
   `:::` block or `$$`, a paragraph with an odd number of `$`, a space inside
   `$x $`, LaTeX quotes. The review Worker refuses the first four as well.
14. Learning paths: note and block ids in `site/paths/` that do not exist, and
   the path and stage files of `meta/paths/` (§17.17.6).

All checks run on the model built by `build/model.py`, the single parser of
notes, blocks and course files. `make test` runs the build scripts on a small
fixture repository (`tests/fixture`) and compares the generated pages with
`tests/expected`; CI runs it before `make check`. Any change to the build
scripts keeps `make test` passing; an intended change of output is accepted
with `python3 tests/test_build.py --update` and reviewed in the diff. `build/make_site.py` uses the same model; no
other script parses notes on its own (the review Worker's textual edits, §6.2 item 7, are the one exception).
