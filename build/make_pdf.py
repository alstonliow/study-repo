#!/usr/bin/env python3
"""Build PDFs of the notes with Quarto and LaTeX (meta/SPEC.md §15).

    python3 build/make_pdf.py [options]          # one PDF (or --tex: its LaTeX source)

The website's PDF page writes these commands for any selection. Nothing builds
PDFs automatically.

Options
  --scope book | branch:<branch id> | course:<course id>     (default: book)
  --solutions inline | end | separate | none                 (default: end)
  --extra include | omit | mark
                              content outside a course's scope: include (mixed in,
                              unmarked), omit, or mark (mixed in, marked "Extra":
                              a grey bar and tag on blocks, "extra" beside
                              exercises); omit and mark need a course, from
                              --scope course:... or --course        (default: include)
  --course <course id>        course that defines "extra" for book or branch scope
  --branches a,b,...          with book scope: only these branches (ids or last part)
  --chapters 1,3,...          with course scope: only these course chapters
  --notes id,id,...           only these knowledge points (within the scope)
  --include TYPES             block types to print, comma-separated, from
                              def,result,proof,example,remark,figure,exercise,synthesis
                              (default: all of them)
  --toc yes | no              table of contents                      (default: yes)
  --numbering auto | original | new
                              original: the website's numbers; new: chapters 1, 2, ...
                              in print order, references to content not printed
                              without numbers; auto: original for the whole
                              collection or a course, new for chosen branches or
                              notes                                  (default: auto)
  --only all | summaries | exercises                         (default: all)
  --level easy,medium,hard,unrated   which exercises to print (default: all)
  --solved all | yes | no     exercises with a solution (yes), without (no) (default: all)
  --pagerefs yes | no         "(p. 12)" after each reference and "solution p. 12" beside
                              exercises whose solutions are at the end (default: yes)
  --symbols yes | no          table of notation (meta/notation.md) at the end (default: no)
  --index yes | no            index of named definitions and results (default: no)
  --print yes | no            for printing: black and white (also figures), binding
                              margin of 1 cm unless --binding is given (default: no)
  --binding <cm>              extra inner margin for binding              (default: 0)
  --paper a4 | letter                                        (default: a4)
  --layout book | document    book: chapters start on a new page, two-sided, title
                              page; document: article style, compact (default: book)
  --margin <cm>               side margins in centimetres            (default: 3)
  --font cm | pagella | stix  cm: New Computer Modern; pagella: Palatino-like;
                              stix: Times-like; text and maths match  (default: cm)
  --openright yes | no        book layout: chapters start on a right-hand page,
                              leaving blank pages                     (default: no)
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
`algorithmic` package. Nothing runs past the margins: code lines wrap and a
display wider than the line breaks before its relations, at full size
(build/pdf-fit.tex with the filter build/pdf-fit.lua). References to content
that is not printed become plain text. Read-only with respect to notes/; never runs git.
"""

from __future__ import annotations

import argparse
import re
from datetime import date
import shutil
import subprocess
import sys
from pathlib import Path

import yaml

import kinds
import transforms
from model import ROOT, load

