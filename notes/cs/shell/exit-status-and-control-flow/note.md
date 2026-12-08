---
title: "Exit Status and Control Flow"
sources: [missing26-1, missing26-2, missing20-2]
requires: [cs/shell/quoting-and-expansion]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 1 "The shell language" and Lecture 2 "Return codes", with the 2020 Lecture 2 for `;` and the `[[ ]]` advice; in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-exit-status to cpt-exit-status, def-command-lists to cpt-command-lists, exm-short-circuit to ses-exit-demo, def-shell-conditionals to cpt-shell-conditionals, exm-loops to ses-exit-demo. -->

A shell program's main output goes to its streams and to files, so the shell needs another channel to learn whether a command worked. That channel is a small number returned by every command, and all of the shell's conditionals and loops are built on it.

## Exit status and branching

::: {#cpt-exit-status .concept name="Exit status"}

Every command ends with an *exit status* (return code), an integer from 0 to 255. By convention 0 means success and any nonzero value means failure; different nonzero values may name different failures. The special parameter `$?` holds the status of the last command. A script sets its status with `exit n` and a function with `return n`; without them the status is that of the last command run.

So the shell's "true" is 0, the opposite of the convention in C. `grep` follows the convention closely: it returns 0 if some line matched, 1 if none did and 2 on an error such as a missing file.

:::

::: {#cpt-command-lists .concept name="Sequences and short-circuit operators"}

- `c1 ; c2` runs `c1`, then `c2`, whatever the status of `c1`.
- `c1 && c2` runs `c2` only if `c1` succeeded.
- `c1 || c2` runs `c2` only if `c1` failed.
- `! c` inverts the status of `c`.

The status of a list is the status of the last command that ran. `&&` and `||` have equal precedence and group from the left.

:::

::: {#fig-exit-status-and-control-flow-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (c1) at (0,0) {\texttt{c1}};
\node[box] (c2) at (3,0.9) {\texttt{c2}};
\node[box] (c3) at (3,-0.9) {\texttt{c3}};
\node[hl box] (e) at (6,0) {next command};
\draw[->] (c1) -- node[lab, above left] {status $0$} (c2);
\draw[->] (c1) -- node[lab, below left] {status $\ne 0$} (c3);
\draw[->] (c2) -- (e); \draw[->] (c3) -- (e);
\node[tick] at (3,-2.0) {\texttt{c1 \&\& c2 || c3}\quad (but \texttt{c3} also runs if \texttt{c2} fails)};
\end{tikzpicture}
\end{center}
```

Branching on the exit status. `if c1; then c2; else c3; fi` follows exactly these two arrows; the one-line form `c1 && c2 || c3` runs `c3` also when `c1` succeeds and `c2` fails

:::


::: {#cpt-shell-conditionals .concept name="Conditionals and loops"}

The condition of `if`, `while` and `until` is any command; it holds when its status is 0. `case $x in pat) ...;; esac` runs the branch of the first glob pattern that matches. The usual condition is `test`, also written `[ ... ]`, or Bash's builtin `[[ ... ]]`, which evaluates file tests (`-f f` regular file exists, `-d d` directory exists), string comparisons (`=`, `!=`, `-z s` empty) and integer comparisons (`-eq`, `-ne`, `-lt`, `-le`, `-gt`, `-ge`). Inside `[[ ]]` a variable is not split into words or globbed, so it is the safer form.

:::

## Commands

::: {#cmd-if .command name="if"}

`if <command>; then ...; elif <command>; then ...; else ...; fi` runs the first branch whose condition command succeeds.

:::

::: {#cmd-while .command name="while / until"}

`while <command>; do ...; done` repeats the body while the command succeeds; `until` repeats while it fails.

:::

::: {#cmd-for .command name="for"}

`for <v> in <word>...; do ...; done` runs the body once per word, with `$v` set to it. `break` leaves the loop and `continue` starts the next round.

:::

::: {#cmd-test .command name="[[ ]]"}

`[[ <expression> ]]` evaluates a condition (Bash). The expression may combine tests with `&&`, `||` and `!`.

`-f <file>`, `-d <dir>`
: the file or directory exists

`-z <string>`
: the string is empty

`<a> -lt <b>`
: integer comparison (`-eq`, `-ne`, `-le`, `-gt`, `-ge`)

`(( n < 10 ))` evaluates integer arithmetic instead; its status is 0 when the expression is nonzero.

:::

## Walkthrough

::: {#ses-exit-demo .session name="Statuses, short circuits and loops"}

`true` and `false` do nothing and return 0 and 1. `grep` shows its three statuses, then the operators use them (@cpt-command-lists):

```
$ true; echo $?
0
$ false; echo $?
1
$ grep one words; echo $?
one
0
$ grep three words; echo $?
1
$ grep one nofile; echo $?
grep: nofile: No such file or directory
2
$ false && echo ran
$ false || echo ran
ran
$ true && echo yes || echo no
yes
$ true && false || echo "c3 ran after c2 failed"
c3 ran after c2 failed
$ for i in $(seq 1 3); do echo -n "$i "; done; echo
1 2 3 
$ n=0; while [[ $n -lt 3 ]]; do n=$((n+1)); done; echo $n
3
$ x=; [[ $x = "a b" ]] && echo same || echo different
different
$ [ $x = "a b" ]
bash: [: =: unary operator expected
```

`false && echo ran` printed nothing, and the status stayed 1. The line `true && false || echo ...` shows the trap of the one-line form of `if`: the third command also runs when the second one fails (@fig-exit-status-and-control-flow-1). With an empty variable, `[[ ]]` treated it as an empty string while `[ ]` lost the word and failed with a syntax error.

:::

## Pitfalls

::: {#pit-and-or-ternary .pitfall name="c1 && c2 || c3 is not if-else"}

`c3` runs when `c1` fails *or* when `c1` succeeds and `c2` fails. Use `if c1; then c2; else c3; fi` when that matters.

:::

::: {#pit-single-bracket .pitfall name="Unquoted variables inside [ ]"}

`[ $x = "a b" ]` breaks when `$x` is empty or contains spaces. Prefer `[[ $x = "a b" ]]`, or quote: `[ "$x" = "a b" ]`.

:::

::: {#pit-status-of-last .pitfall name="$? is overwritten by every command"}

Even `echo $?` resets it. Save it first: `s=$?`.

:::

::: {.callout-note collapse="true" title="Optional: case"}

`case $f in *.py) echo python;; *.c|*.h) echo c;; *) echo other;; esac` matches `$f` against glob patterns in order and runs the first branch that matches.

:::
