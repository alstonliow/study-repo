"""PDF content assembly: which chapters, notes, blocks and exercises go into a
PDF, in which order and with which numbers (meta/SPEC.md §15). make_pdf.py
turns the options into a Book and renders Book.markdown() with LaTeX."""

from __future__ import annotations

import re

import anim_data
import filters
import kinds
import numbering
import outline
import refs
import transforms
from model import OPEN, REF, ROOT, divs_in, fence_for
from summaries import statements

TEX_SPECIAL = {"\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#", "_": r"\_",
               "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}",
               "∞": r"$\infty$", "→": r"$\to$", "←": r"$\gets$", "π": r"$\pi$", "δ": r"$\delta$",
               "≤": r"$\le$", "≥": r"$\ge$", "≠": r"$\ne$", "∅": r"$\emptyset$", "–": "--", "—": "---"}


def tex_text(s: str) -> str:
    """Plain text (a key-frame title or caption) as LaTeX."""
    return "".join(TEX_SPECIAL.get(c, c) for c in s)


def frame_no_bg(block_id: str, file: str) -> str:
    """The day key frame with its background made transparent (the pixels of the
    corner colour), cached next to it in `pdf/`; the PDF page colour shows through."""
    from PIL import Image, ImageChops
    src = anim_data.OUTPUT / block_id / "light" / file
    dst = anim_data.OUTPUT / block_id / "pdf" / file
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        im = Image.open(src).convert("RGBA")
        bg = im.getpixel((0, 0))
        solid = Image.new("RGBA", im.size, bg)
        same = ImageChops.difference(im, solid).convert("L").point(lambda v: 255 if v == 0 else 0)
        im.paste((0, 0, 0, 0), mask=same)
        dst.parent.mkdir(exist_ok=True)
        im.save(dst)
    return dst.as_posix()


def key_frames_latex(block_id: str) -> list[str] | None:
    """The key frames of a built animation in the day theme, two per row,
    labelled (a), (b), ... with their captions (SPEC §18.6); the block caption
    follows. None when it is not built (make anim)."""
    figs = anim_data.key_frames(block_id, player=False)
    if not figs:
        return None
    cells = []
    for i, f in enumerate(figs):
        path = frame_no_bg(block_id, f["file"])
        cells.append(r"\begin{minipage}[t]{0.48\linewidth}\centering"
                     rf"\includegraphics[width=\linewidth]{{{path}}}\par\vspace{{2pt}}"
                     rf"{{\footnotesize ({chr(97 + i)}) \textbf{{{tex_text(f['title'])}}}. {tex_text(f['caption'])}\par}}"
                     r"\end{minipage}" + (r"\hfill" if i % 2 == 0 else r"\par\medskip"))
    return ["```{=latex}", r"\begin{center}", *cells, r"\par\end{center}", "```"]

TYPES = tuple(g for g, _ in kinds.GROUPS)


