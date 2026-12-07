### 17.11 Compatibility with v0.2

| v0.2 | v0.3 |
|---|---|
| Note id = path | Kept; the path is a namespace, not a position (§17.3) |
| "ids are never renamed" | A move is a new id plus an alias; aliases keep outside addresses working, and in-repo references use the current id (§2.7, §17.3) |
| A course may cover a note from several points; it was placed at the first, without a written rule | One numbered placement per outline: the first covering point (§17.7) |
| Topic outline is always book → chapter → note | The book level is optional (§16.1, §17.7) |
| Only `requires` between notes | `requires` plus typed relationships (§17.5) |
| No backlinks | Derived backlinks (§17.6) |
| Public repository only | Public and private entities, with a privacy boundary (§17.9) |
