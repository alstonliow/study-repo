#!/usr/bin/env python3
"""Build PDFs of the notes with Quarto and LaTeX (meta/SPEC.md §15).

    python3 build/make_pdf.py [options]          # one PDF (or --tex: its LaTeX source)

The website's PDF page writes these commands for any selection. Nothing builds
PDFs automatically.

Options
  --scope book | branch:<branch id> | course:<course id>     (default: book)
  --solutions inline | end | separate | none                 (default: end)
  --extra include | omit      content outside a course's scope; needs a course,
                              from --scope course:... or --course   (default: include)
  --course <course id>        course that defines "extra" for book or branch scope
  --branches a,b,...          with book scope: only these branches (ids or last part)
  --chapters 1,3,...          with course scope: only these course chapters
  --notes id,id,...           only these knowledge points (within the scope)
  --include TYPES             block types to print, comma-separated, from
                              def,result,proof,example,remark,figure,exercise,synthesis
                              (default: all of them)
  --toc yes | no              table of contents                      (default: yes)
  --only all | summaries | exercises                         (default: all)
  --level easy,medium,hard,unrated   which exercises to print (default: all)
  --solved all | yes | no     exercises with a solution (yes), without (no) (default: all)
  --paper a4 | letter                                        (default: a4)
  --layout book | document    book: chapters start on a new page, two-sided, title
                              page; document: article style, compact (default: book)
  --margin <cm>               page margins in centimetres            (default: 2.2)
  --style color | plain       color: the website's look (coloured left rule and tint
                              for definitions, results and examples; grey exercises);
                              plain: black and white                  (default: color)
  --title <text>              title of the document (default: from the selection)
  --name <file name>          output name without .pdf (default: from the options)
  --keep                      keep the generated .qmd/.tex next to the PDF
  --tex                       write the LaTeX source instead of a PDF: the folder
                              out/pdf/<name>-tex/ with <name>.tex, study.sty (the
                              preamble) and latexmkrc; run latexmk there
  --markdown-only             write out/pdf/<name>.qmd only, no LaTeX (used by tests)

Output: out/pdf/<name>.pdf (and <name>-solutions.pdf with --solutions separate);
with --tex, out/pdf/<name>-tex/ (and <name>-solutions-tex/).
Figures use the shared styles in build/figures.tex; algorithms use the
`algorithmic` package. References to content that is not printed become plain
text. Read-only with respect to notes/; never runs git.
"""

from __future__ import annotations

import argparse
import re
import shutil
import subprocess
import sys
from pathlib import Path

import yaml

import kinds
from model import ROOT, load

OUT = ROOT / "out" / "pdf"
FIGURES = (Path(__file__).resolve().parent / "figures.tex").read_text(encoding="utf-8")
HEADER = FIGURES + r"""
\usepackage{algorithm}
\usepackage{algorithmic}
\providecommand{\INPUT}{\item[\textbf{Input:}]}
\providecommand{\OUTPUT}{\item[\textbf{Output:}]}
% exercises in the text: "n." in bold (accent colour in the colour style), source
% and level small and italic on the right; space between exercises, no boxes
\providecommand{\exercisecolor}{black}
\newcommand{\exercisehead}[2]{\par\bigskip\noindent
  {\bfseries\color{\exercisecolor}#1.}\hfill{\small\itshape #2}\par\nopagebreak\smallskip}
% solutions sections: the statement again, in a grey box as on the website
\usepackage[most]{tcolorbox}
\definecolor{probbg}{HTML}{F1EFEA}
\newtcolorbox{probbox}{enhanced, breakable, frame hidden, sharp corners, boxrule=0pt,
  colback=probbg, left=8pt, right=8pt, top=5pt, bottom=5pt, before skip=4pt, after skip=8pt}
% numbered titles are written by numbering.py; thmheadc colours them
\colorlet{thmheadc}{black}
"""
# --style color: the website's look. Colours are the ones in figures.tex
# (defc blue, thmc terracotta, exc green), so web, figures and PDF match.
COLOR_HEADER = r"""
\newtcolorbox{stbox}[1]{enhanced, breakable, frame hidden, sharp corners, boxrule=0pt,
  colback=#1!5!white, borderline west={2pt}{0pt}{#1}, left=8pt, right=6pt, top=3pt, bottom=3pt,
  before skip=8pt, after skip=8pt, before upper={\colorlet{thmheadc}{#1}}}
\renewcommand{\exercisecolor}{thmc}
"""
LEVELS = ("easy", "medium", "hard", "unrated")
TYPES = tuple(g for g, _ in kinds.GROUPS)

