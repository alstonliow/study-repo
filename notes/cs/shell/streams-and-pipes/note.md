---
title: "Streams, Redirection and Pipes"
sources: [missing26-1, missing26-2, missing20-1]
requires: [cs/shell/the-shell]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 1 "The shell language" and Lecture 2 "Streams", with the 2020 Lecture 1 for the `sudo echo >` pitfall; in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-standard-streams to cpt-standard-streams, def-redirection to cpt-redirection, def-pipe to cpt-pipe, exm-count-lines to ses-streams-demo. -->

Shell tools are built to talk to each other: most programs read text from one stream and write text to another, so the shell can wire the output of one program into the input of the next. This composition is what makes the shell more than a program launcher.

## Streams and pipes

::: {#cpt-standard-streams .concept name="Standard streams"}

Every process starts with three open streams, identified by small numbers (file descriptors): 0 is *standard input* (stdin, the keyboard), 1 is *standard output* (stdout, the terminal) and 2 is *standard error* (stderr, the terminal). A program writes its results to stdout and its warnings and errors to stderr, so that errors are not mixed into data passed on to another program. Most programs that take a file argument read stdin when the argument is missing or is `-`.

:::

::: {#cpt-redirection .concept name="Redirection"}

The shell can attach the streams of a command to files before the command starts. Redirections are processed from left to right, and `2>&1` copies wherever stream 1 points *at that moment*. Redirection is done by the shell, not by the program: the program never sees the `>` or the file name.

:::

::: {#cpt-pipe .concept name="Pipe and pipeline"}

`cmd1 | cmd2` connects the stdout of `cmd1` to the stdin of `cmd2`. A *pipeline* `cmd1 | cmd2 | ... | cmdk` starts all $k$ programs at once; each reads its input as the previous one produces it, and the pipeline's exit status is that of `cmdk` (@cpt-exit-status). Stderr is not piped: error messages still reach the terminal.

:::

::: {#fig-streams-and-pipes-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (a) at (0,0) {\texttt{cat log}};
\node[box] (b) at (3.2,0) {\texttt{grep error}};
\node[box] (c) at (6.4,0) {\texttt{sort}};
\node[box] (d) at (9.0,0) {\texttt{uniq -c}};
\draw[->, emph] (a) -- node[lab, above] {1 $\to$ 0} (b);
\draw[->, emph] (b) -- node[lab, above] {1 $\to$ 0} (c);
\draw[->, emph] (c) -- node[lab, above] {1 $\to$ 0} (d);
\node[hl box] (t) at (4.8,-1.8) {terminal};
\draw[->, faint] (a.south) -- node[tick, left] {2} (t);
\draw[->, faint] (b.south) -- node[tick, left] {2} (t);
\draw[->, faint] (c.south) -- node[tick, right] {2} (t);
\draw[->] (d.south) -- node[tick, right] {1, 2} (t);
\end{tikzpicture}
\end{center}
```

A pipeline of four processes, all running at once: each stdout (1) feeds the next stdin (0), while every stderr (2) and the last stdout go to the terminal

:::


## Commands

::: {#cmd-redirect .command name="> >> < 2> 2>&1"}

`cmd > f`, `cmd >> f`, `cmd < f`, `cmd 2> f` and `cmd > f 2>&1` redirect the streams of `cmd` (@cpt-redirection).

`> f`
: stdout to file `f`, overwriting it

`>> f`
: stdout appended to `f`

`< f`
: stdin read from `f`

`2> f`
: stderr to `f`

`> f 2>&1`
: stdout to `f`, then stderr to wherever stdout now goes (Bash also accepts `&> f`)

The special file `/dev/null` discards everything written to it, so `cmd > /dev/null 2>&1` silences a command completely.

:::

::: {#cmd-sort .command name="sort"}

`sort [-n] [-r] [<file>...]` prints the lines of its input in order.

`-n`
: compare numbers by value instead of as text

`-r`
: reverse the order

:::

::: {#cmd-uniq .command name="uniq"}

`uniq [-c]` collapses *consecutive* equal lines into one, which is why it nearly always follows `sort`.

`-c`
: prefix each line with the number of times it occurred

:::

::: {#cmd-tee .command name="tee"}

`tee <file>` copies its stdin to stdout and also to the file, so a pipeline can be logged in the middle: `make 2>&1 | tee build.log | grep warning` keeps the full log while showing only the warnings.

:::

Longer pipelines for analysing text are the subject of @sec-cs-data-wrangling-text-pipelines.

## Walkthrough

::: {#ses-streams-demo .session name="Where the output of a command goes"}

`ls` is given one name that does not exist and one that does, so it writes to both stdout and stderr. The order of the redirections decides where the error message ends up:

```
$ ls missing present > out 2>&1
$ cat out
ls: missing: No such file or directory
present
$ ls missing present 2>&1 > out
ls: missing: No such file or directory
$ cat out
present
$ ls missing present 2> err > out; cat err
ls: missing: No such file or directory
$ printf 'b\na\nb\n' | sort | uniq -c
   1 a
   2 b
$ printf 'b\na\nb\n' | uniq -c
   1 b
   1 a
   1 b
$ cat log | grep error | sort | uniq -c
   2 error: a
   1 error: b
$ grep error log | tee errors.txt | wc -l
       3
$ cat errors.txt
error: a
error: b
error: a
```

With `> out 2>&1` both streams went into `out`. With `2>&1 > out` the error message was sent to where stdout pointed *then*, the terminal, and only the listing went into `out`; `2> err` collects the error separately. `sort` brought equal lines together so that `uniq -c` could count each group, while `uniq -c` alone only merged neighbours. The last command logged the matching lines with `tee` and counted them with `wc -l`.

:::

## Pitfalls

::: {#pit-redirect-order .pitfall name="The order of 2>&1 matters"}

`cmd 2>&1 > f` leaves the errors on the terminal; write `cmd > f 2>&1`.

:::

::: {#pit-sudo-redirect .pitfall name="sudo does not cover the redirection"}

`sudo echo 3 > brightness` fails with "Permission denied" when the file belongs to root: `sudo` runs `echo` as root, but our own shell opens the file. `echo 3 | sudo tee brightness` works, because now the program that opens the file runs as root (@cpt-root-user).

:::

::: {#pit-overwrite-input .pitfall name="Reading and writing the same file"}

`sort f > f` truncates `f` before `sort` reads it and leaves an empty file. Write to a new file, or use `sort -o f f`.

:::

::: {.callout-note collapse="true" title="Optional: here strings and the exit status of a pipeline"}

`cmd <<< "text"` feeds a string to stdin (Bash). A pipeline reports only the status of its last command unless `set -o pipefail` is on (@cpt-strict-mode).

:::
