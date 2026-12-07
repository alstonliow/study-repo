### 17.1 Principles

1. **Entity-centred.** Everything stored is an entity with a stable id. Books,
   courses and chapters organise entities; they are not levels every entity
   must pass through.
2. **Identity, position and number are separate.** An id never contains a
   number, a course or a book. Moving an entity or renumbering an outline
   never breaks a reference.
3. **One canonical record, many derived views.** Each fact is written once;
   numbers, backlinks, graphs, summaries, `site-data.json` and PDFs are
   generated from it at build time and never edited by hand.
4. **References and relationships point to ids**, never to numbers or titles.
5. **Shared core, own schemas.** Entity types share only id, title, status and
   visibility; every other field belongs to one type's schema.
6. **No speculative abstraction.** Code is generalised only when at least two
   entity types need the same thing.