from book import Book  # noqa: E402


class Options(argparse.Namespace):
    scope = "book"
    solutions = "end"
    extra = "include"
    course = None
    only = "all"
    level = ",".join(LEVELS)
    paper = "a4"
    style = "color"
    layout = "book"
    margin = 2.2
    name: str | None = None
    title: str | None = None
    solved = "all"
    keep = False
    tex = False
    markdown_only = False
    branches = ""
    chapters = ""
    notes = ""
    include = ",".join(("def", "result", "proof", "example", "remark", "figure", "exercise", "synthesis"))
    toc = "yes"


def parse(argv: list[str]) -> Options:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--scope", default="book")
    ap.add_argument("--solutions", choices=["inline", "end", "separate", "none"], default="end")
    ap.add_argument("--extra", choices=["include", "omit"], default="include")
    ap.add_argument("--course")
    ap.add_argument("--only", choices=["all", "summaries", "exercises"], default="all")
    ap.add_argument("--level", default=",".join(LEVELS))
    ap.add_argument("--paper", choices=["a4", "letter"], default="a4")
    ap.add_argument("--style", choices=["color", "plain"], default="color")
    ap.add_argument("--layout", choices=["book", "document"], default="book")
    ap.add_argument("--margin", type=float, default=2.2)
    ap.add_argument("--name")
    ap.add_argument("--title")
    ap.add_argument("--solved", choices=["all", "yes", "no"], default="all")
    ap.add_argument("--keep", action="store_true")
    ap.add_argument("--tex", action="store_true")
    ap.add_argument("--markdown-only", action="store_true")
    ap.add_argument("--branches", default="")
    ap.add_argument("--chapters", default="")
    ap.add_argument("--notes", default="")
    ap.add_argument("--include", default=Options.include)
    ap.add_argument("--toc", choices=["yes", "no"], default="yes")
    return ap.parse_args(argv, namespace=Options())


def default_name(o: Options) -> str:
    parts = [o.scope.replace("course:", "").replace("branch:", "branch-").replace("/", "-")]
    if o.branches:
        bs = [b.strip().rsplit("/", 1)[-1] for b in o.branches.split(",") if b.strip()]
        parts = bs[:3] + ([f"and-{len(bs) - 3}-more"] if len(bs) > 3 else [])
    if o.chapters:
        parts.append("ch" + "-".join(x.strip() for x in o.chapters.split(",") if x.strip()))
    if o.notes:
        parts.append("selection")
    if o.only != "all":
        parts.append(o.only)
    if o.extra == "omit":
        parts.append("no-extra")
    if o.solutions != "end":
        parts.append(f"solutions-{o.solutions}")
    if set(o.level.split(",")) != set(LEVELS):
        parts.append(o.level.replace(",", "-"))
    if o.solved != "all":
        parts.append("solved" if o.solved == "yes" else "unsolved")
    if o.paper != "a4":
        parts.append(o.paper)
    if o.style != "color":
        parts.append(o.style)
    if o.layout != "book":
        parts.append(o.layout)
    if o.margin != 2.2:
        parts.append(f"margin{o.margin:g}")
    return "-".join(parts)


