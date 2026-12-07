---
title: "Finding Files and Code"
sources: [missing20-2, missing26-1]
requires: [cs/shell/streams-and-pipes, cs/shell/quoting-and-expansion]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2020), Lecture 2 "Shell Tools" (finding files, finding code, finding shell commands, xargs in the exercises), with the 2026 Lecture 1 `find` examples; in our own wording, examples our own and checked in Bash. -->

Finding a file, or the place in a code base where something is used, is one of the most repeated tasks in programming. Every Unix system ships two tools for it, `find` for file names and attributes and `grep` for contents, and the faster modern replacements (`fd`, `rg`) follow the same ideas.

::: {#def-find .definition name="find"}

`find dir tests actions` walks the directory tree under `dir` recursively and applies the *tests* to every entry; all tests must hold (an implicit "and"). Common tests:

| test | holds when |
|---|---|
| `-name 'pat'` | the file name matches the glob `pat` (`-iname`: ignoring case) |
| `-path 'pat'` | the whole path matches `pat` |
| `-type f`, `-type d` | the entry is a regular file, a directory |
| `-mtime -n`, `-mtime +n` | modified less than, more than $n$ days ago |
| `-size +n`, `-size -n` | larger, smaller than $n$ (with a unit such as `k`, `M`) |

The default action prints the path. `-exec cmd {} \;` runs `cmd` once per match with `{}` replaced by its path; `-exec cmd {} +` runs `cmd` once with as many paths as fit; `-delete` deletes the match.

:::

The pattern is quoted, `-name '*.py'`, so that the shell passes it to `find` instead of expanding it in the current directory (@def-shell-expansions). In a tree with `src/a.py` and `src/test/my test.py`, `find . -name '*.py' -type f` prints both, and `find . -path '*/test/*.py'` only the second.

::: {#def-grep-search .definition name="Searching contents with grep"}

`grep pattern file...` prints the lines that match a regular expression (@sec-cs-data-wrangling-regex-in-practice). The flags most used for searching code:

| flag | effect |
|---|---|
| `-r` | search the files under a directory recursively |
| `-n` | print line numbers |
| `-l` | print only the names of files with a match |
| `-i` | ignore case |
| `-v` | print the lines that do *not* match |
| `-C n` | print $n$ lines of context before and after each match |
| `-q` | print nothing; report only through the exit status |

:::

`grep -rl TODO .` lists the files that contain `TODO`. Tools such as `rg` (ripgrep) do the same faster, skip files listed in `.gitignore` and search recursively by default.

::: {#def-xargs .definition name="xargs"}

`xargs cmd` reads words from stdin and runs `cmd` with them as arguments, as few times as possible. It bridges programs that *print* file names (`find`, `grep -l`) and programs that take file names as *arguments* (`wc`, `rm`, `tar`). By default it splits its input at whitespace; with `-0` it splits at the null character, which `find -print0` writes after each path.

:::

::: {#exm-xargs-spaces .example name="File names with spaces"}

Let `src/a.py` have two lines and `src/test/my test.py` one. `find . -name '*.py' | xargs wc -l` passes `./src/test/my` and `test.py` as separate arguments; `wc` reports both as missing and a total of 2. `find . -name '*.py' -print0 | xargs -0 wc -l` keeps each path whole and reports a total of 3 lines.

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

`locate name` answers from a database of file names that `updatedb` rebuilds periodically: it is much faster than `find` but may miss recent files and knows only names, not sizes or dates. For commands typed earlier, `history | grep word` searches the shell's history, and Ctrl-R searches it interactively, most recent match first.
