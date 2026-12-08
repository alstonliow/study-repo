---
title: "The Shell, Commands and Paths"
sources: [missing26-1, missing20-1]
requires: []
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 1 "Course Overview + The Shell" (what the shell is, navigating, $PATH), with the 2020 Lecture 1 for `--help` and `man`; in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-shell to cpt-shell, def-command-line to cpt-command-line, def-working-directory to cpt-working-directory, exm-path-resolution to ses-the-shell-paths, def-path-lookup to cpt-path-lookup. -->

Computers are good at repetitive work, yet we rarely let them automate our own use of the computer. A graphical interface offers only the buttons someone built; a textual interface, the shell, lets us run any program, feed it input and combine programs into new tools.

## How the shell works

::: {#cpt-shell .concept name="Shell, terminal and prompt"}

A *shell* is a program that reads commands as text, runs the programs they name and shows their output. A *terminal* (terminal emulator) is the window that displays the shell's text and sends it our keystrokes. The shell shows a *prompt* when it is ready for the next command, usually ending in `$` for an ordinary user and `#` for the root user (@cpt-root-user). The most widely available shell on Linux and macOS is *Bash* (Bourne Again SHell); zsh and fish are popular alternatives with the same core ideas.

:::

::: {#cpt-command-line .concept name="Command, program and arguments"}

The shell splits a command line at whitespace into *words*. The first word names the program to run; the remaining words are passed to it, as strings, as its *arguments*: `echo hello world` runs the program `echo` with the arguments `hello` and `world`. An argument that contains spaces or other special characters is quoted, `"My Photos"`, or has them escaped with a backslash, `My\ Photos` (@cpt-quoting).

Arguments that begin with `-` or `--` are *flags* by convention: `ls -l` and `ls --all` change what `ls` does, single-letter flags can be grouped (`ls -la`), and a lone `--` ends the flags, so `rm -- -f` removes a file named `-f`.

:::

::: {#cpt-working-directory .concept name="Working directory, absolute and relative paths"}

Every shell has a *current working directory*. A *path* is a sequence of directory names separated by `/`.

- An *absolute path* starts with `/`, the root of the file system, and is resolved from there.
- Any other path is *relative*: its first component is looked up in the working directory.
- Every directory contains two special entries: `.` is the directory itself and `..` its parent. `~` at the start of a word stands for the home directory.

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

::: {#cpt-path-lookup .concept name="Program lookup and builtins"}

When the first word of a command contains no `/`, the shell first checks whether it is a *builtin*, a command implemented inside the shell itself (`cd`, `export`, `echo`, ...). Otherwise it searches the directories listed, separated by `:`, in the environment variable `PATH` (@cpt-environment-variable), in order, and runs the first executable file with that name. A word that contains `/`, such as `/bin/date` or `./script.sh`, is used as a path directly and `PATH` is not consulted.

:::

`cd` has to be a builtin: a separate program would run as a child process, and a child cannot change its parent's working directory (@cpt-environment-variable).

## Commands

::: {#cmd-ls .command name="ls"}

`ls [-l] [-a] [<path>...]` lists the entries of a directory, or the files named.

`-l`
: one line per entry: type and permissions (@cpt-permission-bits), owner, size and modification time

`-a`
: include entries whose names start with `.`

`-h`
: with `-l`, print sizes as `4.0K`, `2.1M`

:::

::: {#cmd-cd .command name="cd"}

`cd [<dir>]` changes the working directory (@cpt-working-directory). Without argument it goes to the home directory; `cd -` returns to the previous directory. `pwd` prints the working directory.

:::

::: {#cmd-man .command name="man"}

`man <program>` opens the manual page of a program; press `q` to leave it, `/word` searches. Most programs also print a short summary of their flags with `--help`. `which <program>` and `type <program>` show what a name resolves to (@cpt-path-lookup).

:::

The programs we can run are exactly the builtins and the executable files in the directories of `PATH`. A few simple ones come up constantly: `cat` prints files, `sort` sorts lines, `uniq` drops consecutive duplicate lines, `head` and `tail` print the first and last lines, and `grep pattern file` prints the lines that match a pattern (@sec-cs-data-wrangling-regex-in-practice).

## Walkthrough

::: {#ses-the-shell-paths .session name="Moving around and finding programs"}

A directory `proj` holds the directories `src` and `docs`. Relative paths are resolved from the working directory, and `.` and `..` can be chained freely (@fig-the-shell-1):

```
$ pwd
/tmp/demo/proj
$ ls
docs
src
$ cd src
$ pwd
/tmp/demo/proj/src
$ cd ../docs/../src/./..
$ pwd
/tmp/demo/proj
$ cd /usr/bin
$ cd ~
$ pwd
/tmp/demo/home
```

Here `cd /usr/bin` and `cd ~` showed no output because `cd` prints nothing; `pwd` confirms where we are (the home directory of this demo is `/tmp/demo/home`). The next commands ask how a word is resolved:

```
$ echo $PATH
/usr/bin:/bin
$ which date
/bin/date
$ type cd
cd is a shell builtin
$ type -a echo
echo is a shell builtin
echo is /bin/echo
$ ls -l /bin/date | cut -c1-10
-rwxr-xr-x
```

`cd` and `echo` are builtins, so `type -a echo` finds the builtin first and the file `/bin/echo` second.

:::

## Pitfalls

::: {#pit-flag-order .pitfall name="A file whose name starts with a dash"}

`rm -f` is a flag, not a file. Put `--` before the names (`rm -- -f`) or write the path, `rm ./-f`.

:::

::: {#pit-relative-path-script .pitfall name="A program in the current directory"}

`script.sh` is looked up in `PATH`, where the current directory is normally not listed; run it as `./script.sh`.

:::

::: {#pit-spaces-in-names .pitfall name="Spaces split arguments"}

`cd My Photos` passes two arguments to `cd`. Quote the name (`cd "My Photos"`) or escape the space (@cpt-quoting).

:::

::: {.callout-note collapse="true" title="Optional: manual page sections"}

`man 5 passwd` selects section 5 (file formats) of the manual, `man 1 passwd` the command; `man -k word` searches the page titles. `ls /bin` lists many of the programs found through `PATH`.

:::
