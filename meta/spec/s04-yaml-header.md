## 4. YAML header (`note.md`)

```yaml
---
title: Truth Values
sources: [fit1058-w4, rosen-1.1]
requires: [math/discrete/logic/propositional/statements]
status: draft        # draft | done
---
```

| Field | Required | Values |
|---|---|---|
| `title` | yes | English title |
| `sources` | yes | List of source keys; may be empty if unknown (with a TODO comment) |
| `requires` | yes | Direct prerequisites (ids); may be empty. See below |
| `status` | yes | `draft` or `done`. Mechanical migration always sets `draft` |
| `aliases` | no | Old ids of this note, added by `build/move_note.py`; never edited by hand |

`requires` lists only the **direct** prerequisites: what a reader must already
know to read this note. No cycles; nothing already implied by another entry; no
note that comes later in topic order. `make check` reports a cycle as an error
and the other two as warnings. The website draws the prerequisite graphs (each
page's "Prerequisites / Leads to" and connection graph (§17.6), each branch
page, and the global Map) from this field alone. The Map's layout (layers and positions of parts and
branches) is computed when the site is built, so it is the same on every visit
(amended 2026-12-04).

Source keys are never invented. If a source is unknown, leave it out and add a
`<!-- TODO: source -->` comment.

Knowledge points carry no difficulty field. Difficulty belongs to individual
problems and examples (`level`, §5 and §6.1).
