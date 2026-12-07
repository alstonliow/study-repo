### 17.7 Outlines, collections and placement

1. A **collection** is a named group of entities. Only one kind exists so far:
   the **outline**, an ordered tree. Other kinds (unordered, filtered,
   hand-picked) are added only when needed.
2. An outline's levels and their names are set by the outline's own
   configuration. Current outlines: the topic outline (`meta/taxonomy.yml`:
   book → chapter → note) and course outlines (`meta/courses/<id>.yml`:
   chapter → point → notes and blocks). A **book is an optional level** that an
   outline may have; an entity never needs a book.
3. A **placement** is the position of one entity in one outline, and it gives
   the entity its number there. An entity may be placed in many outlines, but
   has **exactly one numbered placement in each**. This is a deliberate design
   limit, so that an entity never has two numbers in one numbering context.
   - In the topic outline, each note is listed once in `meta/taxonomy.yml`
     (check error otherwise).
   - In a course outline, several points may cover the same note (for
     example a note spanning points 1.3–1.5). Coverage decides scope (§13).
     Only the **first** point that covers the note places it: the note is
     numbered and shown there, and later points link to it.
   - Showing an entity in another place of the same outline is done with a
     reference or, later, a collection view, never with a second placement.
4. Every note has a placement in the topic outline (§2.5); other entity types
   say in their schema whether they need one.
5. Entities exist independently of their placements. Removing an entity from
   an outline never changes the entity.
