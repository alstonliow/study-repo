---
title: "Environment Variables"
sources: [missing26-1, missing26-2, missing20-2]
requires: [cs/shell/shell-scripts-and-functions]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 2 "Environment variables" and "Customizing the shell" ($PATH), with the 2020 Lecture 2 for functions versus scripts; in our own wording, examples our own and checked in Bash. -->

Besides arguments and stdin, a program receives a third kind of input: a set of named strings handed down from the process that started it. This is how settings such as the search path, the home directory or a debug switch reach every program without being passed on each command line.

::: {#def-environment-variable .definition name="Environment and environment variable"}

Every process has an *environment*, a list of `NAME=value` strings. When a process starts a program, the child receives a *copy* of the parent's environment. An *environment variable* is one of these entries; `printenv` lists them and `printenv NAME` prints one.

:::

In the shell, environment variables appear as ordinary shell variables, but not every shell variable is in the environment. Three operations move a variable between the two:

::: {#def-export .definition name="Exporting variables"}

- `export NAME=value` (or `export NAME` for an existing variable) marks `NAME` for export: every program the shell starts from then on receives it.
- `NAME=value cmd` puts `NAME` into the environment of `cmd` only, leaving the shell's own variables unchanged.
- `unset NAME` removes the variable from the shell and from the environment of later children.

:::

::: {#exm-export .example name="What a child sees"}

After `x=1`, the command `bash -c 'echo "[$x]"'` prints `[]`: `x` is a shell variable but not in the environment. After `export x` the same command prints `[1]`. `y=2 bash -c 'echo "[$y]"'` prints `[2]`, and afterwards `echo "[$y]"` in the shell prints `[]`. Likewise `TZ=Asia/Tokyo date` shows the time in Tokyo without changing `TZ` for anything else.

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

Since the copy goes only downwards, no program can change the environment of the shell that started it. That is why `export z=3` in a script, or `cd` in a separate program, has no effect on the calling shell, and why commands that must change the shell itself are builtins or functions (@def-path-lookup, @def-shell-function).

::: {#def-common-environment .definition name="Common environment variables"}

| variable | meaning |
|---|---|
| `PATH` | directories searched for programs (@def-path-lookup) |
| `HOME` | the home directory, the target of `cd` and `~` |
| `PWD` | the current working directory |
| `USER` | the user name |
| `SHELL` | the user's login shell |
| `EDITOR` | the editor programs open for text input |
| `LANG`, `LC_ALL` | language and character set, which also change the sort order of `sort` |

:::

Adding a directory to the search path, as installation instructions often ask, prepends or appends it in the current shell and its future children:

```bash
export PATH="$HOME/.local/bin:$PATH"
```

To make the change permanent it goes into a startup file such as `~/.bashrc`, which every new interactive shell reads (@sec-cs-shell-multiplexers-and-dotfiles). `diff <(printenv | sort) <(set | sort)` shows the shell variables that are not in the environment.
