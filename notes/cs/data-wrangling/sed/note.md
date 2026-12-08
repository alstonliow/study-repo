---
title: "sed, the Stream Editor"
sources: [missing20-4, missing26-1]
requires: [cs/data-wrangling/regex-in-practice]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (2020 Lecture 4 "Data Wrangling", 2026 Lecture 1: sed, addresses, substitution); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-sed to cmd-sed, def-sed-substitute to cmd-sed-substitute, exm-sed-addresses to ses-sed-demo, exm-sed-capture to ses-sed-demo. -->

Data wrangling means turning text in one format into the format we need, and much of it is editing every line of a stream in the same way. `sed`, the *stream editor*, does that: instead of opening a file and changing it by hand, we give it short editing commands that it applies to each line as the text flows past.

## How sed works

::: {#cpt-sed-cycle .concept name="The sed cycle and addresses"}

`sed` reads its input line by line. For each line it puts the line in the *pattern space*, runs the commands of the script on it and then prints it, possibly changed. A command may be preceded by an *address* that restricts it to some lines: a line number `n` (`$` is the last line), a regular expression `/re/` (@cpt-practical-regex), or a range `a1,a2` from the first line matching `a1` to the next matching `a2`.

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


## Commands

::: {#cmd-sed .command name="sed"}

`sed '<script>' <file>...` applies the script to the files, or stdin. Common commands are `s` (substitute), `d` (delete the line, printing nothing), `p` (print the line now) and `y/abc/xyz/` (translate characters one for one).

`-n`
: turn off the automatic printing, so only lines printed by `p` appear

`-E`
: extended regular expressions (@cpt-regex-dialects)

`-i <suffix>`
: edit the files in place; GNU sed writes `-i`, the BSD sed of macOS needs a (possibly empty) suffix for the backup, `-i ''`

:::

::: {#cmd-sed-substitute .command name="s///"}

`s/<re>/<replacement>/<flags>` replaces the first match of `re` on the line by `replacement`. In the replacement, `\1`, ..., `\9` insert the text of the capture groups (@cpt-capture-group) and `&` the whole match.

`g`
: replace every match on the line

`p`
: print the line if a substitution was made

Any character may replace `/` as the delimiter: `s|/usr/local|/opt|` avoids escaping slashes.

:::

`sed` is a programming language of its own, with commands to insert text, join lines and branch, but beyond one-line substitutions and line selection a script in `awk` (@sec-cs-data-wrangling-awk) or a general language is usually clearer.

## Walkthrough

::: {#ses-sed-demo .session name="Addresses, substitution and extracting a field"}

Addresses first: lines 2 to 4, and from the line containing `3` to the end. Then a log `ssh.log` with four lines, of which the last has a user named `Disconnected from`:

```
$ seq 1 5 | sed -n "2,4p"
2
3
4
$ seq 1 5 | sed '/3/,$d'
1
2
$ cat ssh.log
Jan 17 sshd[1]: Disconnected from invalid user admin 1.2.3.4 port 22 [preauth]
Jan 17 sshd[2]: Disconnected from user root 5.6.7.8 port 2222
Jan 17 sshd[3]: Accepted key
Jan 17 sshd[4]: Disconnected from invalid user Disconnected from 46.97.239.16 port 55920 [preauth]
$ sed -n -E 's/.*Disconnected from (invalid |authenticating )?user (.*) [^ ]+ port [0-9]+( \[preauth\])?$/\2/p' ssh.log
admin
root
Disconnected from
$ sed -n '/Accepted/p' ssh.log
Jan 17 sshd[3]: Accepted key
$ echo abcabc | sed 'y/abc/ABC/'
ABCABC
$ echo 'foo foo' | sed 's/foo/bar/'
bar foo
$ echo 'foo foo' | sed 's/foo/bar/g'
bar bar
$ echo '/usr/local/bin' | sed 's|/usr/local|/opt|'
/opt/bin
$ echo 'John Smith' | sed -E 's/(.*) (.*)/\2, \1 (&)/'
Smith, John (John Smith)
$ sed -i '' 's/foo/bar/g' f.txt; cat f.txt
bar
bar
```

`-n` with `p` kept only the lines selected, as `grep` would, and `y` acted like `tr`. The long `s` command describes the *whole* line: an optional `invalid ` or `authenticating `, the word `user`, the name as group 2, one address `[^ ]+`, `port` and digits, and an optional ` [preauth]` before the end. Replacing the whole line by `\2` keeps only the name, and `-n` with `p` drops the lines that do not match, so only three names are printed. Because the parts after the name are fixed, even the user called `Disconnected from` is extracted correctly (@ses-regex-demo). The last commands show `g`, a different delimiter, `&` and the groups, and an in-place edit with the empty suffix of BSD sed.

:::

## Pitfalls

::: {#pit-sed-in-place-portable .pitfall name="sed -i differs between systems"}

`sed -i 's/a/b/' f` works on GNU sed and fails on macOS, where `-i` takes the suffix as its next argument. A portable script writes to a new file and renames it.

:::

::: {#pit-sed-first-match-only .pitfall name="Only the first match is replaced"}

Without the flag `g`, `s` changes one match per line.

:::

::: {#pit-sed-greedy .pitfall name="Greedy .* in the pattern"}

`.*` matches as much as it can (@cpt-greedy-lazy); anchor the pattern with the fixed words around the part to extract.

:::

::: {.callout-note collapse="true" title="Optional: reading a file by script"}

`sed -f script.sed file` reads the commands from a file, and `sed -n '$='` prints the number of lines. For anything that needs variables or arithmetic, use `awk`.

:::
