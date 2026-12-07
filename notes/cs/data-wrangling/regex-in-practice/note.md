---
title: "Regular Expressions in Practice"
sources: [missing26-9, missing20-4]
requires: [cs/shell/finding-files-and-code]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 9 "Regular expressions" (syntax, capture groups, limitations), with the 2020 Lecture 4 "Data Wrangling" for greediness and the sed dialect; in our own wording, examples our own and checked with Python and grep. -->

Searching code, filtering logs and rewriting text all need a way to describe *sets* of strings, such as "four digits, a dash, two digits". Regular expressions are that language; every command-line tool and editor understands some dialect of it.

::: {#def-practical-regex .definition name="Regular expression syntax" related="def-regular-expression"}

A *regular expression* (regex) is a pattern; a string *matches* if some substring of it is described by the pattern. The common building blocks are

| pattern | matches |
|---|---|
| `abc` | the literal string `abc` |
| `.` | any single character (except newline) |
| `[abc]`, `[a-f]`, `[^abc]` | one character from the set, from the range, not from the set |
| `\d`, `\w`, `\s` | a digit, a word character (letter, digit, `_`), a whitespace character |
| `(r)` | `r` as a group |
| `r?`, `r*`, `r+`, `r{n}`, `r{m,n}` | `r` zero or one times, any number, at least once, $n$ times, $m$ to $n$ times |
| `^`, `$` | the start, the end of the line |
| `\b` | a word boundary |
| `\.`, `\\` | a literal `.`, a literal `\` |

The alternation `r1|r2` matches whatever `r1` or `r2` matches.

:::

The mathematical regular expressions of automata theory (@def-regular-expression) have only union, concatenation and star; the operators `?`, `+`, `{n}` and character classes are abbreviations of these. Back-references and the other extensions below go beyond them.

::: {#exm-regex-patterns-in-practice .example name="Patterns and what they accept"}

`colou?r` matches `color` and `colour`. `^(ab)+$` matches the whole lines `ab` and `abab` but not `aab`. `\d{4}-\d{2}-\d{2}` matches `2026-01-14`, and also the impossible date `2026-01-99`: a regex checks shape, not meaning. `\bsem\w*` finds `semester` and `seminar` in `missing semester seminar` but nothing inside `missing`.

:::

::: {#def-regex-dialects .definition name="Dialects"}

The meaning of special characters varies between tools:

- *basic* regular expressions (BRE), the default of `grep` and `sed`, treat `+ ? | ( ) { }` as literal characters;
- *extended* regular expressions (ERE), selected by `grep -E` and `sed -E`, give them the meanings in the table above;
- *Perl-compatible* expressions (Python's `re`, `rg`, `perl`, most editors) add `\d`, `\w`, `\s`, lazy quantifiers and look-around.

`\d` is not POSIX: in `grep -E` and `sed -E` one writes `[0-9]`.

:::

::: {#def-greedy-lazy .definition name="Greedy and lazy quantifiers"}

`*`, `+` and `?` are *greedy*: among the matches starting at a position they take the longest. In Perl-compatible dialects `*?`, `+?` and `??` are *lazy* and take the shortest. POSIX tools (`grep`, `sed`, `awk`) have only greedy quantifiers.

:::

::: {#exm-greedy .example name="A user named \"Disconnected from\""}

In the log line `sshd[2631]: Disconnected from invalid user Disconnected from 46.97.239.16 port 55920`, deleting the match of the greedy `.*Disconnected from ` leaves `46.97.239.16 port 55920`: `.*` runs to the *last* occurrence. The lazy `.*?Disconnected from ` stops at the first and leaves `invalid user Disconnected from 46.97…`. Neither is robust; matching the whole line, with the user name as a group between the fixed words `user` and `port` (@exm-sed-capture), is.

:::

::: {#fig-regex-in-practice-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=0.3cm,y=1cm]
\node[anchor=west, tick] at (0,0) {\texttt{sshd: Disconnected from invalid user Disconnected from 46.97.239.16 port 55920}};
\draw[hl] (0.1,-0.35) -- (22.2,-0.35); \node[tick, anchor=west] at (22.6,-0.35) {lazy \texttt{.*?Disconnected from }};
\draw[emph] (0.1,-0.75) -- (41.2,-0.75); \node[tick, anchor=west] at (41.6,-0.75) {greedy \texttt{.*Disconnected from }};
\end{tikzpicture}
\end{center}
```

The text matched by the lazy and by the greedy pattern: both start at the beginning of the line, the lazy one ends at the first `Disconnected from `, the greedy one at the last

:::

::: {#def-capture-group .definition name="Capture groups and back-references"}

Each parenthesised group is numbered by its opening parenthesis, from $1$. The text it matched can be extracted (Python: `re.match(...).group(1)`) or reused in a replacement as `\1`, `\2`, … (`sed`, Vim) or `$1`, `$2` (VS Code). In Python `re.match(r"\d{4}-(\d{2})-\d{2}", "2026-01-14").group(1)` is `"01"`.

:::

Regular expressions describe exactly the regular languages, so some sets of strings cannot be written as a regex: $\{a^n b^n : n\ge 0\}$, and with it balanced parentheses, nested HTML or JSON (@sec-cs-automata-nonregular-languages). For structured formats a real parser (`jq` for JSON, a language's JSON or HTML library) is the right tool; a regex is for line-oriented text and for search.
