## 15. PDF export

`build/make_pdf.py` builds PDFs from the same model with Quarto and XeLaTeX.
Options: scope (book, branch, course), solutions (inline, end, separate,
none), extra content (include, omit, mark; omit and mark need a course), content (all, summaries,
exercises), exercise levels, exercises with or without a solution, paper
(A4, Letter), layout (book, document), margins (default 3 cm), font
(New Computer Modern, Pagella, STIX Two; all with Greek letters), chapters on
right-hand pages or not (default not), style (color = the website's look;
plain = black and white), print version (`--print`: black and white, figures too, plus a binding margin, `--binding <cm>`, 1 cm by default), numbering, title and file name.
Selection: branches, course chapters, single knowledge points, and block types
(definitions, results, proofs, examples, remarks, figures, exercises, synthesis
problems); table of contents on or off. Exercises are numbered 1, 2, 3, ... per
knowledge point, everywhere, with their source beside the number; in the text
they have no box: the number starts the statement and the source and level
stand small and flush right on its last line. Solutions printed at the end or in a separate file are grouped
by chapter and knowledge point, each with its statement again in a grey box as
on the website (owner decision, 2026-11-30). Topics and chapters left empty by
the choices are not printed. The title defaults to the course, the one branch
printed, the part (or up to three parts) the branches belong to, or "Study
Notes"; the title page adds what the document holds (content, chapters,
topics) and the date.
Numbering (owner decision, 2026-11-30): `original` keeps the website's numbers;
`new` numbers the printed chapters 1, 2, 3, ... in print order (from an outline
of the selection, through `build/numbering.py`), with no gaps for skipped
topics, and prints references to content outside the document as words
without a number ("Theorem *Name*"); `auto`, the default, is `original` for the
whole collection or a course (all or some of its chapters) and `new` for a
choice of branches, one branch, or single knowledge points.
`--tex` writes the LaTeX source instead of compiling it: a self-contained folder `out/pdf/<name>-tex/` with `<name>.tex`, the preamble as `study.sty`, and a `latexmkrc` for XeLaTeX, so `latexmk` in that folder builds the PDF.
No PDFs are built automatically or published (owner decision, 2026-11-30).

The website's **PDF** page offers the same choices as checkboxes: any course
or branches (grouped by part), chapters and single knowledge points, block
types, content (all, summaries, exercises), solutions, levels, progress marks
and layout. It assembles the chosen content in the browser and prints it with
"Save as PDF"; it also writes the matching `make_pdf.py` commands, one for a
PDF and one for the LaTeX source, to run locally. Progress marks reach the
commands as a `--notes` list.
Figures use `build/figures.tex`, shared with the website. References to content
that a PDF leaves out are printed as plain text.

**Added 2026-12-16 (owner decision):**
- `--extra mark`: out-of-scope blocks stay in place among the course's content and are marked: "· Extra" in the title of the block and a grey bar at the left of its box; exercises outside the course carry "extra" beside the source; the title page says so.
- Boxes never split across pages: a box that fits on a page moves whole to the next page; one longer than 40 source lines (`LONG_BOX` in `build/book.py`) may split. Single first or last lines of a paragraph are never left alone on a page.
- `--pagerefs yes` (default): "(p. 12)" after each reference to a block or exercise that is printed; with solutions at the end, "solution p. 12" beside each exercise and "exercise p. 8" beside its solution.
- `--symbols yes`: table of notation from `meta/notation.md` at the end. `--index yes`: index of named definitions and results (name, kind and number, page). Both default to no.
- After each PDF build the log is checked and one line printed: boxes taller than a page (with the page), lines more than 5 pt past the margin, undefined references. The build never fails on it.
- The website's PDF page (2026-12-16) offers all of these: "Beyond <course>" is a three-way choice (include, mark as extra, leave out; the browser output marks extra blocks too), and the LaTeX section has page references, notation table, index and print version with a binding margin, and the command (LaTeX PDF or TeX source, one Copy button). The page is two columns (2026-12-29): at the left, always in view, the size of the selection and the two buttons; at the right a section for each kind of choice, a row for each choice: one of several in words with a line under the chosen one, several at once as ticks, no hint text.

### 15.1 Printing a page (owner decision, 2026-12-24)

Every page of the site can be printed or saved as a PDF by the browser, in the look of the
LaTeX PDFs above. Nothing is built or published for it: the page prints itself.

- **Button:** a printer icon in the navbar tools, the same place on every page and on the phone. One click opens the browser's print dialog; there is no menu. Cmd+P (Ctrl+P) does the same. On the PDF page the button is that page's "Save as PDF".
- **What prints:** the content of the page as the reader has it open. A solution, an optional box or a list of tests prints when it is open on the page and is left out when it is closed. Left out always: navigation, footer, progress marks, buttons and filters, the table over the exercises, the relationship lists of Connections. Kept in short form: the prerequisites (one line under the title), the practice problems (two columns: judge, number, title, difficulty), the sources (one line). A stage of a learning path prints with all its topics open and the mark before each item; the Map prints as the list of its parts.
- **Look:** as `make_pdf.py --layout document`: A4, side margins 3 cm, New Computer Modern 11 pt, justified; title, rule, chapter and date; boxes with a title strip, results in italics; algorithms between rules without line numbers; exercises "**n.** **Name**" with the source small and italic on the right; chapter and topic in the running head, the page number below. Numbers are the website's. Always the light colours, whatever the site's theme. Short boxes and algorithms stay on one page; long ones may split.
- **Last line:** the address of the page and the site's licence line, on the published site only (a page opened from this computer, such as the private site, prints neither).
- **Code:** `site/_assets/print.html` holds the button, the script and every print rule of the site; `build/make_site.py` writes its `<style media="print">` to `bundle/print.css`, loaded after all other styles. No other file in `_assets` has print rules (`make check`), except the animation player (`anim/src/player/player.css`) and the `#export-output` rules of the PDF page. The light colours are a token region of that file (§18.4).
- **No state:** printing changes nothing a reader sees, because `afterprint` is not reliable (it may never fire). The script only adds elements and attributes that print rules use, and the dark theme's stylesheets apply to screens only.
- **Fonts:** `site/_assets/fonts/study-cm-*.woff`, subsets of New Computer Modern made by `scripts/make_print_fonts.py` (GUST Font License, NOTICES.md), fetched while the page is idle or when the button is pointed at.
- **Limits:** Safari prints no running head or page number of ours (its print dialog can add its own). Page references "(p. 12)" exist only in the LaTeX PDFs.