# ---------------------------------------------------------------- content
class Book:
    """Assembles one document from the model according to the options."""

    def __init__(self, repo, o):
        self.repo, self.o = repo, o
        self.levels = {x.strip() for x in o.level.split(",") if x.strip()}
        self.course = None
        cid = o.scope.split(":", 1)[1] if o.scope.startswith("course:") else o.course
        if cid:
            self.course = next((c for c in repo.courses if c.id == cid), None)
            if not self.course:
                raise SystemExit(f"unknown course '{cid}'")
        if o.extra in ("omit", "mark") and not self.course:
            raise SystemExit(f"--extra {o.extra} needs a course (--scope course:<id> or --course <id>)")
        self.mark = o.extra == "mark"       # extra content stays in, marked
        self.extra: set[str] = set()        # ids of out-of-scope blocks and problems printed (mark mode)
        self.branch_num = repo.number_notes()
        self.include = {x.strip() for x in o.include.split(",") if x.strip()}
        self.filter = filters.Filter(repo, frozenset(self.include), frozenset(self.levels),
                                     self.course, o.extra == "omit")
        bad = self.filter.unknown
        if bad:
            raise SystemExit(f"--include: unknown {', '.join(sorted(bad))}; use {','.join(TYPES)}")
        self.outline = None
        self.chapters = self.select(self.plan())
        self.renumber = self.numbering_mode() == "new"
        if self.renumber:                   # chapters 1, 2, ... in print order; no gaps
            sel = outline.selection([(label.split(" ", 1)[-1], ns, rv) for label, ns, rv in self.printable()])
            sel.apply()
            self.chapters = [(ch.label, ch.notes, ch.reviews) for ch in sel.chapters]
            self.numbering = numbering.build(repo, sel, books=sel)
        else:
            self.numbering = numbering.build(repo, self.outline)    # topic or course numbers
        self.printed: set[str] = set()      # labels present in the document
        self.labels: set[str] = set()       # ids with a page label (\\label{pg:id}) in the text
        self.named: list[tuple[str, str]] = []   # (name, block id) of named blocks, for the index
        # solutions printed after the text or in a separate file, grouped by chapter
        # and topic: [(chapter title, [(topic title, [items])])]
        self.sol_groups: list[tuple[str, list[tuple[str, list[str]]]]] = []
        self.chapter_title = ""

    # which notes, grouped into chapters: [(title, [notes], [review folders])]
    def plan(self):
        """Chapters to print: [(title, notes, review folders)], from an outline."""
        r, o = self.repo, self.o
        if o.scope == "book" or o.scope.startswith("branch:"):
            self.outline = outline.topic(r)
            chapters = self.outline.chapters
            if o.scope.startswith("branch:"):
                b = o.scope.split(":", 1)[1]
                chapters = [ch for ch in chapters if ch.key == b]
                if not chapters:
                    raise SystemExit(f"unknown branch '{b}'")
            return [(ch.label, ch.notes, ch.reviews) for ch in chapters]
        if o.scope.startswith("course:"):
            co = outline.course(r, self.course, only_in_scope=self.o.extra == "omit")
            self.outline = co
            co.apply()                       # course numbering, as on the website when filtered
            return [(ch.label, ch.notes, ch.reviews) for ch in co.chapters]
        raise SystemExit(f"--scope must be book, branch:<id> or course:<id>, not '{o.scope}'")

    def select(self, chapters):
        """Apply --branches, --chapters and --notes."""
        o = self.o
        if o.branches:
            want = {x.strip() for x in o.branches.split(",") if x.strip()}
            chapters = [ch for ch in chapters
                        if ch[1] and (ch[1][0].branch in want or ch[1][0].branch.rsplit("/", 1)[-1] in want)]
        if o.chapters:
            want = {x.strip() for x in o.chapters.split(",") if x.strip()}
            chapters = [ch for ch in chapters if ch[0].split(" ", 1)[0] in want]
        if o.notes:
            want = {x.strip() for x in o.notes.split(",") if x.strip()}
            unknown = want - set(self.repo.notes)
            if unknown:
                raise SystemExit(f"--notes: unknown {', '.join(sorted(unknown))}")
            chapters = [(t, [n for n in ns if n.id in want], rv) for t, ns, rv in chapters]
            chapters = [ch for ch in chapters if ch[1]]
        if not chapters:
            raise SystemExit("nothing selected")
        return chapters

    def numbering_mode(self) -> str:
        """original: the website's numbers; new: 1, 2, ... in print order. auto:
        original for the whole collection or a course (all or some chapters),
        new for a selection of branches, a single branch or chosen notes."""
        o = self.o
        if o.numbering != "auto":
            return o.numbering
        whole = (o.scope == "book" and not o.branches) or o.scope.startswith("course:")
        return "original" if whole and not o.notes else "new"

    def printable(self):
        """The chapters without the topics and chapters that will print nothing,
        so a fresh numbering has no gaps (markdown() skips the same ones)."""
        out = []
        for label, notes, reviews in self.chapters:
            if self.o.only == "exercises":
                notes = [n for n in notes if self.filter.shows("exercise") and self.kept_problems(n)]
                reviews = [rv for rv in reviews if self.filter.shows("synthesis") and self.kept_problems(rv)]
            if notes or reviews:
                out.append((label, notes, reviews))
        if not out:
            raise SystemExit("nothing to print with these options")
        return out

    def keep(self, note, bid) -> bool:
        return self.filter.in_scope(note, bid)

    def keep_problem(self, note, pid, level) -> bool:
        return self.filter.problem(note, pid, level)

    # ---- pieces
    def note_body(self, note) -> str:
        """note.md (+ example.md, code.md) without out-of-scope blocks, headings demoted."""
        parts = []
        for k, text in enumerate((note.body, note.examples, note.code)):
            text = text.strip()
            if not text:
                continue
            lines = text.split("\n")
            drop = []
            last = None
            for d in divs_in(text):
                if d.depth:
                    continue
                is_proof = d.has("proof") and not d.has("remark")
                owner = last if is_proof else d.id
                if not is_proof:
                    last = d.id
                kind = "proof" if is_proof else kinds.group(d.id)
                owner_kind = kinds.group(owner)
                if (owner and not self.keep(note, owner)) or (kind and not self.filter.shows(kind)) \
                        or (is_proof and owner_kind and not self.filter.shows(owner_kind)):
                    drop.append((d.line - 1, d.end - 1))
            for a, b in reversed(drop):
                del lines[a:b + 1]
            if self.mark:
                for d in divs_in(text):
                    if d.depth or not d.id or (d.has("proof") and not d.has("remark")):
                        continue
                    if not self.repo.in_scope(self.course, note.id, d.id):
                        self.extra.add(d.id)
            text = "\n".join(lines)
            text = re.sub(r"(?m)^(#{2,5}) ", r"#\1 ", text)   # ## -> ###
            if k:                                        # example.md, code.md
                if not self.filter.shows("example"):
                    continue
                text = ("### Examples\n\n", "### Code\n\n")[k - 1] + text
            parts.append(text)
        body = "\n\n".join(parts)
        for d in divs_in(body):
            if d.id:
                self.printed.add(d.id)
        return body

    no_headings = staticmethod(transforms.no_headings)

    def default_title(self) -> str:
        """The course; the one branch printed; the part, or up to three parts
        joined, that the branches belong to; else 'Study Notes'."""
        if self.o.scope.startswith("course:") and self.course:
            return self.course.code
        if len(self.chapters) == 1:
            return re.sub(r"^[\d.]+\s+", "", self.chapters[0][0])
        part_of = {bid: pt for pt, bs in self.repo.parts for bid, _ in bs}
        parts: list[str] = []
        for _, notes, _ in self.chapters:
            pt = part_of.get(notes[0].branch) if notes else None
            if pt and pt not in parts:
                parts.append(pt)
        if 1 <= len(parts) <= 3:
            return parts[0] if len(parts) == 1 else ", ".join(parts[:-1]) + " and " + parts[-1]
        return "Study Notes"

    def subtitle(self, solutions_file: bool = False) -> str:
        """'Exercises · 4 chapters · 32 topics' for the title page."""
        ch, tp = self.counts
        what = "Solutions" if solutions_file else \
            {"all": "Notes and exercises", "summaries": "Summaries", "exercises": "Exercises"}[self.o.only]
        bits = [what, f"{ch} chapter{'s' * (ch != 1)}", f"{tp} topic{'s' * (tp != 1)}"]
        if not solutions_file and self.sol_groups and self.o.solutions == "end":
            bits.append("solutions at the end")
        if self.mark and self.course:
            bits.append(f"extra beyond {self.course.code} marked")
        return " · ".join(bits)

    def add_solution(self, heading: str, item: str) -> None:
        if not self.sol_groups or self.sol_groups[-1][0] != self.chapter_title:
            self.sol_groups.append((self.chapter_title, []))
        topics = self.sol_groups[-1][1]
        if not topics or topics[-1][0] != heading:
            topics.append((heading, []))
        topics[-1][1].append(item)

    def solutions_markdown(self, separate: bool) -> str:
        """Solutions grouped by chapter and topic; each with its statement in a grey box.
        At the end of the text the group headings stay out of the table of contents."""
        if separate:
            h1, h2, out = "#", "##", []
        else:
            h1, h2, out = "##", "###", ["# Solutions", ""]
        tail = "" if separate else " {.unnumbered .unlisted}"
        for chapter, topics in self.sol_groups:
            out += [f"{h1} {chapter}{tail}", ""]
            for topic, items in topics:
                out += [f"{h2} {topic}{tail}", ""] + items
        return "\n".join(out)

    def kept_problems(self, note):
        """[(problem, solution div or None, solved)] that pass the level, scope and --solved filters."""
        sols = {d.attrs.get("for"): d for d in note.solution_divs}
        out = []
        for p in note.problems:
            if not self.keep_problem(note, p.id, p.attrs.get("level", "")):
                continue
            sol = sols.get(p.id)
            solved = bool(sol is not None and sol.body.strip())
            if (self.o.solved == "yes" and not solved) or (self.o.solved == "no" and solved):
                continue
            out.append((p, sol, solved))
        return out

    def problems(self, note, heading: str) -> str:
        out = []
        for p, sol, solved in self.kept_problems(note):
            pid, lv = p.id, p.attrs.get("level", "")
            num = self.numbering.exercise(note, pid, on_page=True)  # 1, 2, 3 (or 8.1 for a review)
            src = p.attrs.get("source", "")
            label = self.repo.sources.label(src) if src else ""
            extra = self.mark and self.is_extra_problem(note, pid)
            side_text = " · ".join(x for x in (label, lv, "extra" * extra) if x)
            side = transforms.tex_escape(side_text)
            has_sol = sol is not None and solved and self.o.solutions == "end" and self.o.pagerefs == "yes"
            if has_sol:                   # where the solution is printed
                side += (" · " if side else "") + rf"solution p.\,\pageref{{sol:{pid}}}"
            body = p.body.strip()
            coding = note.coding.get(pid)
            if coding:                    # statement and starter; the tests are not printed (SPEC §6.4)
                body = f"{coding.statement}\n\n```{coding.lang}\n{coding.starter}\n```"
            body = self.no_headings(body)
            anchor = f"[]{{#{pid}}}" + (f"`\\label{{pg:{pid}}}`{{=latex}}" if self.o.pagerefs == "yes" else "")
            stmt = "```{=latex}\n\\exbreak\n```\n\n" + exercise_block(num, side, body, anchor)
            self.printed.add(pid)
            out.append(stmt)
            if sol is None or not solved or self.o.solutions == "none":
                continue
            draft = " (draft)" if sol.attrs.get("status") == "draft" else ""
            text = f"*Solution{draft}.*\n\n{self.no_headings(sol.body.strip())}\n"
            if self.o.solutions == "inline":
                out.append(text)
            else:                         # end or separate: statement again, in a grey box
                back = rf"exercise p.\,\pageref{{pg:{pid}}}"
                side_sol = transforms.tex_escape(side_text) + (" · " if side_text else "") + back \
                    if self.o.solutions == "end" and self.o.pagerefs == "yes" else transforms.tex_escape(side_text)
                self.add_solution(heading, f"```{{=latex}}\n\\begin{{probbox}}\\label{{sol:{pid}}}\n```\n\n"
                                           f"{exercise_block(num, side_sol, body)}\n\n"
                                           f"```{{=latex}}\n\\end{{probbox}}\n```\n\n{text}")
        return "\n\n".join(out)

    def is_extra_problem(self, note, pid: str) -> bool:
        """A problem outside the course's scope (mark mode)."""
        if note.id in self.repo.notes:
            return not self.repo.in_scope(self.course, note.id, pid)
        assert self.course is not None
        return self.course.id not in self.repo.review_courses(note.branch, pid)

    def statements_of(self, note) -> str:
        out = []
        want = lambda bid: self.filter.block(note, bid)
        for d in statements(note, want):
            f = fence_for(d.body)
            attrs = "{" + f"#{d.id} ." + d.classes[0] + (f' name="{d.name}"' if d.name else "") + "}"
            out.append(f"{f} {attrs}\n{d.body.strip()}\n{f}")
            self.printed.add(d.id)
        return "\n\n".join(out)

    # ---- document
    def markdown(self) -> str:
        o = self.o
        lines = []
        self.counts = [0, 0]                       # chapters and topics printed, for the title page
        for title, notes, reviews in self.chapters:
            self.chapter_title = title
            body: list[str] = []
            if o.only == "summaries":
                st = [(n, self.statements_of(n)) for n in notes]
                if any(x for _, x in st):
                    body += ["## Definitions and results {.unnumbered .unlisted}", ""]
                    body += [y for n, x in st if x for y in (f"### {n.display_title}", "", x, "")]
                ex = [(n, self.problems(n, n.display_title) if self.filter.shows("exercise") else "") for n in notes]
                if any(p for _, p in ex):
                    body += ["## Exercises {.unnumbered .unlisted}", ""]
                    body += [y for n, p in ex if p for y in (f"### {n.display_title}", "", p, "")]
                self.counts[1] += len({n.id for n, x in st if x} | {n.id for n, p in ex if p})
            else:
                for n in notes:
                    text = self.note_body(n) if o.only == "all" else ""
                    probs = self.problems(n, n.display_title) if self.filter.shows("exercise") else ""
                    if o.only == "exercises" and not probs:
                        continue                   # nothing of this topic to print
                    self.printed.add(n.sec_label)
                    self.counts[1] += 1
                    body += [f"## {n.display_title} {{#{n.sec_label}}}", ""]
                    if text:
                        body += [text, ""]
                    if probs:
                        body += (["### Exercises", ""] if o.only == "all" else []) + [probs, ""]
            syn = [self.problems(rv, "Synthesis problems") for rv in reviews] if self.filter.shows("synthesis") else []
            syn = [x for x in syn if x]
            if syn:
                body += ["## Synthesis problems", ""] + syn + [""]
            if body:                               # chapters left empty are not printed
                self.counts[0] += 1
                lines += [f"# {title}", ""] + body
        if not lines:
            raise SystemExit("nothing to print with these options")
        if o.solutions == "end" and self.sol_groups:
            lines += [self.solutions_markdown(separate=False)]
        out = self.finish("\n".join(lines))
        if o.symbols == "yes":
            out += "\n\n" + self.symbols_markdown()
        if o.index == "yes":
            out += "\n\n" + self.index_markdown()
        return out

    def symbols_markdown(self) -> str:
        """The symbol table: meta/notation.md, section by section."""
        path = ROOT / "meta" / "notation.md"
        if not path.exists():
            return ""
        text = path.read_text(encoding="utf-8")
        text = re.sub(r"^---\n.*?\n---\n", "", text, flags=re.S)
        out = ["# Notation {.unnumbered}", ""]
        started = False
        for line in text.split("\n"):
            m = re.match(r"^## (.*?)\s*(\(`[^)]*`\))?\s*$", line)
            if m:
                started = True
                out += ["", f"## {m.group(1)} {{.unnumbered .unlisted}}", ""]
            elif started and (line.startswith("|") or not line.strip()):
                out.append(line)
        return "\n".join(out)

    def index_markdown(self) -> str:
        """Named definitions and results, alphabetical, with kind, number and page."""
        resolver = refs.Resolver(self.repo)
        entries = []
        for name, bid in self.named:
            if bid not in self.labels:
                continue
            name = REF.sub(lambda m: resolver.title(m.group(1)), name)
            k = kinds.of(bid)
            num = self.numbering.block(bid)
            what = f"{k.word} {num}".strip() if k else num
            key = re.sub(r"^(the|a|an) ", "", re.sub(r"[^a-z0-9 ]", "", name.lower()))
            entries.append((key, name, what, bid))
        if not entries:
            return ""
        out = ["# Index {.unnumbered}", "", "```{=latex}", "\\begin{multicols}{2}\\raggedright\\small\\setlength{\\parskip}{2pt}", "```", ""]
        letter = ""
        for key, name, what, bid in sorted(entries):
            if key[:1] != letter:
                letter = key[:1]
                out += [f"**{letter.upper()}**", ""]
            out += [f"{name}, {what}, p.`\\,\\pageref{{pg:{bid}}}`{{=latex}}", ""]
        out += ["```{=latex}", "\\end{multicols}", "```"]
        return "\n".join(out)

    def finish(self, md: str) -> str:
        """Boxes, numbered titles and captions (numbering.py), and references."""
        named = []
        for d in divs_in(md):
            k = kinds.of(d.id) if d.id else None
            if d.id and k and d.name and (k.numbered or k.doc) and k.prefix not in ("prob", "fig"):
                named.append((d.name, d.id))
        if named:
            self.named = named
        md = transforms.drop_plain_ids(transforms.show_animations(md, key_frames_latex))
        if self.o.style == "color":
            md = boxed(md, self.extra)
        pages = self.o.pagerefs == "yes"
        label = (lambda bid: f"`\\label{{pg:{bid}}}`{{=latex}}") if pages else (lambda bid: "")
        md = transforms.title_blocks(md, self.block_title, lambda bid: f"[]{{#{bid}}}" + label(bid))
        md = italic_results(md)
        md = transforms.caption_figures(md, self.figure_label, lambda bid: f"[]{{#{bid}}}" + label(bid),
                                        opening="\n\n```{=latex}\n\\begin{center}\\small\n```\n",
                                        suffix="\n\n```{=latex}\n\\end{center}\n```")
        md = transforms.brace_scripts(md)
        resolver = refs.Resolver(self.repo)
        nb = self.numbering
        self.labels = set(re.findall(r"\\label\{pg:([^}]+)\}", md))

        def page(r, pages):                          # "(p. 12)" after a reference, when the target has a label
            return f"`~(p.\\,\\pageref{{pg:{r}}})`{{=latex}}" if pages and r in self.labels else ""

        def ref(m, pages=True):
            r = m.group(1)
            rl = resolver.resource_label(r)
            if rl:                                   # resources are not printed: plain text
                return rl
            t = resolver.find(r)
            if t is None:
                return kinds.word(r)
            if self.renumber and not self.selected(t.note):   # no number from outside this document
                return self.outside(t, resolver)
            if t.is_note:
                text = resolver.describe(t)
                return f"[{text}](#{r})" if r in self.printed else text
            numbered = bool(nb.block(r)) or (t.kind is not None and t.kind.prefix == "prob")
            text = nb.label(r, t.note, here[0]) if numbered else resolver.describe(t)
            return f"[{text}](#{r})" + page(r, pages) if r in self.printed else text

        def plain(m):                                # inside a block's title: no links in LaTeX arguments
            out = ref(m, False)
            return re.sub(r"^\[(.*)\]\(#[^)]*\)$", r"\1", out)
        here: list = [None]                          # the note being read, for cross-book labels
        out = []
        for line in md.split("\n"):
            sec = re.match(r"^## .*\{#(sec-[\w-]+)\}\s*$", line)
            if sec:
                t0 = resolver.find(sec.group(1))
                here[0] = t0.note if t0 else None
            out.append(REF.sub(plain, line) if OPEN.match(line) else REF.sub(ref, line))
        return "\n".join(out)

    def selected(self, note) -> bool:
        nb = self.numbering
        return note.id in nb.section or note.id in nb.chapter_of_review

    @staticmethod
    def outside(t, resolver) -> str:
        """A reference to content outside a renumbered document: words, no number."""
        title = getattr(t.note, "title", "") or ""
        if t.is_note:
            return title
        word = t.kind.word if t.kind else ""
        name = REF.sub(lambda m: resolver.title(m.group(1)), t.name or "")
        return f"{word} *{name}*" if name else (f"{word} in *{title}*" if title else word)

    def block_title(self, d) -> str:
        """LaTeX title of a numbered block: 'Theorem 8.1.2 (Name).'; a
        documentation-style block (kinds.Kind.doc) by its name: 'Branch.',
        'git merge', 'Pitfall: Name.'"""
        k = kinds.of(d.id)
        if k and k.doc:
            name = d.name or k.word
            text = f"`{name}`" if k.prefix == "cmd" else f"**{'Pitfall: ' if k.prefix == 'pit' else ''}{name}.**"
            return f"`\\textcolor{{thmheadc}}{{\\upshape `{{=latex}}{text}`}}`{{=latex}}\n\n"
        num = self.numbering.block(d.id)
        word = k.word if k else ""
        name = f" ({d.name})" if d.name else ""
        if d.id in self.extra:
            name += " · *Extra*"
        if self.o.style == "color" and k and k.colour:      # the title is a tinted strip across the box
            return (f"`\\ststrip{{`{{=latex}}**{word}{' ' + num if num else ''}**"
                    f"{name}`}}`{{=latex}}")
        return (f"`\\textcolor{{thmheadc}}{{\\upshape `{{=latex}}**{word}{' ' + num if num else ''}**"
                f"{name}.`}}`{{=latex}}")

    def figure_label(self, d) -> str:
        num = self.numbering.block(d.id)
        return f"**Figure {num}:** " if num else ""


