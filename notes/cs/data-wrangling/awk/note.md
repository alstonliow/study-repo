---
title: "awk"
sources: [missing20-4, missing26-1]
requires: [cs/data-wrangling/regex-in-practice]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (2020 Lecture 4 "Data Wrangling", 2026 Lecture 1: awk); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-awk to cpt-awk-program, def-awk-patterns to cpt-awk-patterns, exm-awk-counts to ses-awk-demo, exm-awk-group to ses-awk-demo. -->

Where `sed` is built for editing lines, `awk` is built for *parsing* them: most data files (logs, the output of other commands, CSV files) consist of records with fields, and we want some fields of the records that satisfy some condition. `awk` is a small programming language centred on exactly that.

## The language

::: {#cpt-awk-program .concept name="awk program"}

An `awk` program is a list of rules `pattern { action }`. `awk` reads its input one *record* (by default, one line) at a time, splits it into *fields*, and for each rule whose pattern holds runs its action. Inside a rule `$0` is the whole record and `$1`, `$2`, ..., `$NF` its fields; `NF` is the number of fields and `NR` the number of records read so far. Fields are separated by runs of whitespace, or by the string given with `-F` (`-F,` for comma-separated values).

A missing pattern matches every record; a missing action prints the record. The special patterns `BEGIN` and `END` match once before the first and after the last record.

:::

::: {#cpt-awk-patterns .concept name="Patterns and actions"}

A pattern is an expression: comparisons (`$1 == 1`, `$3 > 100`), regex matches (`$2 ~ /^c/`, `$2 !~ /x/`, or `/re/` for the whole record) and their combinations with `&&`, `||` and `!`. Actions are statements in a C-like language: `print` (fields separated by commas are printed separated by a space), assignment, arithmetic, `if`, `for`, and *associative arrays* `a[key]`. Variables need no declaration and start as the empty string, which is 0 in arithmetic.

:::

::: {#fig-awk-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[tick, anchor=east] at (-0.2,0) {record \texttt{\$0}};
\foreach \t/\x/\w in {1/0/1.2, carole/1.3/1.8} {
  \draw[cell frame] (\x,-0.35) rectangle (\x+\w,0.35);
  \node at (\x+\w/2,0) {\texttt{\t}};
}
\node[tick] at (0.6,-0.65) {\texttt{\$1}}; \node[tick] at (2.2,-0.65) {\texttt{\$2}};
\node[box] (p) at (6,0.8) {\texttt{\$1 == 1 \&\& \$2 \textasciitilde{} /\textasciicircum c.*e\$/}};
\node[hl box] (a) at (6,-0.8) {\texttt{\{ print \$2 \}}};
\draw[->] (3.2,0) -- (4.0,0.6);
\draw[->] (p) -- node[lab, right] {true} (a);
\node[tick] at (9.0,-0.8) {output \texttt{carole}};
\end{tikzpicture}
\end{center}
```

One record split into fields; the rule's pattern tests the fields and, because it holds, the action prints the second field

:::


`awk` can do what `grep` (a pattern without action) and simple `sed` substitutions (`sub` and `gsub` in an action) do, so a pipeline of several tools can often become one `awk` program. For long or tricky logic, though, a script in a general-purpose language is easier to read and test.

## Commands

::: {#cmd-awk .command name="awk"}

`awk [-F<sep>] '<program>' <file>...` runs the program on the records of the files, or stdin (@cpt-awk-program).

`-F<sep>`
: set the field separator, e.g. `-F,` or `-F:`

`-v <name>=<value>`
: set a variable before the program starts

`print $1, $NF`
: the usual action: the first and last field, separated by a space

:::

## Walkthrough

::: {#ses-awk-demo .session name="Selecting, aggregating and grouping"}

`counts.txt` holds a count and a name per line, as `uniq -c` produces. One rule selects fields, another pattern combines a comparison and a regular expression, `END` prints totals, and an associative array groups the records of a second file by key:

```
$ awk '{print $2}' counts.txt
alice
carole
bob
claude
dave
$ awk '$1 == 1 && $2 ~ /^c.*e$/ { print $2 }' counts.txt
carole
claude
$ awk '{ s += $1 } END { print s, NR, s/NR }' counts.txt
8 5 1.6
$ awk 'BEGIN { n = 0 } $1 > 1 { n++ } END { print n }' counts.txt
2
$ awk '{ t[$1] += $2 } END { for (k in t) print k, t[k] }' kv | sort
x 7
y 7
$ printf 'a,b,c\n1,2,3\n' | awk -F, '{ print $NF, NF }'
c 3
3 3
```

The second command printed the names used once that start with `c` and end with `e`. The third computed the sum $3+1+1+1+2=8$, the number of records and the mean. The grouping program added the second field into `t[$1]`; the order of `for (k in t)` is unspecified, so the output goes through `sort`. With `-F,` the last field and the field count of a comma-separated line were printed.

:::

## Pitfalls

::: {#pit-awk-shell-dollar .pitfall name="The shell expands $1 in double quotes"}

Put the program in single quotes, `awk '{print $1}'`; inside double quotes the shell replaces `$1` before `awk` starts (@cpt-quoting).

:::

::: {#pit-awk-for-in-order .pitfall name="for (k in t) has no defined order"}

Pipe the result to `sort` when the order matters.

:::

::: {#pit-awk-whitespace-fields .pitfall name="Fields with spaces"}

The default separator is a run of whitespace, so a value that contains spaces is split. Use `-F` with a separator the values do not contain, or a CSV-aware tool.

:::

::: {.callout-note collapse="true" title="Optional: a regular expression as separator"}

`-F'[:,]'` splits at either character; GNU awk also offers `gensub` and arrays of matches, which BSD awk lacks.

:::
