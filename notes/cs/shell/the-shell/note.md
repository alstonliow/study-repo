---
title: "The Shell, Commands and Paths"
sources: [missing26-1, missing20-1]
requires: []
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 1 "Course Overview + The Shell" (what the shell is, navigating, $PATH), with the 2020 Lecture 1 for `--help` and `man`; in our own wording, examples our own. -->

Computers are good at repetitive work, yet we rarely let them automate our own use of the computer. A graphical interface offers only the buttons someone built; a textual interface, the shell, lets us run any program, feed it input and combine programs into new tools.

::: {#def-shell .definition name="Shell, terminal and prompt"}

A *shell* is a program that reads commands as text, runs the programs they name and shows their output. A *terminal* (terminal emulator) is the window that displays the shell's text and sends it our keystrokes. The shell shows a *prompt* when it is ready for the next command, for example

```console
missing:~$
```

which names the machine (`missing`), the current working directory (`~`, the home directory) and ends in `$` for an ordinary user (`#` for the root user, @def-root-user). The most widely available shell on Linux and macOS is *Bash* (Bourne Again SHell); zsh and fish are popular alternatives with the same core ideas.

:::

::: {#def-command-line .definition name="Command, program and arguments"}

The shell splits a command line at whitespace into *words*. The first word names the program to run; the remaining words are passed to it, as strings, as its *arguments*:

$$
\texttt{echo hello world} \;\longmapsto\; \text{program } \texttt{echo},\ \text{arguments } [\texttt{hello}, \texttt{world}].
$$

An argument that contains spaces or other special characters is quoted, `"My Photos"`, or has those characters escaped with a backslash, `My\ Photos` (@def-quoting).

:::

Arguments that begin with `-` or `--` are *flags* by convention: `ls -l` and `ls --all` modify what `ls` does, single-letter flags can be grouped (`ls -la`), and a lone `--` ends the flags, so `rm -- -f` removes a file named `-f`. Most programs print a short summary of their flags with `--help`; `man prog` opens the full *manual page* (press `q` to leave it).

::: {#def-working-directory .definition name="Working directory, absolute and relative paths"}

Every shell has a *current working directory*, printed by `pwd` and changed by `cd`. A *path* is a sequence of directory names separated by `/`.

- An *absolute path* starts with `/`, the root of the file system, and is resolved from there.
- Any other path is *relative*: its first component is looked up in the working directory.
- Every directory contains two special entries: `.` is the directory itself and `..` its parent. `~` at the start of a word stands for the home directory.

:::

::: {#exm-path-resolution .example name="Resolving a relative path"}

Starting in `/`, the command `cd bin/../bin/././../bin/..` moves to `bin`, back up to `/`, into `bin` again, stays there twice, goes up, into `bin` and up once more. The working directory is `/` again, as `pwd` confirms (@fig-the-shell-1).

:::

::: {#fig-the-shell-1}

```{=latex}
\begin{center}
\begin{tikzpicture}
\node[box] (root) at (3,0) {\texttt{/}};
\node[box] (bin) at (0.8,-1.4) {\texttt{bin}};
\node[box] (usr) at (3,-1.4) {\texttt{usr}};
\node[box] (home) at (5.2,-1.4) {\texttt{home}};
\node[box] (lbin) at (3,-2.8) {\texttt{bin}};
\node[hl box] (me) at (5.2,-2.8) {\texttt{missing}};
\draw[faint] (root) -- (bin); \draw[faint] (root) -- (usr); \draw[faint] (root) -- (home);
\draw[faint] (usr) -- (lbin); \draw[faint] (home) -- (me);
\draw[->, emph] (me.east) .. controls (6.6,-2.2) and (6.6,-0.4) .. node[lab, right] {\texttt{../..}} (root.east);
\draw[->, emph] (root.west) .. controls (1.2,0.2) .. node[lab, above left] {\texttt{bin}} (bin.north);
\node[tick] at (5.2,-3.45) {working directory \texttt{\char`~}};
\end{tikzpicture}
\end{center}
```

A file system tree. From the home directory `/home/missing`, the relative path `../../bin` climbs two levels to `/` and descends into `/bin`; the absolute path `/bin` names the same directory from anywhere

:::

::: {#def-path-lookup .definition name="Program lookup and builtins"}

When the first word of a command contains no `/`, the shell first checks whether it is a *builtin*, a command implemented inside the shell itself (`cd`, `export`, `echo`, …). Otherwise it searches the directories listed, separated by `:`, in the environment variable `PATH` (@def-environment-variable), in order, and runs the first executable file with that name:

```console
missing:~$ echo $PATH
/usr/local/bin:/usr/bin:/bin
missing:~$ which date
/bin/date
```

A word that contains `/`, such as `/bin/date` or `./script.sh`, is used as a path directly and `PATH` is not consulted.

:::

`cd` has to be a builtin: a separate program would run as a child process (@def-environment-variable explains what a child inherits), and a child cannot change its parent's working directory. `type cd` prints `cd is a shell builtin`, while `type -a echo` shows both the builtin and `/bin/echo`.

So the programs we can run are exactly the builtins and the executable files in the directories of `PATH`; `ls /bin` lists many of them. A few simple ones come up constantly: `cat` prints files, `sort` sorts lines, `uniq` drops consecutive duplicate lines, `head` and `tail` print the first and last lines, and `grep pattern file` prints the lines that match a pattern (@sec-cs-data-wrangling-regex-in-practice).
