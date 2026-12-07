---
title: "Quoting and Expansion"
sources: [missing26-1, missing26-2, missing20-2]
requires: [cs/shell/the-shell]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lectures 1 and 2 (quoting, variables, globbing, command and process substitution), with the 2020 Lecture 2 for brace ranges; in our own wording, examples our own and checked in Bash. -->

In the shell the space character splits arguments, and the shell rewrites many words before the program ever sees them. Knowing which rewrites happen, and how quoting switches them off, explains most surprises in shell commands.

::: {#def-shell-variable .definition name="Shell variable"}

`name=value`, with no spaces around `=`, assigns a *shell variable*; `$name` (or `${name}`) is replaced by its value. All values are strings. With spaces, `foo = bar` runs the program `foo` with the arguments `=` and `bar`.

:::

::: {#def-quoting .definition name="Single, double and ANSI-C quotes"}

- Inside `'single quotes'` every character is literal: no variable, command or escape is expanded.
- Inside `"double quotes"` variables (`$x`), command substitution (`$(...)`) and arithmetic (`$((...))`) are expanded, but the result stays *one word*: no word splitting and no globbing.
- `$'...'` (ANSI-C quoting) is literal like single quotes, except that backslash escapes such as `\n` (newline) and `\t` (tab) are turned into the characters they name.

A backslash outside quotes makes the next character literal.

:::

::: {#exm-quoting .example name="The three kinds of quotes"}

After `foo=bar`, `echo "$foo" '$foo'` prints `bar $foo`. The command `echo $'cost: $5!\nnext'` prints `cost: $5!` and `next` on two lines: the `$` and `!` stay literal and `\n` becomes a newline. With `x="a   b"`, `echo $x` prints `a b` (the unquoted value is split into two words) while `echo "$x"` prints `a   b`.

:::

::: {#def-shell-expansions .definition name="Expansions"}

Before running a command the shell applies, in this order:

1. *brace expansion*: `pre{x,y,z}post` becomes `prexpost preypost prezpost`, and `{a..e}` or `{1..10}` becomes a range;
2. *variable*, *command* and *arithmetic* expansion: `$x`, `$(cmd)` (the standard output of `cmd`, trailing newlines removed) and `$((expr))` (integer arithmetic);
3. *word splitting* of the unquoted results of step 2 at whitespace;
4. *filename expansion* (*globbing*): a word containing `*` (any string, possibly empty), `?` (exactly one character) or `[...]` (one character from a set) is replaced by the sorted list of matching file names in the directory. A pattern that matches nothing is left as it is.

Quotes are removed last. Words inside double quotes take part only in step 2.

:::

::: {#fig-quoting-and-expansion-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (a) at (0,0) {\texttt{rm *\{.py,.sh\}}};
\node[box] (b) at (0,-1.3) {\texttt{rm *.py *.sh}};
\node[box] (c) at (0,-2.6) {\texttt{rm a.py b.py run.sh}};
\node[hl box] (d) at (0,-3.9) {\texttt{rm} gets 3 arguments};
\draw[->] (a) -- node[lab, right] {brace expansion} (b);
\draw[->] (b) -- node[lab, right] {globbing in the directory} (c);
\draw[->] (c) -- node[lab, right] {run the program} (d);
\end{tikzpicture}
\end{center}
```

The shell, not `rm`, turns one pattern into three file names; `rm` never sees `*`

:::

::: {#exm-globbing .example name="Globs and braces"}

In a directory with the files `foo`, `foo1`, `foo2`, `foo10` and `bar`, `echo foo?` prints `foo1 foo2`, and `echo foo*` prints `foo foo1 foo10 foo2` (sorted as strings). `echo {a,b}{1,2}` prints `a1 a2 b1 b2`, and `touch {src,docs}/{a..c}.md` creates six files with one command. `echo nomatch*` prints `nomatch*` unchanged.

:::

Because the shell expands a glob before the program runs, a program that accepts several file arguments works on all matches: `rm *.py` replaces a loop over `ls` output. Quoting a glob, `find . -name '*.py'`, does the opposite: it passes the pattern itself to a program that does its own matching (@sec-cs-shell-finding-files-and-code).

::: {#def-process-substitution .definition name="Process substitution"}

`<(cmd)` runs `cmd` and is replaced by the name of a file (a pipe) from which its standard output can be read. It serves programs that want file names rather than standard input:

```bash
diff <(ls src) <(ls docs)
```

compares the listings of two directories without temporary files.

:::

Command substitution in a `for` loop, `for f in $(ls)`, is split into words at whitespace, so a file name with a space becomes two words. Globs do not have this problem: `for f in *` gives each file name as one word, and `"$f"` keeps it whole when it is used.
