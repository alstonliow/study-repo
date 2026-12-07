---
title: "awk"
sources: [missing20-4, missing26-1]
requires: [cs/data-wrangling/regex-in-practice]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2020), Lecture 4 "awk -- another editor", with the 2026 Lecture 1 for `-F`; in our own wording, the data our own and the programs checked with awk. -->

Where `sed` is built for editing lines, `awk` is built for *parsing* them: most data files (logs, the output of other commands, CSV files) consist of records with fields, and we want some fields of the records that satisfy some condition. `awk` is a small programming language centred on exactly that.

::: {#def-awk .definition name="awk program"}

An `awk` program is a list of rules `pattern { action }`. `awk` reads its input one *record* (by default, one line) at a time, splits it into *fields*, and for each rule whose pattern holds runs its action. Inside a rule

- `$0` is the whole record and `$1`, `$2`, …, `$NF` its fields;
- `NF` is the number of fields and `NR` the number of records read so far;
- fields are separated by runs of whitespace, or by the string given with `-F` (`-F,` for comma-separated values).

A missing pattern matches every record; a missing action prints the record. The special patterns `BEGIN` and `END` match once before the first and after the last record.

:::

::: {#def-awk-patterns .definition name="Patterns and actions"}

A pattern is an expression: comparisons (`$1 == 1`, `$3 > 100`), regex matches (`$2 ~ /^c/`, `$2 !~ /x/`, or `/re/` for the whole record) and their combinations with `&&`, `||` and `!`. Actions are statements in a C-like language: `print` (fields separated by commas are printed separated by a space), assignment, arithmetic, `if`, `for`, and *associative arrays* `a[key]`. Variables need no declaration and start as the empty string, which is $0$ in arithmetic.

:::

::: {#exm-awk-counts .example name="Selecting and aggregating"}

Let `counts.txt` contain the lines `3 alice`, `1 carole`, `1 bob`, `1 claude`, `2 dave` (a count and a name, as `uniq -c` produces).

- `awk '{print $2}' counts.txt` prints the five names.
- `awk '$1 == 1 && $2 ~ /^c.*e$/ { print $2 }' counts.txt` prints the names used once that start with `c` and end with `e`: `carole` and `claude`.
- `awk '{ s += $1 } END { print s, NR, s/NR }' counts.txt` prints `8 5 1.6`: the sum $3+1+1+1+2 = 8$, the number of records and the mean.
- `awk 'BEGIN { n = 0 } $1 > 1 { n++ } END { print n }' counts.txt` prints `2`.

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

::: {#exm-awk-group .example name="Totals per key"}

Associative arrays group records: for the input lines `x 5`, `y 7`, `x 2`, the program

```awk
{ t[$1] += $2 }
END { for (k in t) print k, t[k] }
```

prints `x 7` and `y 7`. The order of `for (k in t)` is unspecified, so the output is usually piped to `sort`.

:::

`awk` can do what `grep` (a pattern without action) and simple `sed` substitutions (`sub` and `gsub` in an action) do, so a pipeline of several tools can often become one `awk` program. For long or tricky logic, though, a script in a general-purpose language is easier to read and test.
