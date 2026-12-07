## 16. Numbering

Numbers are derived from the **numbering context** (§17.8): an entity, its
placement, and the **outline** in use (`build/outline.py`). Outlines are the
topic outline from `meta/taxonomy.yml` (books = parts → chapters = branches →
notes), and one outline per course from `meta/courses/<id>.yml`.
`build/numbering.py` turns an outline and `meta/numbering.yml` into every
number; nothing else computes numbers, and Quarto's or LaTeX's own theorem
numbering is not used. Numbers are never stored in content and never used as
references.

1. **Books and other collections.** A book is an optional level of an outline
   (§17.7). Where an outline has books, each book has its own numbers; fields
   (math, cs) only group the navigation. A reference into another collection
   (another book or course) adds that collection's title after the number:
   Theorem 11.8.1 (Discrete Mathematics). Chapters outside any book (parts
   with `book: false`) share one sequence of chapter numbers and add no book
   name; a reference from them into a book adds the book's title.
2. **Notes**: chapter.k (8.1). Headings inside a note are not numbered.
3. **Blocks**: the note's number and a counter per kind: Definition 8.1.1,
   Definition 8.1.2, Example 8.1.1, Theorem 8.1.1. Numbered kinds are listed in
   `numbering.yml` (definitions, theorems, propositions, lemmas, corollaries,
   examples, figures); remarks and claims are not numbered.
4. **Exercises**: 1, 2, 3 on their note's page; Exercise 8.1.3 anywhere else
   (references, PDF solutions). On summary pages and the Export page they keep
   1, 2, 3 and note the topic they come from, their source and level.
5. **Synthesis problems** (`review/`): Review 8.1, 8.2 (chapter.k).
6. **Courses.** With the course filter on, the website shows the course's
   numbers (Theorem 7.1.2): every number is marked with its note and switched
   from the maps in `site-data.json`. Course PDFs use course numbers.
7. **Kinds of block** are defined once in `build/kinds.py` (prefix, class,
   word, group, numbered, cross-referenced, colour); the page scripts read the
   same table from `site-data.json`.
