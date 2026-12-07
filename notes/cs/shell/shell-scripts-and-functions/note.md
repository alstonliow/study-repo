---
title: "Shell Scripts and Functions"
sources: [missing26-1, missing26-2, missing20-2]
requires: [cs/shell/exit-status-and-control-flow]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 1 (shebang, `set -euo pipefail`) and Lecture 2 "Arguments", with the 2020 Lecture 2 for special parameters, functions and how they differ from scripts; in our own wording, examples our own and checked in Bash. -->

Long commands are better kept in a file than retyped at the prompt; Bash is a full programming language with variables, conditionals, loops and functions. A shell script, however, gets its inputs and returns its results through the conventions of command-line programs, not through typed parameters.

::: {#def-shell-script .definition name="Shell script and shebang"}

A *shell script* is a text file of shell commands. If its first line is a *shebang* `#!interpreter [arg]` and the file is executable (`chmod +x`, @def-permission-bits), running `./script` makes the kernel start `interpreter [arg] ./script`. Writing

```bash
#!/usr/bin/env bash
```

lets `env` find `bash` through `PATH`, so the script works wherever Bash is installed. The same mechanism runs scripts in any language, e.g. `#!/usr/bin/env python3`. Without the execute bit, `bash script` still runs the file.

:::

::: {#def-positional-parameters .definition name="Positional and special parameters"}

Inside a script or function:

| parameter | value |
|---|---|
| `$0` | the script's name |
| `$1`, …, `$9`, `${10}` | the arguments |
| `$#` | the number of arguments |
| `"$@"` | all arguments, each as one word |
| `$?` | exit status of the last command |
| `$$` | process id of the shell |
| `$!` | process id of the last background command |

`shift` drops `$1` and renumbers the rest.

:::

::: {#exm-quoted-arguments .example name="Quoting the argument list"}

Word splitting (@def-shell-expansions) applies to the argument list too. For a script that prints `$#` and then each word of `"$@"` and of unquoted `$@` in brackets, `./args.sh "a b" c` reports `2 args`, then `[a b]` and `[c]` for `"$@"`, but three words `a`, `b`, `c` for `$@`: unquoted, the argument `a b` is split again. Loops over arguments should always be `for a in "$@"`.

:::

::: {#def-strict-mode .definition name="Strict mode"}

The line `set -euo pipefail` near the top of a script makes Bash stop early instead of carrying on after an error:

- `-e`: exit as soon as a command fails (outside conditions such as `if c` or `c ||`);
- `-u`: using an unset variable is an error, not the empty string;
- `-o pipefail`: a pipeline fails if any of its commands fails, not only the last.

`set -x` prints each command, after expansion, before running it, which is the simplest way to trace a script.

:::

::: {#def-shell-function .definition name="Shell function"}

`name() { commands; }` defines a *function*. It is called like a program, `name arg1 arg2`, sees its arguments as `$1`, `$2`, …, `$#` and `"$@"`, returns a status with `return n`, and can declare `local` variables. Its "result" is what it prints on stdout, captured with `$(name ...)`.

:::

For example `mcd() { mkdir -p "$1"; cd "$1"; }` creates a directory and moves into it; after `mcd x/y` the working directory is `x/y`. A script could not do this, which is one of four differences:

1. a function is written in the shell's own language, a script in any language with a shebang;
2. a function is read once, when it is defined (re-`source` the file after editing it); a script is read every time it runs;
3. a function runs *in the current shell*, so it can change the working directory and variables; a script runs in a *child process* and cannot (@fig-shell-scripts-and-functions-1);
4. a script sees only the exported environment (@def-environment-variable); a function sees all shell variables.

`source file` (or `. file`) runs the commands of `file` in the current shell, which is how function definitions and configuration files such as `~/.bashrc` are loaded (@sec-cs-shell-multiplexers-and-dotfiles).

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
