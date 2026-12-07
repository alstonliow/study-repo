---
title: "sed, the Stream Editor"
sources: [missing20-4, missing26-1]
requires: [cs/data-wrangling/regex-in-practice]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2020), Lecture 4 "Data Wrangling" (sed, the substitution command, capture groups on an SSH log), with the 2026 Lecture 1 for `sed -i`; in our own wording, the log lines our own and the commands checked with BSD sed. -->

Data wrangling means turning text in one format into the format we need, and much of it is editing every line of a stream in the same way. `sed`, the *stream editor*, does that: instead of opening a file and changing it by hand, we give it short editing commands that it applies to each line as the text flows past.

::: {#def-sed .definition name="sed"}

`sed 'script' file...` reads its input (the files, or stdin) line by line. For each line it runs the commands of the script and then prints the line, possibly changed. A command may be preceded by an *address* that restricts it to some lines:

| address | lines |
|---|---|
| (none) | every line |
| `n` | line $n$ (`$` is the last line) |
| `/re/` | lines matching the regular expression `re` |
| `a1,a2` | from the first line matching `a1` to the next matching `a2` |

Common commands are `s` (substitute, below), `d` (delete the line, printing nothing), `p` (print the line now) and `y/abc/xyz/` (translate characters one for one). The option `-n` turns off the automatic printing, so only lines printed by `p` appear; `-E` selects extended regular expressions (@def-regex-dialects).

:::

::: {#def-sed-substitute .definition name="The substitute command"}

`s/re/replacement/flags` replaces the first match of `re` on the line by `replacement`. In the replacement, `\1`, …, `\9` insert the text of the capture groups and `&` the whole match. The flag `g` replaces every match on the line, and `p` prints the line if a substitution was made. Any character may replace `/` as the delimiter: `s|/usr/local|/opt|` avoids escaping slashes.

:::

::: {#exm-sed-addresses .example name="Addresses"}

`seq 1 5 | sed -n '2,4p'` prints `2 3 4` (one per line); `seq 1 5 | sed '/3/,$d'` deletes from the line containing `3` to the end and prints `1 2`. `sed -n '/Accepted/p' ssh.log` behaves like `grep Accepted ssh.log`, and `sed 'y/abc/ABC/'` like `tr abc ABC`.

:::

::: {#exm-sed-capture .example name="Extracting user names from a log"}

Let `ssh.log` contain the lines

```
Jan 17 sshd[1]: Disconnected from invalid user admin 1.2.3.4 port 22 [preauth]
Jan 17 sshd[2]: Disconnected from user root 5.6.7.8 port 2222
Jan 17 sshd[3]: Accepted key
```

The command

```bash
sed -n -E 's/.*Disconnected from (invalid |authenticating )?user (.*) [^ ]+ port [0-9]+( \[preauth\])?$/\2/p' ssh.log
```

prints `admin` and `root`. The pattern describes the *whole* line: an optional `invalid ` or `authenticating `, the word `user`, the name as group $2$, one address `[^ ]+`, `port` and digits, and an optional ` [preauth]` before the end. Replacing the whole line by `\2` keeps only the name, and `-n` with `p` drops the lines that do not match. Because the parts after the name are fixed, a user called `Disconnected from` is extracted correctly too (@exm-greedy).

:::

::: {#fig-sed-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (in) at (0,0) {next input line};
\node[hl box] (ps) at (3.6,0) {pattern space};
\node[box] (sc) at (3.6,-1.5) {script: \texttt{s}, \texttt{d}, \texttt{p}, \dots};
\node[box] (out) at (7.4,0) {stdout};
\draw[->] (in) -- node[lab, above] {read} (ps);
\draw[->] (ps) to[bend right=25] node[lab, left] {each command} (sc);
\draw[->] (sc) to[bend right=25] node[lab, right] {edited line} (ps);
\draw[->] (ps) -- node[lab, above] {print} node[lab, below] {(unless \texttt{-n})} (out);
\end{tikzpicture}
\end{center}
```

sed's cycle: read a line into the pattern space, run the script on it, print it, repeat. `d` ends the cycle without printing

:::

Normally `sed` writes to stdout and leaves the file alone. The option `-i` edits files *in place*: `sed -i 's/foo/bar/g' file` with GNU sed, `sed -i '' 's/foo/bar/g' file` with the BSD sed of macOS, whose `-i` requires a (possibly empty) suffix for a backup copy.

`sed` is a programming language of its own, with commands to insert text, join lines and branch, but beyond one-line substitutions and line selection a script in `awk` (@sec-cs-data-wrangling-awk) or a general language is usually clearer.
