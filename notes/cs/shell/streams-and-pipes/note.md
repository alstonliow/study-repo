---
title: "Streams, Redirection and Pipes"
sources: [missing26-1, missing26-2, missing20-1]
requires: [cs/shell/the-shell]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 1 "The shell language" and Lecture 2 "Streams", with the 2020 Lecture 1 for the `sudo echo >` pitfall; in our own wording, examples our own and checked in Bash. -->

Shell tools are built to talk to each other: most programs read text from one stream and write text to another, so the shell can wire the output of one program into the input of the next. This composition is what makes the shell more than a program launcher.

::: {#def-standard-streams .definition name="Standard streams"}

Every process starts with three open streams, identified by small numbers (file descriptors):

| number | name | default |
|---|---|---|
| 0 | standard input, *stdin* | the keyboard |
| 1 | standard output, *stdout* | the terminal |
| 2 | standard error, *stderr* | the terminal |

A program writes its results to stdout and its warnings and errors to stderr, so that errors are not mixed into data passed on to another program. Most programs that take a file argument read stdin when the argument is missing or is `-`.

:::

::: {#def-redirection .definition name="Redirection"}

The shell can attach the streams of a command to files before the command starts:

| syntax | effect |
|---|---|
| `cmd > f` | stdout to file `f`, overwriting it |
| `cmd >> f` | stdout appended to `f` |
| `cmd < f` | stdin read from `f` |
| `cmd 2> f` | stderr to `f` |
| `cmd > f 2>&1` | stdout to `f`, then stderr to wherever stdout now goes |
| `cmd &> f` | both stdout and stderr to `f` (Bash) |

The special file `/dev/null` discards everything written to it, so `cmd > /dev/null 2>&1` silences a command completely.

:::

Redirections are processed from left to right, and `2>&1` copies wherever stream 1 points *at that moment*. `ls /nonexistent /tmp > out 2>&1` puts both the listing and the error message into `out`; `ls /nonexistent /tmp 2>&1 > out` sends the error to the terminal (where stdout pointed when `2>&1` was read) and only the listing into `out`.

Redirection is done by the shell, not by the program. Hence `sudo echo 3 > brightness` fails with "Permission denied" when the file belongs to root: `sudo` runs `echo` as root, but the file is opened by our own shell, as our own user. `echo 3 | sudo tee brightness` works, because now the program that opens the file, `tee`, runs as root (@def-root-user).

::: {#def-pipe .definition name="Pipe and pipeline"}

`cmd1 | cmd2` connects the stdout of `cmd1` to the stdin of `cmd2`. A *pipeline* `cmd1 | cmd2 | ... | cmdk` starts all $k$ programs at once; each reads its input as the previous one produces it, and the pipeline's exit status is that of `cmdk` (@def-exit-status). Stderr is not piped: error messages still reach the terminal.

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

::: {#exm-count-lines .example name="Counting distinct lines"}

`printf 'b\na\nb\n' | sort | uniq -c` prints `1 a` and `2 b`: `sort` brings equal lines together, and `uniq -c` collapses each run of equal lines into one line with its count. `uniq` alone only removes *consecutive* duplicates, which is why it nearly always follows `sort`.

:::

`tee f` copies its stdin to stdout and also to the file `f`, so `make 2>&1 | tee build.log | grep warning` keeps the full log while showing only the warnings. Longer pipelines for analysing text are the subject of @sec-cs-data-wrangling-text-pipelines.
