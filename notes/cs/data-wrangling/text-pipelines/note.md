---
title: "Text-Processing Pipelines"
sources: [missing20-4, missing26-1]
requires: [cs/data-wrangling/sed, cs/data-wrangling/awk]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (2020 Lecture 4 "Data Wrangling", 2026 Lecture 1: sort, uniq, cut, tr, paste, bc and the log-analysis pipeline); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-text-tools to cmd-text-tools, def-top-k-idiom to cpt-top-k-idiom, exm-top-users to ses-text-pipelines-demo. -->

Almost every use of `|` is data wrangling: a stream in one format goes in, and a more useful stream comes out. Most of the skill lies in knowing the small tools and how to combine them, building a pipeline one stage at a time while looking at the output after each stage.

## The frequency idiom

::: {#cpt-top-k-idiom .concept name="The frequency idiom"}

The $k$ most frequent lines of a stream are `sort | uniq -c | sort -nr | head -n k`. `sort` brings equal lines together, `uniq -c` replaces each group by one line with its count, `sort -nr` orders the counts from largest to smallest, and `head` keeps the first $k$.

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


The full log analysis of the lecture chains everything: fetch the log on the server (`ssh server journalctl`, @pit-ssh-remote-pipe), keep the relevant lines with `grep`, extract the user name with the capture-group substitution of @ses-sed-demo, count with the frequency idiom, and format with `awk` and `paste`. Two working habits make such pipelines easy to write: filter as early as possible (on the server, before data crosses the network), and save an intermediate stage to a file while developing the rest, so that each experiment is fast and repeatable.

A pipeline's output can also become *arguments*: `... | xargs cmd` runs `cmd` on the names the pipeline produced (@cmd-xargs), for example to uninstall every package of a list filtered with `grep` and `sed`. And pipes carry binary data as well as text: an image can be captured, converted, compressed with `gzip`, sent over `ssh` and decompressed on the other side in a single pipeline.

## Commands

::: {#cmd-text-tools .command name="sort, uniq, cut, tr, paste, wc, bc"}

Besides `grep`, `sed` and `awk`, pipelines are made of these line-oriented tools; `head -n k` and `tail -n k` print the first and last $k$ lines.

`sort`
: sorts lines; `-n` numerically, `-r` in reverse, `-k2,2` by the second field, `-t,` with `,` as field separator, `-u` dropping duplicates

`uniq -c`
: collapses runs of equal adjacent lines, prefixing each with its count

`cut -d: -f2`
: the second `:`-separated field of each line

`tr a-z A-Z`, `tr -d x`
: translates or deletes characters

`paste -sd, -`
: joins all lines into one, separated by `,`

`wc -l`
: counts lines (`-w` words, `-c` bytes)

`bc`
: evaluates arithmetic read from stdin

:::

## Walkthrough

::: {#ses-text-pipelines-demo .session name="Counting user names"}

The file `users` has the six lines `root admin root test root admin`, one per line. The frequency idiom with $k=2$, then a different ending that prints the two names on one line, ready to be pasted into a configuration file, and a sum built with `paste` and `bc`:

```
$ sort users | uniq -c | sort -nr | head -n 2
   3 root
   2 admin
$ sort users | uniq -c | sort -nk1,1 | tail -n 2 | awk '{print $2}' | paste -sd, -
admin,root
$ printf '3\n4\n5\n' | paste -sd+ - | bc
12
$ printf '10\n100\n9\n' | sort
10
100
9
$ printf '10\n100\n9\n' | sort -n
9
10
100
$ printf 'b\nA\na\nB\n' | LC_ALL=C sort
A
B
a
b
$ printf 'alice:x:1\nbob:x:2\n' | cut -d: -f1 | tr a-z A-Z
ALICE
BOB
$ printf 'a b\n' | wc -w
       2
```

Sorting is by characters, not by numbers: `sort` puts `10 100 9` in that order, `sort -n` gives `9 10 100`. Under `LC_ALL=C` the order is by byte value, upper case before lower case, the same on every machine; in another locale the order of letters differs.

:::

## Pitfalls

::: {#pit-uniq-without-sort .pitfall name="uniq without sort"}

`uniq` merges only *adjacent* equal lines, so `uniq` alone leaves the duplicates of unsorted input; run `sort` first.

:::

::: {#pit-sort-locale .pitfall name="Sort order depends on the locale"}

A script that must give the same order everywhere sets `LC_ALL=C` for `sort` and `uniq`.

:::

::: {#pit-pipeline-no-look .pitfall name="Writing the whole pipeline at once"}

A long pipeline that was never run in parts hides which stage is wrong. Add one stage at a time and read the output, or save a stage to a file.

:::

::: {.callout-note collapse="true" title="Optional: jq for JSON"}

For JSON, `jq '.users[].name' file.json` is the right tool in a pipeline: regular expressions cannot parse nested structure (@cpt-capture-group).

:::