OUT = ROOT / "out" / "pdf"
BUILD = Path(__file__).resolve().parent
FIGURES = (BUILD / "figures.tex").read_text(encoding="utf-8")
# keeping text inside the margins: LaTeX side (preamble) and the Pandoc filter
# that marks where displays may break
FIT = (BUILD / "pdf-fit.tex").read_text(encoding="utf-8")
FIT_FILTER = BUILD / "pdf-fit.lua"
HEADER = FIGURES + FIT + r"""
\usepackage{graphicx}
\usepackage{algorithm}
\usepackage{algorithmic}
\providecommand{\INPUT}{\item[\textbf{Input:}]}
\providecommand{\OUTPUT}{\item[\textbf{Output:}]}
\usepackage{needspace}
\usepackage{multicol}
% no single first or last lines of a paragraph alone on a page
\clubpenalty=10000 \widowpenalty=10000 \displaywidowpenalty=10000
\usepackage{titlesec}
\usepackage{fancyhdr}
\usepackage{titling}
\usepackage[most]{tcolorbox}
% ---- exercises: "n." in bold (accent colour in the colour style) starting the
% statement; source and level small and italic, flush right on its last line.
% \exercisehead is the fallback when a statement starts with a list or display.
\providecommand{\exercisecolor}{black}
\makeatletter
\newcommand{\exbreak}{\par\if@nobreak\else\addvspace{\medskipamount}\needspace{3\baselineskip}\fi}
\makeatother
\newcommand{\exnum}[1]{{\bfseries\color{\exercisecolor}#1.}\enspace}
\newcommand{\exsource}[1]{{\unskip\nobreak\hfil\penalty50\hskip1.5em\hbox{}\nobreak\hfill\hbox{\small\itshape #1}}}
\newcommand{\exsourceline}[1]{\par\nopagebreak{\raggedleft\small\itshape #1\par}}
\newcommand{\exercisehead}[2]{\exbreak\noindent{\bfseries\color{\exercisecolor}#1.}\hfill{\small\itshape #2}\par\nopagebreak}
% solutions sections: the statement again, in a grey box as on the website
\definecolor{probbg}{HTML}{F1EFEA}
\newtcolorbox{probbox}{enhanced, unbreakable, frame hidden, sharp corners, boxrule=0pt,
  colback=probbg, left=11pt, right=11pt, top=8pt, bottom=8pt, before skip=12pt, after skip=8pt,
  fontupper=\linespread{1.18}\selectfont, before={\par\needspace{5\baselineskip}}}
% ---- spacing: a little more leading; list items not packed together
\linespread{1.08}
\AtBeginDocument{\renewcommand{\tightlist}{\setlength{\itemsep}{3pt}\setlength{\parskip}{0pt}}}
% numbered titles are written by numbering.py; thmheadc colours them
\colorlet{thmheadc}{black}
% ---- headings: chapter (book) or top level (document) large with a thin rule
\colorlet{rulec}{black!25}
\titleformat{\subsubsection}{\normalfont\normalsize\bfseries}{}{0pt}{}
\titlespacing*{\subsubsection}{0pt}{2.5ex plus 1ex minus .2ex}{0.8ex plus .2ex}
\makeatletter
\@ifundefined{chapter}{%
  \titleformat{\section}{\normalfont\LARGE\bfseries}{}{0pt}{}[\vspace{3pt}{\color{rulec}\titlerule[0.6pt]}]
  \titlespacing*{\section}{0pt}{5ex plus 1ex minus .2ex}{2.5ex plus .3ex}
  \titleformat{\subsection}{\normalfont\Large\bfseries}{}{0pt}{}
  \titlespacing*{\subsection}{0pt}{3.5ex plus 1ex minus .2ex}{1.2ex plus .2ex}
  \renewcommand{\sectionmark}[1]{\markboth{#1}{}}
  \renewcommand{\subsectionmark}[1]{\markright{#1}}
  \newcommand{\studytitleskip}{0pt}
  \newcommand{\studytitlefont}{\fontsize{22}{27}\selectfont\bfseries}
}{%
  \titleformat{\chapter}[block]{\normalfont\fontsize{26}{31}\selectfont\bfseries}{}{0pt}{}[\vspace{6pt}{\color{rulec}\titlerule[0.8pt]}]
  \titlespacing*{\chapter}{0pt}{0pt}{32pt}
  \titleformat{\section}{\normalfont\Large\bfseries}{}{0pt}{}
  \titlespacing*{\section}{0pt}{4.5ex plus 1ex minus .2ex}{1.8ex plus .2ex}
  \titleformat{\subsection}{\normalfont\large\bfseries}{}{0pt}{}
  \titlespacing*{\subsection}{0pt}{3ex plus 1ex minus .2ex}{1ex plus .2ex}
  \renewcommand{\chaptermark}[1]{\markboth{#1}{}}
  \renewcommand{\sectionmark}[1]{\markright{#1}}
  \newcommand{\studytitleskip}{0.25\textheight}
  \newcommand{\studytitlefont}{\fontsize{30}{36}\selectfont\bfseries}
}
\makeatother
% ---- no blank pages unless the class asks for openright (also after the contents)
\makeatletter
\@ifundefined{if@openright}{}{\if@openright\else\let\cleardoublepage\clearpage\fi}
\makeatother
% ---- running heads: chapter on the left, topic on the right; page number below
\pagestyle{fancy}
\fancyhf{}
\renewcommand{\headrulewidth}{0pt}
\fancyhead[LE,L]{\small\itshape\nouppercase{\leftmark}}
\fancyhead[RO,R]{\small\itshape\nouppercase{\rightmark}}
\fancyfoot[C]{\small\thepage}
\fancypagestyle{plain}{\fancyhf{}\fancyfoot[C]{\small\thepage}}
% ---- title: title, a rule, what the document holds, the date
\providecommand{\studysubtitle}{}
\pretitle{\begin{center}\vspace*{\studytitleskip}\studytitlefont}
\posttitle{\par\end{center}\vspace{4pt}{\centering\color{rulec}\rule{0.3\textwidth}{0.8pt}\par}
  \vspace{8pt}{\centering\large\studysubtitle\par}}
\preauthor{}\postauthor{}
\predate{\vspace{6pt}\begin{center}\normalsize\itshape}\postdate{\end{center}}
"""
# --font: text and maths fonts with Greek letters (σ, π in titles and text)
FONTS = {
    "cm": r"""\setmainfont{NewCM10}[Extension=.otf, UprightFont=*-Regular, ItalicFont=*-Italic,
  BoldFont=*-Bold, BoldItalicFont=*-BoldItalic]
\setmathfont{NewCMMath-Regular.otf}
""",
    "pagella": r"""\setmainfont{texgyrepagella}[Extension=.otf, UprightFont=*-regular, ItalicFont=*-italic,
  BoldFont=*-bold, BoldItalicFont=*-bolditalic]
\setmathfont{texgyrepagella-math.otf}
""",
    "stix": r"""\setmainfont{STIXTwoText}[Extension=.otf, UprightFont=*-Regular, ItalicFont=*-Italic,
  BoldFont=*-Bold, BoldItalicFont=*-BoldItalic]
\setmathfont{STIXTwoMath-Regular.otf}
""",
}
FONT_COMMON = r"""\setsansfont{NewCMSans10}[Extension=.otf, UprightFont=*-Book, ItalicFont=*-BookOblique,
  BoldFont=*-Bold, BoldItalicFont=*-BoldOblique]
\setmonofont{NewCMMono10}[Extension=.otf, UprightFont=*-Book, ItalicFont=*-BookItalic,
  BoldFont=*-Bold, BoldItalicFont=*-BoldOblique]
"""
MARGIN = 3.0
# --style color: the website's look. Colours are the ones in figures.tex
# (defc blue, thmc terracotta, exc green), so web, figures and PDF match.
COLOR_HEADER = r"""
\tcbset{extrabar/.style={borderline west={3pt}{0pt}{black!55}}}
% a box that fits on a page never splits: it moves whole to the next page;
% stboxl (a box longer than a page, chosen by build/book.py) may split
\newtcolorbox{stbox}[2][]{enhanced, unbreakable, frame hidden, sharp corners, boxrule=0pt,
  colback=#2!7!white, left=12pt, right=11pt, top=0pt, bottom=8pt,
  before skip=12pt, after skip=12pt, fontupper=\linespread{1.18}\selectfont,
  before upper={\colorlet{thmheadc}{#2}}, #1}
\newtcolorbox{stboxl}[2][]{enhanced, breakable, frame hidden, sharp corners, boxrule=0pt,
  colback=#2!7!white, left=12pt, right=11pt, top=0pt, bottom=8pt,
  before skip=12pt, after skip=12pt, fontupper=\linespread{1.18}\selectfont,
  before upper={\colorlet{thmheadc}{#2}}, #1}
% the title of a definition, result or example: a strip across the top of its box
\newcommand{\ststrip}[1]{\par\noindent\makebox[\linewidth][l]{\hspace*{-12pt}\setlength{\fboxsep}{6pt}%
  \colorbox{thmheadc!22}{\parbox{\dimexpr\linewidth+23pt-12pt\relax}{\raggedright\upshape\color{thmheadc!80!black}#1}}}%
  \par\nobreak\vskip 7pt\noindent\ignorespaces}
\renewcommand{\exercisecolor}{thmc}
"""
LEVELS = ("easy", "medium", "hard", "unrated")
TYPES = tuple(g for g, _ in kinds.GROUPS)

