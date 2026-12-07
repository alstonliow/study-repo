### 17.5 Relationships

1. A **relationship** is a record (source id, type, target id) with optional
   metadata (for example a note or a date). The model stores the full record.
   Files use a short syntax, and a longer form is reserved for metadata.
2. A relationship is written **once, at its source**, in one of two syntaxes
   that mean the same thing:
   - file-level, in the YAML header:

     ```yaml
     relations:
       uses: [math/discrete/number-theory/gcd]
       generalizes: [math/discrete/counting/sum-rule]
     ```

     `requires` stays a top-level field (§4); it is the relationship type
     `requires`.
   - block-level, as a div attribute named after the type, with
     space-separated ids:

     ```markdown
     ::: {#thm-euclidean .theorem uses="def-gcd def-divides"}
     ```

   Reserved for later, only when needed: a list item in `relations` may be a
   mapping `{to: <id>, note: "..."}` instead of a bare id.
3. **Types** are defined in `meta/relations.yml`: name, inverse display name,
   symmetric or not, acyclic or not, and which entity types may be source and
   target (`between` for both ends, or `from` and `to` separately). Initial types:

   | Type | Shown at the target as | Symmetric | Acyclic | Between |
   |---|---|---|---|---|
   | `requires` | required by | no | yes | notes |
   | `uses` | used by | no | no | notes, blocks |
   | `generalizes` | specializes | no | yes | notes, blocks |
   | `equivalent` | equivalent | yes | no | notes, blocks |
   | `related` | related | yes | no | notes, blocks |

4. **Inverse names are display names, not stored relationships.** "Used by"
   is never written; it is derived. A symmetric relationship is stored once,
   on either side; writing it on both sides is a check warning.
5. **Cycles** are checked only for acyclic types, over that type's whole graph
   across all notes and blocks. Cycles in other types, and cycles that mix
   types, are allowed.
6. The `requires` rules in §4 still hold: direct prerequisites only, nothing
   already implied, nothing later in topic order.
7. **Not relationships:** references (§17.4), the pairing of problems and
   solutions, a block belonging to its file, and placement in outlines.
8. `make check` reports unknown types, unknown target ids, types used between
   entity types the registry does not allow, cycles in acyclic types (errors),
   and duplicate symmetric pairs (warnings).
