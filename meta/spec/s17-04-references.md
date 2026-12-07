### 17.4 References

1. A **reference** is a link in content to an id: `@<block id>`, or
   `@sec-<note id>` for a note (§7). It is never a number or a title.
2. Resolving a reference: id or alias → entity → presentation in the current
   numbering context (§17.8).
3. Three cases of a target that cannot be shown are kept apart:

   | Case | Example | Result |
   |---|---|---|
   | **Missing**: no entity has this id | a typo, a deleted block | check error |
   | **Left out**: the target exists but this build does not include it | a PDF selection, a course filter | plain text, no link (the target is public, so its label may be shown) |
   | **Not visible**: the target is private and the build is public | a public note pointing to a private idea | not allowed (§17.9); a public build cannot see the private store, so there it is reported as missing, and nothing about the target appears |

4. References and relationships (§17.5) are separate records with separate
   meanings. A reference says only "this text points there"; it never implies
   `uses` or any other type. They share id resolution (§17.3) and the backlink
   index (§17.6).