from book import Book  # noqa: E402


class Options(argparse.Namespace):
    scope = "book"
    solutions = "end"
    extra = "include"
    pagerefs = "yes"
    symbols = "no"
    index = "no"
    print = "no"
    binding: float = -1.0                      # negative: not given
    course = None
    only = "all"
    level = ",".join(LEVELS)
    paper = "a4"
    style = "color"
    layout = "book"
    margin = MARGIN
    font = "cm"
    openright = "no"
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
    numbering = "auto"


def parse(argv: list[str]) -> Options:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--scope", default="book")
    ap.add_argument("--solutions", choices=["inline", "end", "separate", "none"], default="end")
    ap.add_argument("--extra", choices=["include", "omit", "mark"], default="include")
    ap.add_argument("--pagerefs", choices=["yes", "no"], default="yes")
    ap.add_argument("--symbols", choices=["yes", "no"], default="no")
    ap.add_argument("--index", choices=["yes", "no"], default="no")
    ap.add_argument("--print", choices=["yes", "no"], default="no")
    ap.add_argument("--binding", type=float, default=-1.0)
    ap.add_argument("--course")
    ap.add_argument("--only", choices=["all", "summaries", "exercises"], default="all")
    ap.add_argument("--level", default=",".join(LEVELS))
    ap.add_argument("--paper", choices=["a4", "letter"], default="a4")
    ap.add_argument("--style", choices=["color", "plain"], default="color")
    ap.add_argument("--layout", choices=["book", "document"], default="book")
    ap.add_argument("--margin", type=float, default=MARGIN)
    ap.add_argument("--font", choices=sorted(FONTS), default="cm")
    ap.add_argument("--openright", choices=["yes", "no"], default="no")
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
    ap.add_argument("--numbering", choices=["auto", "original", "new"], default="auto")
    o = ap.parse_args(argv, namespace=Options())
    if o.print == "yes":                       # print version: black and white, room for binding
        o.style = "plain"
        if o.binding < 0:
            o.binding = 1.0
    o.binding = max(o.binding, 0.0)
    return o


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
    if o.extra == "mark":
        parts.append("extra-marked")
    if o.print == "yes":
        parts.append("print")
    if o.binding and o.print != "yes":
        parts.append(f"binding{o.binding:g}")
    if o.symbols == "yes":
        parts.append("symbols")
    if o.index == "yes":
        parts.append("index")
    if o.pagerefs == "no":
        parts.append("nopages")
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
    if o.margin != MARGIN:
        parts.append(f"margin{o.margin:g}")
    if o.font != "cm":
        parts.append(o.font)
    return "-".join(parts)


