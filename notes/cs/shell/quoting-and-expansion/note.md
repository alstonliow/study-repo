---
title: "Quoting and Expansion"
sources: [missing26-1, missing26-2, missing20-2]
requires: [cs/shell/the-shell]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lectures 1 and 2 (quoting, variables, globbing, command and process substitution), with the 2020 Lecture 2 for brace ranges; in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-shell-variable to cpt-shell-variable, def-quoting to cpt-quoting, exm-quoting to ses-quoting-demo, def-shell-expansions to cpt-shell-expansions, exm-globbing to ses-quoting-demo, def-process-substitution to cpt-process-substitution. -->

In the shell the space character splits arguments, and the shell rewrites many words before the program ever sees them. Knowing which rewrites happen, and how quoting switches them off, explains most surprises in shell commands.

## How words are rewritten

::: {#cpt-shell-variable .concept name="Shell variable"}

`name=value`, with no spaces around `=`, assigns a *shell variable*; `$name` (or `${name}`) is replaced by its value. All values are strings. With spaces, `foo = bar` runs the program `foo` with the arguments `=` and `bar`.

:::

::: {#cpt-quoting .concept name="Single, double and ANSI-C quotes"}

- Inside `'single quotes'` every character is literal: no variable, command or escape is expanded.
- Inside `"double quotes"` variables (`$x`), command substitution (`$(...)`) and arithmetic (`$((...))`) are expanded, but the result stays *one word*: no word splitting and no globbing.
- `$'...'` (ANSI-C quoting) is literal like single quotes, except that backslash escapes such as `\n` (newline) and `\t` (tab) become the characters they name.

A backslash outside quotes makes the next character literal.

:::

::: {#cpt-shell-expansions .concept name="Expansions"}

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


Because the shell expands a glob before the program runs, a program that accepts several file arguments works on all matches: `rm *.py` replaces a loop over `ls` output. Quoting a glob, `find . -name '*.py'`, does the opposite: it passes the pattern itself to a program that does its own matching (@sec-cs-shell-finding-files-and-code).

::: {#cpt-process-substitution .concept name="Process substitution"}

`<(cmd)` runs `cmd` and is replaced by the name of a file (a pipe) from which its standard output can be read. It serves programs that want file names rather than standard input.

:::

## Commands

::: {#cmd-echo .command name="echo"}

`echo [-n] <word>...` prints its arguments separated by single spaces, which makes it the quickest way to see what the shell has made of a command line (@cpt-shell-expansions).

`-n`
: do not print the final newline

:::

::: {#cmd-printf .command name="printf"}

`printf '<format>' <word>...` prints text exactly as the format says, with `\n` for a newline and `%s` for the next argument. Unlike `echo` it behaves the same in every shell, so scripts prefer it for anything more than a plain line.

:::

`seq a b` prints the numbers from `a` to `b`, one per line, and `touch f` creates an empty file, which is how the directory below is built.

## Walkthrough

::: {#ses-quoting-demo .session name="What the shell does to a command line"}

The directory holds the files `foo`, `foo1`, `foo2`, `foo10`, `bar` and `my file.txt`. First the three kinds of quotes (@cpt-quoting), and the effect of quoting on word splitting:

```
$ foo=bar
$ echo "$foo" '$foo'
bar $foo
$ echo $'cost: $5!\nnext'
cost: $5!
next
$ x="a   b"
$ echo $x
a b
$ echo "$x"
a   b
$ echo foo?
foo1 foo2
$ echo foo*
foo foo1 foo10 foo2
$ echo {a,b}{1,2}
a1 a2 b1 b2
$ echo nomatch*
nomatch*
$ for f in $(ls my*); do echo "[$f]"; done
[my]
[file.txt]
$ for f in my*; do echo "[$f]"; done
[my file.txt]
$ diff <(ls src) <(ls docs)
1,2c1
< a.c
< b.c
---
> a.md
```

The unquoted variable became two words, so `echo` printed them with one space. `foo?` matched exactly one more character, `foo*` any number and in string order (`foo10` before `foo2`), and the pattern that matched nothing stayed as it was (@cpt-shell-expansions). The loop over the output of `ls` cut `my file.txt` into two words, the loop over the glob did not.

:::

## Pitfalls

::: {#pit-unquoted-variable .pitfall name="An unquoted variable is split and globbed"}

`rm $file` with `file="my file.txt"` removes two files that do not exist. Quote every expansion that stands for one value, `rm "$file"`.

:::

::: {#pit-for-in-ls .pitfall name="Looping over ls output"}

`for f in $(ls)` splits at whitespace; `for f in *` does not. The loop over `$(...)` is acceptable only for output known to hold no spaces, such as `seq`.

:::

::: {#pit-single-quote-variable .pitfall name="Single quotes block variables"}

`echo '$HOME'` prints the dollar sign and the word. Use double quotes when the value should be inserted.

:::

::: {.callout-note collapse="true" title="Optional: ordering of the expansions"}

Brace expansion happens before variables, so `{1..$n}` does not count to `$n` in Bash; use `seq 1 "$n"` instead. Arithmetic is integer only: `$((7/2))` is `3`.

:::
