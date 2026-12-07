### 17.14 Private store and private build

Drafted 2026-11-20 for the owner's tutoring (§17.15); items 1–5 built
2026-11-20 (round 1 of §17.15.9), except `make pdf-private` (round 5). This
section fixes where private content lives and how it is built. It adds no new
entity type: private notes, courses and resources follow the schemas of their
public counterparts.

1. **Location.** The private store is a separate private Git repository
   cloned at `private/` (ignored by the public repository, §17.9.2). Its
   layout mirrors the public tree:

   | Path | Holds |
   |---|---|
   | `private/notes/<id>/` | private notes (§2–§6), same files as public ones |
   | `private/meta/taxonomy.yml` | private parts and branches, same schema as `meta/taxonomy.yml` |
   | `private/meta/courses/<id>.yml` | private course outlines (§13) |
   | `private/resources/<slug>.yml` | private resources (§17.12.3) |
   | `private/zh/<note-id>/` | Chinese versions of public notes (§17.15.4) |
   | `private/meta/glossary.yml` | English–Chinese term pairs (§17.15.5) |
   | `private/bank/<node>/` | the question bank (§17.15.10) |
   | `private/meta/problem-types.yml` | problem types (§17.15.11) |
   | `private/raw/` | the owner's reference material (textbook photos and the like); read-only, like `raw/` |

2. **ids.** Private notes are named by content like public ones (§2.8,
   §17.1.2), for example `math/trigonometry/compound-angles`; the store, not
   the id, makes them private. A private id never equals a public id or
   alias. Private notes go in private branches of private parts: a public
   branch never lists a private note, because its name would leak. A private
   part may name a public field (`field: Mathematics`); it is shown after the
   public parts of that field.
3. **Private build.** `build/model.py` reads the private store only when asked
   (`Repo(private=True)`, set by the environment variable `STUDY_PRIVATE=1`,
   which `make check-private`, `make site-private`, `make preview-private` and
   later `make pdf-private` set). Without the flag, or without `private/`, it reads the
   public tree only, so every public command, CI included, is unchanged. A
   test asserts that the public build's output is identical with and without
   `private/` present (§17.9.3.2).
4. **Checks.** `make check-private` runs every public check over both trees,
   plus: private ids clash with no public id; a public file references no
   private id (§17.9.3.1, reported by name); every Chinese version matches its
   English file (§17.15.4). The owner runs it before committing either
   repository.
5. **Output.** The private website is generated into `out/private-site/src/`
   (never into `site/`) and rendered to `out/private-site/src/_site/`, only
   previewed locally; it is never deployed. Private PDFs are built locally into
   `out/private-pdf/`; the GitHub PDF workflow never receives private options.
6. **Progress marks** (Cloudflare D1, §17.9.4) may be saved for private ids; the
   store is the owner's own and is never published.
