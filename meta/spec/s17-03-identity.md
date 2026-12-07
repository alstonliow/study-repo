### 17.3 Identity

1. ids are stable and never reused.
2. A note's id is its path (§2.2). The path is a namespace, not a position:
   numbering and placement never read it. The note's place in the topic
   outline comes from `meta/taxonomy.yml`.
3. A **rename** (move, §2.7) gives the entity a new id and keeps the old one as
   an alias. Aliases are a **permanent compatibility layer for addresses
   outside the repository**: web addresses (redirect pages), progress marks,
   and links from elsewhere. Inside the repository, references and
   relationships always use the current id; `build/move_note.py` rewrites
   them, and `make check` reports an alias used as a target.
   - Aliases are flat: every alias of an entity points directly to its
     current id. Moving again keeps the earlier aliases and adds one more, so
     there are no chains and no cycles.
   - An alias is never the id of an existing entity and never the alias of
     two entities (check error). It is never reused.
   - Block ids never change, so blocks have no aliases.
   - Aliases are never deleted.
4. Block ids are unique across all files, entity types and visibilities.
5. **Entity index.** `build/model.py` builds one index of all entities
   (id → type, file, title, visibility, aliases), which the resolver, checks,
   backlinks and pages use. It is a thin index over the per-type classes, not a
   universal entity class.
6. **Known cost of path ids.** Because a note's id is its path, a move changes
   its id. If moves become frequent, notes can later get an opaque `id` field,
   with their current paths kept as aliases. That migration only touches the
   front matter and the index, because references already go through ids and
   aliases. It is recorded here, not planned.
