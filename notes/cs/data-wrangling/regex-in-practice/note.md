---
title: "Regular Expressions in Practice"
sources: [missing26-9, missing20-4]
requires: [cs/shell/finding-files-and-code]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 9 "Regular expressions", 2020 Lecture 4); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-practical-regex to cpt-practical-regex, exm-regex-patterns-in-practice to ses-regex-demo, def-regex-dialects to cpt-regex-dialects, def-greedy-lazy to cpt-greedy-lazy, exm-greedy to ses-regex-demo, def-capture-group to cpt-capture-group. -->

Searching code, filtering logs and rewriting text all need a way to describe *sets* of strings, such as "four digits, a dash, two digits". Regular expressions are that language; every command-line tool and editor understands some dialect of it.

## Syntax

::: {#cpt-practical-regex .concept name="Regular expression syntax" related="def-regular-expression"}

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

::: {#cpt-regex-dialects .concept name="Dialects"}

The meaning of special characters varies between tools:

- *basic* regular expressions (BRE), the default of `grep` and `sed`, treat `+ ? | ( ) { }` as literal characters;
- *extended* regular expressions (ERE), selected by `grep -E` and `sed -E`, give them the meanings in the table above;
- *Perl-compatible* expressions (Python's `re`, `rg`, `perl`, most editors) add `\d`, `\w`, `\s`, lazy quantifiers and look-around.

`\d` is not POSIX: in `grep -E` and `sed -E` one writes `[0-9]`.

:::

::: {#cpt-greedy-lazy .concept name="Greedy and lazy quantifiers"}

`*`, `+` and `?` are *greedy*: among the matches starting at a position they take the longest. In Perl-compatible dialects `*?`, `+?` and `??` are *lazy* and take the shortest. POSIX tools (`grep`, `sed`, `awk`) have only greedy quantifiers.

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


::: {#cpt-capture-group .concept name="Capture groups and back-references"}

Each parenthesised group is numbered by its opening parenthesis, from 1. The text it matched can be extracted (Python: `re.match(...).group(1)`) or reused in a replacement as `\1`, `\2`, ... (`sed`, Vim) or `$1`, `$2` (VS Code).

:::

## Commands

::: {#cmd-grep-regex .command name="grep -E, grep -o"}

`grep -E '<re>' <file>...` uses extended regular expressions (@cpt-regex-dialects); `grep` itself is described with its other flags at @cmd-grep.

`-o`
: print only the matched part of each line, one match per line

`-w`
: match only whole words

`-E`
: extended syntax: `+ ? | ( ) { }` are operators

:::

## Walkthrough

::: {#ses-regex-demo .session name="Patterns, dialects and greedy matching"}

A file `t` holds the lines `color`, `colour`, `ab`, `abab`, `aab`, `2026-01-14`, `2026-01-99` and `missing semester seminar`. A regex checks the shape of a string, not its meaning, and the dialect decides what `?` and `+` do:

```
$ grep -E 'colou?r' t
color
colour
$ grep -E '^(ab)+$' t
ab
abab
$ grep -E '[0-9]{4}-[0-9]{2}-[0-9]{2}' t
2026-01-14
2026-01-99
$ grep -oE '\bsem[a-z]*' t
semester
seminar
$ grep 'colou?r' t; echo $?
1
$ grep -o 'colou\?r' t
color
colour
$ sed -E 's/.*Disconnected from //' log
46.97.239.16 port 55920
$ python3 -c "import re; l=open('log').read(); print(re.sub(r'.*?Disconnected from ','',l,count=1),end='')"
invalid user Disconnected from 46.97.239.16 port 55920
$ python3 -c "import re; print(re.match(r'\d{4}-(\d{2})-\d{2}', '2026-01-14').group(1))"
01
$ sed -E 's/.*user (.*) [^ ]+ port [0-9]+$/\1/' log
Disconnected from
```

`colou?r` matched `color` and `colour` only with `-E`; as a basic expression the `?` is a literal character and nothing matched (status 1), while `\?` is the GNU/BSD extension that makes it an operator. `^(ab)+$` accepted `ab` and `abab` but not `aab`. The date pattern accepted `2026-01-99` too. `\bsem[a-z]*` found `semester` and `seminar` but nothing inside `missing`.

The log line `sshd[2631]: Disconnected from invalid user Disconnected from 46.97.239.16 port 55920` has a user whose name is `Disconnected from`. The greedy `.*Disconnected from ` runs to the *last* occurrence and leaves the address; the lazy `.*?Disconnected from ` (Python only) stops at the first and leaves `invalid user Disconnected from 46.97...`. Neither is robust. Matching the whole line, with the name as a group between the fixed words `user` and `port` (@cpt-capture-group), is: it printed `Disconnected from`, the user name.

:::

## Pitfalls

::: {#pit-regex-validate .pitfall name="A regex checks shape, not meaning"}

`\d{4}-\d{2}-\d{2}` accepts `2026-01-99`. Parse the date with a library when the value matters.

:::

::: {#pit-regex-greedy .pitfall name="Greedy matches swallow too much"}

`<.*>` on `<a><b>` matches the whole string. Use `<[^>]*>` (works everywhere) or the lazy `<.*?>` where it exists.

:::

::: {#pit-regex-shell-quoting .pitfall name="The shell sees your pattern first"}

Put the pattern in single quotes (@cpt-quoting): an unquoted `*`, `?` or `$` is expanded by the shell before `grep` runs.

:::

::: {.callout-note collapse="true" title="Optional: what a regex cannot do"}

Regular expressions describe exactly the regular languages, so some sets of strings cannot be written as a regex: $\{a^n b^n : n\ge 0\}$, and with it balanced parentheses, nested HTML or JSON (@sec-cs-automata-nonregular-languages). For structured formats a real parser (`jq` for JSON, a language's JSON or HTML library) is the right tool; a regex is for line-oriented text and for search.

:::
