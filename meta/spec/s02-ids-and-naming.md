## 2. ids and naming

1. A knowledge point is a folder under `notes/`.
2. Its `id` equals its path without the `notes/` prefix, for example
   `math/discrete/logic/propositional/truth-values`. The id is not stored
   separately.
3. Folder names are lowercase English words joined by hyphens.
4. Paths are at most 3–4 levels below the field (for example below
   `math/discrete/`).
5. `meta/taxonomy.md` fixes the top two levels and the branches;
   `meta/taxonomy.yml` is the machine-readable list of parts and branches (order,
   display title, one-line description) and, for each branch, the order of its
   notes (`notes:`, folder names). It may hold the parts itself (`parts:`) or,
   as in this repository, list one file per field under `include:` (paths
   relative to `meta/`, for example `taxonomy/math.yml`), read in that order;
   "meta/taxonomy.yml" then means those files together. Every note is listed there; topic order on
   the website comes only from this list, never from source keys. The two files
   are changed together. A part may name its `field:` (for example
   `Mathematics`, `Computer Science`); parts of one field are listed together and
   the website groups them under a collapsible field heading. The field is a
   navigation level only: it changes no id and no number. A part may also name a
   `group:` inside its field (for example `Probability` for Probability and Advanced
   Probability); it only groups the course filter (§13 item 6). A part with `book: false` only groups the navigation:
   it is not a book (§16.1, §17.7). Leaf folders are created only when content is added. No empty
   directories in advance.
6. ids are not renamed without the owner's approval. When a knowledge point is split, the
   original id stays as an overview so existing references do not break.
7. **Moving** a knowledge point or a folder of them is done only with
   `build/move_note.py OLD NEW`. It rewrites `@sec-` references, `requires`,
   course and resource files, learning paths and the taxonomy, and adds the old id to the note's
   `aliases` (§4). The website keeps a redirect page at every old address, and
   progress marks saved under an old id move to the new one. An alias is never
   reused as the id of another note. Block ids never change when a note moves.
8. ids name things; they never encode numbers, courses or books (§17.3). Block
   ids are unique across the whole repository, public and private.
