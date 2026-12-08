---
title: "Finding Files and Code"
sources: [missing20-2, missing26-1]
requires: [cs/shell/streams-and-pipes, cs/shell/quoting-and-expansion]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (2020 Lecture 2, 2026 Lecture 1: find, grep, xargs, locate, history); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-find to cmd-find, def-grep-search to cmd-grep, def-xargs to cmd-xargs, exm-xargs-spaces to ses-find-demo. -->

Finding a file, or the place in a code base where something is used, is one of the most repeated tasks in programming. Every Unix system ships two tools for it, `find` for file names and attributes and `grep` for contents, and the faster modern replacements (`fd`, `rg`) follow the same ideas.

## Commands

::: {#cmd-find .command name="find"}

`find <dir> <tests> <action>` walks the directory tree under `dir` recursively and applies the *tests* to every entry; all tests must hold (an implicit "and"). The default action prints the path.

`-name '<pat>'`
: the file name matches the glob `pat` (`-iname` ignores case); quote the pattern so that `find` and not the shell expands it (@cpt-shell-expansions)

`-path '<pat>'`
: the whole path matches `pat`

`-type f`, `-type d`
: the entry is a regular file, a directory

`-mtime -<n>`, `-mtime +<n>`
: modified less than, more than `n` days ago

`-size +<n>`
: larger than `n`, with a unit such as `k` or `M`

`-exec <cmd> {} \;`
: run `cmd` once per match with `{}` replaced by its path; with `+` instead of `\;` run it once with as many paths as fit

`-print0`, `-delete`
: print paths ending in a null character (for `xargs -0`); delete each match

:::

::: {#cmd-grep .command name="grep"}

`grep [<flags>] <pattern> <file>...` prints the lines that match a regular expression (@sec-cs-data-wrangling-regex-in-practice).

`-r`
: search the files under a directory recursively

`-n`
: print line numbers

`-l`
: print only the names of files with a match

`-i`
: ignore case

`-v`
: print the lines that do *not* match

`-C <n>`
: print `n` lines of context before and after each match

`-q`
: print nothing; report only through the exit status (@cpt-exit-status)

:::

`rg` (ripgrep) does the same faster, skips files listed in `.gitignore` and searches recursively by default.

::: {#cmd-xargs .command name="xargs"}

`xargs <cmd>` reads words from stdin and runs `cmd` with them as arguments, as few times as possible. It bridges programs that *print* file names (`find`, `grep -l`) and programs that take file names as *arguments* (`wc`, `rm`, `tar`).

`-0`
: split the input at the null character instead of whitespace, matching `find -print0`

`-n <k>`
: pass at most `k` arguments per run

:::

::: {#fig-finding-files-and-code-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (f) at (0,0) {\texttt{find . -print0}};
\node[box] (x) at (4.4,0) {\texttt{xargs -0 wc -l}};
\node[hl box] (w) at (8.6,0) {\texttt{wc -l p1 p2 p3}};
\draw[->, emph] (f) -- node[lab, above] {\texttt{p1\textbackslash 0p2\textbackslash 0p3\textbackslash 0}} (x);
\draw[->] (x) -- node[lab, above] {arguments} (w);
\node[tick] at (0,-0.75) {paths on stdout};
\node[tick] at (8.6,-0.75) {one run, three arguments};
\end{tikzpicture}
\end{center}
```

`xargs` turns lines (here, null-terminated paths) on stdin into arguments of a single command

:::


`locate name` answers from a database of file names that `updatedb` rebuilds periodically: it is much faster than `find` but may miss recent files and knows only names, not sizes or dates. `history | grep word` searches the shell's history, and Ctrl-R searches it interactively, most recent match first.

## Walkthrough

::: {#ses-find-demo .session name="File names with spaces"}

The tree has `src/a.py` (three lines, one of them a `TODO`), `src/test/my test.py` and `src/notes.txt`. `find` selects by name and path; the unquoted name must not be globbed by the shell, hence the quotes:

```
$ find . -name '*.py' -type f | sort
./src/a.py
./src/test/my test.py
$ find . -path '*/test/*.py'
./src/test/my test.py
$ find . -name '*.py' | xargs wc -l
wc: ./src/test/my: open: No such file or directory
wc: test.py: open: No such file or directory
       3 ./src/a.py
       3 total
$ find . -name '*.py' -print0 | xargs -0 wc -l
       1 ./src/test/my test.py
       3 ./src/a.py
       4 total
$ grep -rn TODO .
./src/notes.txt:1:TODO fix
./src/a.py:3:import os # TODO later
$ grep -rl TODO .
./src/notes.txt
./src/a.py
$ grep -c b src/a.py
1
$ grep -v b src/a.py
a
import os # TODO later
$ find . -name '*.py' -exec wc -l {} +
       1 ./src/test/my test.py
       3 ./src/a.py
       4 total
```

The plain `xargs` split `./src/test/my test.py` at the space into two arguments that `wc` could not open, and the total counted only the one file it found. With `-print0` and `-0` each path stayed whole, as with `-exec ... {} +`. `grep -rn` and `-rl` located both `TODO` lines, with and without the line numbers.

:::

## Pitfalls

::: {#pit-xargs-spaces .pitfall name="xargs splits at spaces"}

File names with spaces or quotes break `find | xargs`. Use `find -print0 | xargs -0`, or `-exec ... {} +`.

:::

::: {#pit-unquoted-name-glob .pitfall name="An unquoted -name pattern"}

`find . -name *.py` is expanded by the shell if a `.py` file exists in the current directory, and `find` then receives file names instead of a pattern. Write `-name '*.py'`.

:::

::: {#pit-find-delete-order .pitfall name="-delete before the tests"}

`find . -delete -name '*.tmp'` deletes everything: the tests are applied in order. Put `-delete` last, and run the command with `-print` first.

:::

::: {.callout-note collapse="true" title="Optional: fd and rg"}

`fd pattern` matches file names as a regular expression and skips ignored files; `rg pattern dir` searches contents. Both print results in the same `path:line:text` form as `grep -rn`.

:::
