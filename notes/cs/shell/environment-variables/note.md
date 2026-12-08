---
title: "Environment Variables"
sources: [missing26-1, missing26-2, missing20-2]
requires: [cs/shell/shell-scripts-and-functions]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 2 "Environment variables" and "Customizing the shell" ($PATH), with the 2020 Lecture 2 for functions versus scripts; in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-environment-variable to cpt-environment-variable, def-export to cmd-export, exm-export to ses-environment-demo, def-common-environment to cpt-common-environment. -->

Besides arguments and stdin, a program receives a third kind of input: a set of named strings handed down from the process that started it. This is how settings such as the search path, the home directory or a debug switch reach every program without being passed on each command line.

## The environment

::: {#cpt-environment-variable .concept name="Environment and environment variable"}

Every process has an *environment*, a list of `NAME=value` strings. When a process starts a program, the child receives a *copy* of the parent's environment. An *environment variable* is one of these entries. In the shell, environment variables appear as ordinary shell variables (@cpt-shell-variable), but not every shell variable is in the environment.

:::

::: {#fig-environment-variables-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[regionA] (0,0) rectangle (4.2,2.2); \node[lab] at (2.1,1.9) {shell};
\node[tick, anchor=west] at (0.2,1.4) {\texttt{PATH=/usr/bin:/bin}};
\node[tick, anchor=west] at (0.2,1.0) {\texttt{DEBUG=1} \ (exported)};
\node[tick, anchor=west] at (0.2,0.6) {\texttt{x=5} \ (not exported)};
\draw[regionB] (6,0) rectangle (10.2,2.2); \node[lab] at (8.1,1.9) {child program};
\node[tick, anchor=west] at (6.2,1.4) {\texttt{PATH=/usr/bin:/bin}};
\node[tick, anchor=west] at (6.2,1.0) {\texttt{DEBUG=1}};
\node[tick, anchor=west] at (6.2,0.6) {\texttt{DEBUG=0} \ (its own change)};
\draw[->, emph] (4.2,1.2) -- node[lab, above] {copy at start} (6,1.2);
\draw[->, faint] (6,0.35) -- node[lab, below] {never copied back} (4.2,0.35);
\end{tikzpicture}
\end{center}
```

A child gets a copy of the exported variables when it starts; what it changes afterwards stays in the child

:::


Since the copy goes only downwards, no program can change the environment of the shell that started it. That is why `export z=3` in a script, or `cd` in a separate program, has no effect on the calling shell, and why commands that must change the shell itself are builtins or functions (@cpt-path-lookup, @cpt-shell-function).

::: {#cpt-common-environment .concept name="Common environment variables"}

| variable | meaning |
|---|---|
| `PATH` | directories searched for programs (@cpt-path-lookup) |
| `HOME` | the home directory, the target of `cd` and `~` |
| `PWD` | the current working directory |
| `USER` | the user name |
| `SHELL` | the user's login shell |
| `EDITOR` | the editor programs open for text input |
| `LANG`, `LC_ALL` | language and character set, which also change the sort order of `sort` |

:::

## Commands

::: {#cmd-export .command name="export"}

`export <NAME>[=<value>]` marks a variable for export: every program the shell starts from then on receives it.

`<NAME>=<value> <cmd>`
: put `NAME` into the environment of `cmd` only, leaving the shell's own variables unchanged

`unset <NAME>`
: remove the variable from the shell and from the environment of later children

:::

::: {#cmd-printenv .command name="printenv"}

`printenv [<NAME>]` lists the environment, or prints one variable (status 1 if it is not set). `set` lists all shell variables, and `diff <(printenv | sort) <(set | sort)` shows the ones that are not exported.

:::

Adding a directory to the search path, as installation instructions often ask, prepends it in the current shell and its future children: `export PATH="$HOME/.local/bin:$PATH"`. To make the change permanent it goes into a startup file such as `~/.bashrc`, which every new interactive shell reads (@sec-cs-shell-multiplexers-and-dotfiles).

## Walkthrough

::: {#ses-environment-demo .session name="What a child process sees"}

`bash -c '...'` starts a child shell that prints `x` inside brackets, so an empty value is visible:

```
$ x=1
$ bash -c 'echo "[$x]"'
[]
$ export x
$ bash -c 'echo "[$x]"'
[1]
$ y=2 bash -c 'echo "[$y]"'
[2]
$ echo "[$y]"
[]
$ printenv x
1
$ printenv y; echo $?
1
$ export PATH="$HOME/.local/bin:$PATH"
$ echo $PATH
/tmp/demo/home/.local/bin:/usr/bin:/bin
$ bash -c 'x=5; echo $x'; echo $x
5
1
$ unset x; printenv x; echo $?
1
```

Before `export`, `x` was a shell variable only and the child printed `[]`. After it the child received a copy. `y=2 bash -c ...` put `y` into the child's environment alone, and the shell's `y` stayed empty. A child may change its copy (`x=5`) without touching the parent's `x`, which is still `1`. The prepended `PATH` shows the new directory first, where it is searched first.

:::

## Pitfalls

::: {#pit-export-in-script .pitfall name="export in a script does not reach the caller"}

The script runs in a child process (@cpt-shell-script); to set variables in the current shell, `source` the file.

:::

::: {#pit-path-overwrite .pitfall name="Overwriting PATH instead of extending it"}

`export PATH=/opt/tool/bin` leaves no `ls` or `cat` findable. Always include the old value: `PATH="/opt/tool/bin:$PATH"`.

:::

::: {#pit-secrets-in-environment .pitfall name="Secrets in the environment"}

Every child inherits exported variables, and `ps` or crash reports can show them. Pass a key to the one command that needs it (`KEY=... cmd`) and keep it out of shell history.

:::

::: {.callout-note collapse="true" title="Optional: login and interactive shells"}

A login Bash reads `~/.bash_profile`, an interactive non-login Bash reads `~/.bashrc`; many setups make the first `source` the second.

:::
