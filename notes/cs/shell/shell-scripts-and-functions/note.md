---
title: "Shell Scripts and Functions"
sources: [missing26-1, missing26-2, missing20-2]
requires: [cs/shell/exit-status-and-control-flow]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 1 (shebang, `set -euo pipefail`) and Lecture 2 "Arguments", with the 2020 Lecture 2 for special parameters, functions and how they differ from scripts; in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-shell-script to cpt-shell-script, def-positional-parameters to cpt-positional-parameters, exm-quoted-arguments to ses-scripts-demo, def-strict-mode to cpt-strict-mode, def-shell-function to cpt-shell-function. -->

Long commands are better kept in a file than retyped at the prompt; Bash is a full programming language with variables, conditionals, loops and functions. A shell script, however, gets its inputs and returns its results through the conventions of command-line programs, not through typed parameters.

## Scripts and functions

::: {#cpt-shell-script .concept name="Shell script and shebang"}

A *shell script* is a text file of shell commands. If its first line is a *shebang* `#!interpreter [arg]` and the file is executable (`chmod +x`, @cmd-chmod), running `./script` makes the kernel start `interpreter [arg] ./script`. The line `#!/usr/bin/env bash` lets `env` find `bash` through `PATH`, so the script works wherever Bash is installed; the same mechanism runs scripts in any language, e.g. `#!/usr/bin/env python3`. Without the execute bit, `bash script` still runs the file.

:::

::: {#cpt-positional-parameters .concept name="Positional and special parameters"}

Inside a script or function `$0` is the script's name and `$1`, `$2`, ... (`${10}` from the tenth on) are the arguments. `$#` is their number, `"$@"` all of them with each as one word, `$?` the exit status of the last command, `$$` the process id of the shell and `$!` the process id of the last background command. `shift` drops `$1` and renumbers the rest.

:::

::: {#cpt-strict-mode .concept name="Strict mode"}

The line `set -euo pipefail` near the top of a script makes Bash stop early instead of carrying on after an error:

- `-e`: exit as soon as a command fails (outside conditions such as `if c` or `c ||`);
- `-u`: using an unset variable is an error, not the empty string;
- `-o pipefail`: a pipeline fails if any of its commands fails, not only the last.

:::

::: {#cpt-shell-function .concept name="Shell function"}

`name() { commands; }` defines a *function*. It is called like a program, `name arg1 arg2`, sees its arguments as `$1`, `$2`, ..., `$#` and `"$@"`, returns a status with `return n`, and can declare `local` variables. Its "result" is what it prints on stdout, captured with `$(name ...)`.

:::

For example `mcd() { mkdir -p "$1"; cd "$1"; }` creates a directory and moves into it. A script could not do this, which is one of four differences:

1. a function is written in the shell's own language, a script in any language with a shebang;
2. a function is read once, when it is defined (re-`source` the file after editing it); a script is read every time it runs;
3. a function runs *in the current shell*, so it can change the working directory and variables; a script runs in a *child process* and cannot (@fig-shell-scripts-and-functions-1);
4. a script sees only the exported environment (@cpt-environment-variable); a function sees all shell variables.

::: {#fig-shell-scripts-and-functions-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[regionA] (-0.3,-0.4) rectangle (4.3,1.3); \node[lab] at (2,1.0) {interactive shell (cwd \texttt{\char`~})};
\node[hl box] (f) at (1,0.2) {\texttt{mcd x}};
\node[tick] at (2.9,0.2) {cwd becomes \texttt{\char`~/x}};
\draw[regionB] (5.5,-0.4) rectangle (9.8,1.3); \node[lab] at (7.65,1.0) {child process \texttt{bash mcd.sh x}};
\node[box] (s) at (6.6,0.2) {\texttt{cd x}};
\node[tick] at (8.6,0.2) {child's cwd only};
\draw[->] (4.3,0.6) -- node[lab, above] {fork + exec} (5.5,0.6);
\draw[->, faint] (5.5,-0.1) -- node[lab, below] {exit status} (4.3,-0.1);
\end{tikzpicture}
\end{center}
```

A function runs in the shell that calls it; a script runs in a child process whose working directory and variables vanish when it exits, leaving only its exit status and output

:::


## Commands

::: {#cmd-source .command name="source"}

`source <file>` (or `. <file>`) runs the commands of the file in the current shell, which is how function definitions and configuration files such as `~/.bashrc` are loaded (@sec-cs-shell-multiplexers-and-dotfiles).

:::

::: {#cmd-set .command name="set"}

`set [-euxo pipefail]` changes how the shell runs the commands that follow (@cpt-strict-mode).

`-e`, `-u`, `-o pipefail`
: stop on errors, on unset variables, on a failing pipeline

`-x`
: print each command, after expansion, before running it: the simplest way to trace a script

:::

::: {#cmd-shift .command name="shift"}

`shift [<n>]` drops the first `n` (default 1) positional parameters, so a loop can take options one at a time: `while [[ $# -gt 0 ]]; do ...; shift; done`.

:::

## Walkthrough

::: {#ses-scripts-demo .session name="Arguments, functions and strict mode"}

`args.sh` prints the number of arguments and then each word of `"$@"` in brackets and of unquoted `$@` in angle brackets (@cpt-positional-parameters):

```
$ cat args.sh
#!/usr/bin/env bash
echo "$# args"
for a in "$@"; do echo "[$a]"; done
for a in $@; do echo "<$a>"; done
$ ./args.sh "a b" c
2 args
[a b]
[c]
<a>
<b>
<c>
$ mkdir x; cd x; cd ..; bash go.sh x; pwd
/tmp/demo/s
$ mcd() { mkdir -p "$1"; cd "$1"; }
$ mcd y/z
$ pwd
/tmp/demo/s/y/z
$ bash strict.sh; echo "status $?"
start
status 1
$ bash unset.sh; echo "status $?"
bash: nothing: unbound variable
status 1
$ false | true; echo $?
0
$ set -o pipefail; false | true; echo $?
1
$ bash -x -c 'a=1; echo $a'
+ a=1
+ echo 1
1
```

Unquoted, the argument `a b` was split again into `<a>` and `<b>`, so loops over arguments should always be `for a in "$@"`. The script `go.sh` changed directory in its child process and left `pwd` alone, while the function `mcd` moved the shell itself. In the second directory the strict script stopped at `false` and never printed `not reached`; `-u` turned the use of an unset variable into an error; `pipefail` made the pipeline `false | true` report 1; and `-x` printed the commands as they ran, each behind `+`.

:::

## Pitfalls

::: {#pit-script-cd .pitfall name="A script cannot change the caller's directory"}

`cd` and variable assignments in a script vanish when it exits. Write a function and `source` it.

:::

::: {#pit-set-e-conditions .pitfall name="set -e does not fire everywhere"}

A failing command inside `if`, `while`, `&&` or `||` does not stop the script, and a failure on the left of a pipe is invisible without `pipefail`. Do not rely on `-e` as the only check.

:::

::: {#pit-unquoted-arguments .pitfall name="Unquoted $@ and $1"}

`cp $1 backup/` fails for names with spaces; write `cp "$1" backup/`.

:::

::: {.callout-note collapse="true" title="Optional: local variables and shellcheck"}

Inside a function, `local x=1` keeps `x` from leaking into the shell. The program `shellcheck script.sh` reports most quoting mistakes of this note before the script is run.

:::
