### 17.6 Backlinks

1. Backlinks are derived data: canonical references and relationships →
   backlink index → rendered backlinks. They are never written by hand;
   removing a relationship removes its backlink at the next build.
2. Two groups are kept apart:
   - **References**: "Referenced by", from `@` links;
   - **Relationships**: grouped by inverse name: Required by, Used by,
     Specializes, Equivalent, Related.
3. A note page ends with its backlinks, in a **Connections** section: those to the note, then those to each
   of its blocks (for example "Theorem 8.1.2 ← used by Example 8.3.1"). Labels
   use the current numbering context.
4. Relationships written in YAML or div attributes do not appear in the text,
   so the source's page also lists them forward ("uses", "generalizes", ...).
   Both directions come from the same records. Under a note's title stand only
   its prerequisites, each with the reader's progress state; the notes it leads
   to, its relationships, its backlinks and its sources (named as exercises name
   them, linking to the Library) are the groups of its Connections section
   (amended 2026-12-22).
5. A note page also offers its **connection graph**, drawn only when opened
   (a button after the prerequisites, or the key g): the note in the
   centre, its `requires` ancestors above and dependents below (1, 2 or all
   levels), and the notes it has typed relationships with in a side column,
   each edge labelled with the type's name or, at the target, its inverse.
   Blocks stand for their notes; only types whose two ends are notes or
   blocks are drawn. Clicking a node makes it the centre; clicking the centre
   opens its page. Data: `site/graph.json`, written by `build/web.py`
   (`note_graph`) from `relations.Graph`, fetched when the graph is first
   opened (amended 2026-12-05).
6. On pointer devices, hovering or focusing a link in a page's content opens a
   **hover card**: a link to a block shows that block; a link to a note page
   shows its number, title, branch, opening paragraph or block, the reader's
   progress state and its counts of prerequisites, next notes and exercises.
   Data: the target page itself (fetched once, cached), `site-data.json` and
   `site/graph.json`; nothing new is generated. Links inside a card open no
   further card. A cited source key (in Connections and beside an exercise)
   shows the resource, the path to the cited node and links to the Library and
   to the node's web address; data: `site/sources.json`, written by
   `build/web.py` (`source_cards`) from the resource model. An exercise title
   shows the reader's marks on it, oldest first, once there is one. A link to
   a course page (in the content, or a course chip of the sidebar filter)
   shows the course's code, name, place and the reader's progress over its
   notes; a node of the connection graph shows its note's card; a day of the
   activity calendar shows its notes and exercises apart and the states
   marked. A link to a branch page (breadcrumbs, contents lists) shows the
   branch's part, number, title and the reader's progress over its notes.
   Links in the sidebar and in the left column of a note (its chapter's
   notes) open their cards too, after a longer pause, beside that column; so
   do the previous/next links under the page. Space pins the
   open card: it then stays while the pointer moves, the page scrolls or other
   links are hovered, so it can be scrolled, selected and copied from; Esc or
   its close button closes it (amended 2026-12-06).
