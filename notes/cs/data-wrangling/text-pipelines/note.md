---
title: "Text-Processing Pipelines"
sources: [missing20-4, missing26-1]
requires: [cs/data-wrangling/sed, cs/data-wrangling/awk]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2020), Lecture 4 "Data Wrangling" (the SSH log pipeline, sort, uniq, paste, bc, data wrangling to make arguments, binary data), with the 2026 Lecture 1 pipeline; in our own wording, the data our own and the commands checked in Bash. -->

Almost every use of `|` is data wrangling: a stream in one format goes in, and a more useful stream comes out. Most of the skill lies in knowing the small tools and how to combine them, building a pipeline one stage at a time while looking at the output after each stage.

::: {#def-text-tools .definition name="Line-oriented tools"}

Besides `grep`, `sed` and `awk`, pipelines are made of

| tool | does |
|---|---|
| `sort` | sorts lines; `-n` numerically, `-r` in reverse, `-k2,2` by the second field, `-t,` with `,` as field separator, `-u` dropping duplicates |
| `uniq` | collapses runs of equal adjacent lines; `-c` prefixes each with its count |
| `head -n k`, `tail -n k` | first, last $k$ lines |
| `cut -d: -f2` | the second `:`-separated field of each line |
| `tr a-z A-Z`, `tr -d x` | translates or deletes characters |
| `paste -sd, -` | joins all lines into one, separated by `,` |
| `wc -l` | counts lines (`-w` words, `-c` bytes) |
| `bc` | evaluates arithmetic read from stdin |

:::

Sorting is by characters, not by numbers: `sort` puts `10 100 9` in that order, `sort -n` gives `9 10 100`. The order of letters depends on the locale; `LC_ALL=C sort` sorts by byte value, upper case before lower case, and gives the same result on every machine.

::: {#def-top-k-idiom .definition name="The frequency idiom"}

The $k$ most frequent lines of a stream are

```bash
sort | uniq -c | sort -nr | head -n k
```

`sort` brings equal lines together, `uniq -c` replaces each group by one line with its count, `sort -nr` orders the counts from largest to smallest, and `head` keeps the first $k$.

:::

::: {#exm-top-users .example name="Most frequent user names"}

For the input lines `root admin root test root admin`, `sort | uniq -c | sort -nr | head -n 2` prints `3 root` and `2 admin`. Ending instead with `sort -nk1,1 | tail -n 2 | awk '{print $2}' | paste -sd, -` prints the two names on one line as `admin,root`, ready to be pasted into a configuration file. `printf '3\n4\n5\n' | paste -sd+ - | bc` sums a column: `paste` builds `3+4+5` and `bc` prints `12`.

:::

::: {#fig-text-pipelines-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (a) at (0,0) {\texttt{root}\\\texttt{admin}\\\texttt{root}\\\texttt{test}\\\texttt{root}\\\texttt{admin}};
\node[box] (b) at (2.6,0) {\texttt{admin}\\\texttt{admin}\\\texttt{root}\\\texttt{root}\\\texttt{root}\\\texttt{test}};
\node[box] (c) at (5.4,0) {\texttt{2 admin}\\\texttt{3 root}\\\texttt{1 test}};
\node[box] (d) at (8.2,0) {\texttt{3 root}\\\texttt{2 admin}\\\texttt{1 test}};
\node[hl box] (e) at (10.8,0) {\texttt{3 root}\\\texttt{2 admin}};
\draw[->] (a) -- node[lab, above] {\texttt{sort}} (b);
\draw[->] (b) -- node[lab, above] {\texttt{uniq -c}} (c);
\draw[->] (c) -- node[lab, above] {\texttt{sort -nr}} (d);
\draw[->] (d) -- node[lab, above] {\texttt{head -n2}} (e);
\end{tikzpicture}
\end{center}
```

The data after each stage of the frequency idiom on six user names

:::

The full log analysis of the lecture chains everything: fetch the log on the server (`ssh server journalctl`, @exm-ssh-pipe), keep the relevant lines with `grep`, extract the user name with the capture-group substitution of @exm-sed-capture, count with the frequency idiom, and format with `awk` and `paste`. Two working habits make such pipelines easy to write: filter as early as possible (on the server, before data crosses the network), and save an intermediate stage to a file while developing the rest, so that each experiment is fast and repeatable.

A pipeline's output can also become *arguments*: `... | xargs cmd` runs `cmd` on the names the pipeline produced (@def-xargs), for example to uninstall every package of a list filtered with `grep` and `sed`. And pipes carry binary data as well as text: an image can be captured, converted, compressed with `gzip`, sent over `ssh` and decompressed on the other side in a single pipeline.