def italic_results(md: str) -> str:
    """Theorems, propositions, lemmas and corollaries in italics, as in LaTeX's
    plain theorem style. Line count is unchanged."""
    lines = md.split("\n")
    results = {k.cls for k in kinds.KINDS if k.group == "result"}
    for d in reversed(divs_in(md)):
        if not results & set(d.classes):
            continue
        i, j = d.line - 1, d.end - 1
        lines[i] += "\n\n```{=latex}\n\\begingroup\\itshape\n```\n"
        lines[j] = "\n```{=latex}\n\\endgroup\n```\n\n" + lines[j]
    return "\n".join(lines)


# a statement whose first line starts a list, a display, a table, a fence or a div
# cannot take the number inline; one whose last line closes one cannot take the source
BLOCK_START = re.compile(r"^\s*([-*+]\s|\d+[.)]\s|\(?[A-Za-z0-9]{1,4}\)\s|#|\$\$|```|~~~|:::|\||>|\\\[|\\begin|<|!\[)")
BLOCK_END = re.compile(r"(^\s*(\$\$|```|~~~|:::|\|)|\$\$\s*$|\\\]\s*$|\\end\{\w+\*?\}\s*$)")


def exercise_block(num: str, side: str, body: str, anchor: str = "") -> str:
    """Textbook layout: '**n.** Statement ...' with the source and level small and
    flush right on the last line. Falls back to a heading line ('n.' left,
    source right) when the statement starts with a list or display."""
    lines = body.split("\n")
    nonblank = [i for i, x in enumerate(lines) if x.strip()]
    if not nonblank or BLOCK_START.match(lines[nonblank[0]]):
        head = f"```{{=latex}}\n\\exercisehead{{{num}}}{{{side}}}\n```\n\n"
        return (anchor + "\n" if anchor else "") + head + body + "\n"
    first, last = nonblank[0], nonblank[-1]
    lines[first] = f"{anchor}`\\exnum{{{num}}}`{{=latex}}{lines[first].lstrip()}"
    if side:
        if BLOCK_END.search(lines[last]):
            lines.append(f"\n```{{=latex}}\n\\exsourceline{{{side}}}\n```")
        else:
            lines[last] = lines[last].rstrip() + f"`\\exsource{{{side}}}`{{=latex}}"
    return "\n".join(lines) + "\n"


LONG_BOX = 40        # source lines; a longer box may split across pages


def boxed(md: str, extra: frozenset | set = frozenset()) -> str:
    """Wrap each top-level definition, result and example (with the proof that
    follows it) in a coloured box, like the website."""
    lines = md.split("\n")
    units: list[list] = []
    for d in divs_in(md):
        if d.depth:
            continue
        if d.has("proof") and not d.has("remark") and units and units[-1][2] == d.line - 2:
            units[-1][2] = d.end - 1
            continue
        k = kinds.of(d.id)
        if k and k.colour:
            units.append([k.colour, d.line - 1, d.end - 1, d.id in extra])
    for color, a, b, is_extra in reversed(units):
        env = "stboxl" if b - a > LONG_BOX else "stbox"
        lines[b + 1:b + 1] = ["", "```{=latex}", f"\\end{{{env}}}", "```"]
        lines[a:a] = ["```{=latex}", f"\\begin{{{env}}}" + ("[extrabar]" if is_extra else "") + f"{{{color}}}", "```", ""]
    return "\n".join(lines)


# ---------------------------------------------------------------- render