def render(md: str, title: str, name: str, o: Options) -> Path:
    if o.markdown_only:
        dest = OUT / f"{name}.qmd"
        dest.write_text(f"% {title}\n\n" + md, encoding="utf-8")
        return dest
    work = OUT / f"{name}.build"
    if work.exists():
        shutil.rmtree(work)
    work.mkdir(parents=True)
    header = HEADER + (COLOR_HEADER if o.style == "color" else "")
    if o.tex:                                    # a self-contained folder: main .tex + study.sty + latexmkrc
        (work / "study.sty").write_text(
            "\\NeedsTeXFormat{LaTeX2e}\n\\ProvidesPackage{study}[Study notes preamble]\n"
            + re.sub(r"\\usepackage(?=[\[{])", r"\\RequirePackage", header) + "\n\\endinput\n", encoding="utf-8")
        (work / "latexmkrc").write_text("$pdf_mode = 5;   # xelatex\n", encoding="utf-8")
    else:
        (work / "header.tex").write_text(header, encoding="utf-8")
    front = {"title": title, "format": {("latex" if o.tex else "pdf"): {
        "documentclass": "book" if o.layout == "book" else "article",
        "geometry": (["inner=" + str(o.margin + 0.4) + "cm", "outer=" + str(o.margin) + "cm"]
                     if o.layout == "book" else ["left=" + str(o.margin) + "cm", "right=" + str(o.margin) + "cm"])
                    + ["top=" + str(o.margin + 0.3) + "cm", "bottom=" + str(o.margin + 0.5) + "cm"],
        "papersize": o.paper, "toc": o.toc == "yes", "toc-depth": 2,
        "number-sections": False, "toc-title": "Contents", "pdf-engine": "xelatex",
        "include-in-header": {"text": "\\usepackage{study}"} if o.tex else "header.tex",
        "fontsize": "11pt", "linkcolor": "black", "urlcolor": "black", "colorlinks": True,
        "keep-tex": bool(o.keep)}},
        "crossref": {"chapters": False}}
    qmd = work / f"{name}.qmd"
    qmd.write_text("---\n" + yaml.safe_dump(front, allow_unicode=True, sort_keys=False) + "---\n\n" + md,
                   encoding="utf-8")
    if o.tex:                                    # LaTeX source only, no compilation
        r = subprocess.run(["quarto", "render", qmd.name, "--to", "latex"], cwd=work, capture_output=True, text=True)
        if r.returncode != 0 or not (work / f"{name}.tex").exists():
            print("\n".join((r.stdout + r.stderr).strip().splitlines()[-25:]), file=sys.stderr)
            raise SystemExit(f"LaTeX build failed for {name} (sources kept in {work})")
        qmd.unlink()
        dest_dir = OUT / f"{name}-tex"
        if dest_dir.exists():
            shutil.rmtree(dest_dir)
        work.rename(dest_dir)
        return dest_dir / f"{name}.tex"
    r = subprocess.run(["quarto", "render", qmd.name, "--to", "pdf"], cwd=work, capture_output=True, text=True)
    pdf = work / f"{name}.pdf"
    if r.returncode != 0 or not pdf.exists():
        log = (r.stdout + r.stderr).strip().splitlines()
        print("\n".join(log[-25:]), file=sys.stderr)
        raise SystemExit(f"PDF build failed for {name} (sources kept in {work})")
    dest = OUT / f"{name}.pdf"
    shutil.copy2(pdf, dest)
    if not o.keep:
        shutil.rmtree(work)
    return dest


def build(o: Options) -> list[Path]:
    repo = load()
    book = Book(repo, o)
    name = o.name or default_name(o)
    title = o.title or book.default_title()
    kind = {"all": "", "summaries": "Summaries", "exercises": "Exercises"}[o.only]
    out = [render(book.markdown(), title + (f" — {kind}" if kind and not o.title else ""), name, o)]
    if o.solutions == "separate" and book.sol_groups:
        sol_title = title + (f" — {kind}, solutions" if kind and not o.title else " — Solutions")
        out.append(render(book.finish(book.solutions_markdown(separate=True)), sol_title, name + "-solutions", o))
    return out


def main(argv: list[str]) -> int:
    o = parse(argv)
    OUT.mkdir(parents=True, exist_ok=True)
    for path in build(o):
        print(f"wrote {path.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
