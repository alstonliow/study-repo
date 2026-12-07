## 1. Scope

- The repository is a personal knowledge system built from entities (§17). Its
  public part is the study notes described in §2–§16. Its private part holds
  personal content, kept behind the privacy boundary (§17.9). New entity types
  are added one at a time, each specified here before it is built.
- Notes cover topics under `notes/`, organised by knowledge topic only.
- Sources (units, books, open courses) are never directories. They appear only
  as YAML metadata (`sources`, `source`) and in generated `sources/` mappings.
- **Provenance and scope are different things.** `sources` / `source` record
  where content came from (attribution, copyright). Which course *requires* a
  piece of content is recorded only in the course files `meta/courses/<id>.yml`
  (§13). A course never changes a note, and a source key never puts content in
  a course.
- First batch: discrete mathematics within FIT1058 scope, plus the probability
  chapter of 1058note (see `meta/taxonomy.md`).
