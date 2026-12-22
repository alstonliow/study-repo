### 17.2 Entities and entity types

1. An **entity** is an object with a stable id that can be referenced. There
   are two levels:
   - **file-level** entities: a knowledge point (note) today; resources,
     ideas, projects and others later;
   - **block-level** entities: definitions, theorems, examples, problems,
     figures, remarks and claims inside a file (§5). A block belongs to its
     file.
2. An **entity type** is defined once in a registry: name, where it is stored,
   how its id is formed, its schema (YAML fields), whether it is numbered and
   whether it can be placed in outlines. Block types are defined in
   `build/kinds.py` (§16.7). File-level types today: note (§2–§4) and review
   folder (§6.3). Specified: resource and resource node (§17.12), project (§17.13), paper note (§17.16), learning path (§17.17). Later:
   others; each new type gets its
   own subsection here, with its schema, before any code (§17.10).
3. Core fields of every file-level type: `id` (for notes, derived from the
   path), `title`, `status`, and visibility (derived from where it is stored,
   §17.9).
4. **Not entities:** proofs (they belong to the block before them and have a
   local anchor only), solutions (paired with a problem by `for`, §6),
   headings and prose outside blocks.
