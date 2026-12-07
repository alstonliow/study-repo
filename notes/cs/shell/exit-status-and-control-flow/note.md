---
title: "Exit Status and Control Flow"
sources: [missing26-1, missing26-2, missing20-2]
requires: [cs/shell/quoting-and-expansion]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 1 "The shell language" and Lecture 2 "Return codes", with the 2020 Lecture 2 for `;` and the `[[ ]]` advice; in our own wording, examples our own and checked in Bash. -->

A shell program's main output goes to its streams and to files, so the shell needs another channel to learn whether a command worked. That channel is a small number returned by every command, and all of the shell's conditionals and loops are built on it.

::: {#def-exit-status .definition name="Exit status"}

Every command ends with an *exit status* (return code), an integer from $0$ to $255$. By convention

$$
\text{status} = 0 \iff \text{success}, \qquad \text{status} \neq 0 \iff \text{failure},
$$

and different nonzero values may name different failures. The special parameter `$?` holds the status of the last command. A script sets its status with `exit n` and a function with `return n`; without them the status is that of the last command run. The programs `true` and `false` do nothing and return $0$ and $1$.

:::

So the shell's "true" is $0$, the opposite of the convention in C. `grep` follows the convention closely: it returns $0$ if some line matched, $1$ if none did and $2$ on an error such as a missing file.

::: {#def-command-lists .definition name="Sequences and short-circuit operators"}

- `c1 ; c2` runs `c1`, then `c2`, whatever the status of `c1`.
- `c1 && c2` runs `c2` only if `c1` succeeded.
- `c1 || c2` runs `c2` only if `c1` failed.
- `! c` inverts the status of `c` (success becomes $1$, failure $0$).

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

::: {#exm-short-circuit .example name="Short circuits"}

`false || echo a` prints `a`; `true && echo b` prints `b`; `false && echo c` prints nothing, and `$?` is then $1$, the status of `false`. `grep -q pattern file && echo found` prints `found` only if the file has a matching line (`-q` suppresses the matched lines).

:::

::: {#def-shell-conditionals .definition name="Conditionals and loops"}

- `if c; then ...; elif c2; then ...; else ...; fi` runs the first branch whose condition command succeeds.
- `while c; do ...; done` repeats the body while `c` succeeds; `until c` repeats while it fails.
- `for v in w1 w2 ...; do ...; done` runs the body once per word, with `$v` set to it.
- `case $x in pat1) ...;; pat2|pat3) ...;; *) ...;; esac` runs the branch of the first glob pattern that matches `$x`.

The condition is any command. The usual one is `test`, also written `[ ... ]`, or Bash's builtin `[[ ... ]]`, which evaluates file tests (`-f f` regular file exists, `-d d` directory exists), string comparisons (`=`, `!=`, `-z s` empty) and integer comparisons (`-eq`, `-ne`, `-lt`, `-le`, `-gt`, `-ge`).

:::

Prefer `[[ ... ]]` in Bash scripts: inside it a variable is not split into words or globbed, so `[[ $x = "a b" ]]` works even when `$x` is empty or contains spaces, where `[ $x = "a b" ]` breaks. Arithmetic has its own form, `(( n < 10 ))`, whose status is $0$ when the expression is nonzero.

::: {#exm-loops .example name="Loops"}

`for i in $(seq 1 3); do echo -n "$i "; done` prints `1 2 3 `, iterating over the output of `seq`. After `n=0; while [[ $n -lt 3 ]]; do n=$((n+1)); done` the value of `$n` is `3`.

:::