def render(md: str, title: str, name: str, o: Options, subtitle: str = "") -> Path:
    if o.markdown_only:
        dest = OUT / f"{name}.qmd"
        dest.write_text(f"% {title}\n\n" + md, encoding="utf-8")
        return dest
    work = OUT / f"{name}.build"
    if work.exists():
        shutil.rmtree(work)
    work.mkdir(parents=True)
    header = HEADER + FONTS[o.font] + FONT_COMMON + (COLOR_HEADER if o.style == "color" else "")
    per_doc = {"text": "\\renewcommand{\\studysubtitle}{" + transforms.tex_escape(subtitle) + "}"}
    if o.tex:                                    # a self-contained folder: main .tex + study.sty + latexmkrc
        (work / "study.sty").write_text(
            "\\NeedsTeXFormat{LaTeX2e}\n\\ProvidesPackage{study}[Study notes preamble]\n"
            + re.sub(r"\\usepackage(?=[\[{])", r"\\RequirePackage",
                     re.sub(r"(?m)^\\make(atletter|atother)\n", "", header))   # @ is a letter in a .sty
            + "\n\\endinput\n", encoding="utf-8")
        (work / "latexmkrc").write_text("$pdf_mode = 5;   # xelatex\n", encoding="utf-8")
    else:
        (work / "header.tex").write_text(header, encoding="utf-8")
    front = {"title": title, "date": date.today().isoformat(), "date-format": "D MMMM YYYY", "format": {("latex" if o.tex else "pdf"): {
        "documentclass": "book" if o.layout == "book" else "article",
        "classoption": (["openright" if o.openright == "yes" else "openany"] if o.layout == "book" else [])
                       + (["gray"] if o.print == "yes" else []),      # gray: xcolor prints every colour in grey
        "geometry": (["inner=" + f"{o.margin + 0.4 + o.binding:g}" + "cm", "outer=" + str(o.margin) + "cm"]
                     if o.layout == "book" else ["left=" + f"{o.margin + o.binding:g}" + "cm", "right=" + str(o.margin) + "cm"])
                    + [f"top={o.margin - 0.2:g}cm", f"bottom={o.margin + 0.2:g}cm"],
        "papersize": o.paper, "toc": o.toc == "yes", "toc-depth": 2,
        "number-sections": False, "toc-title": "Contents", "pdf-engine": "xelatex",
        "include-in-header": [{"text": "\\usepackage{study}"} if o.tex else "header.tex", per_doc],
        "fontsize": "11pt", "linkcolor": "black", "urlcolor": "black", "colorlinks": True,
        "keep-tex": bool(o.keep), "latex-clean": False}},
        "filters": ["quarto", str(FIT_FILTER)],   # after Quarto: cross-references resolved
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
    check_log(work / f"{name}.log", name)
    if not o.keep:
        shutil.rmtree(work)
    return dest


def check_log(log: Path, name: str) -> None:
    """After a build: boxes or lines that run off the page, undefined references.
    Prints a summary and never fails the build. Single first or last lines of a
    paragraph cannot occur: the preamble forbids them (widow and club penalties)."""
    if not log.exists():
        return
    text = log.read_text(encoding="utf-8", errors="replace")
    pages = sorted({int(pg) for _, pg in re.findall(
        r"Overfull \\vbox \(([\d.]+)pt too high\) has occurred while \\output is active \[(\d+)", text)})
    wide = re.findall(r"Overfull \\hbox \(([\d.]+)pt too wide\)", text)
    wide = [w for w in wide if float(w) > 5]
    undefined = len(set(re.findall(r"Reference `([^']+)' on page \d+ undefined", text)))
    problems = []
    if pages:
        problems.append("boxes taller than a page on page " + ", ".join(map(str, pages)))
    if wide:
        problems.append(f"{len(wide)} lines more than 5pt past the margin")
    if undefined:
        problems.append(f"{undefined} undefined references")
    print(f"check {name}: " + ("; ".join(problems) if problems else "no overflow, no undefined references"))


def build(o: Options) -> list[Path]:
    repo = load()
    book = Book(repo, o)
    name = o.name or default_name(o)
    title = o.title or book.default_title()
    md = book.markdown()
    out = [render(md, title, name, o, book.subtitle())]
    if o.solutions == "separate" and book.sol_groups:
        out.append(render(book.finish(book.solutions_markdown(separate=True)), title + " — Solutions",
                          name + "-solutions", o, book.subtitle(solutions_file=True)))
    return out


def main(argv: list[str]) -> int:
    o = parse(argv)
    OUT.mkdir(parents=True, exist_ok=True)
    for path in build(o):
        print(f"wrote {path.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
