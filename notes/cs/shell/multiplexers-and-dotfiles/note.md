---
title: "Terminal Multiplexers, Aliases and Dotfiles"
sources: [missing26-2, missing20-5]
requires: [cs/shell/environment-variables]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 2, 2020 Lecture 5: tmux, aliases, dotfiles); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-tmux to cpt-tmux, def-dotfiles to cpt-dotfiles, def-alias to cmd-alias. The session ses-dotfiles-demo covers aliases, functions and linked dotfiles (real output, bash 3.2 on macOS); tmux is not installed on the machine that ran it, so no tmux session is shown. TODO: add a tmux session when it can be run. -->

We often want several things running side by side, an editor, a program and its logs, and want them to survive a dropped connection to a remote machine. We also spend thousands of hours in the shell, so it pays to make it ours and to carry that setup to every machine.

## Concepts

::: {#cpt-tmux .concept name="Terminal multiplexer"}

A *terminal multiplexer* such as `tmux` runs many shells inside one terminal and keeps them alive independently of it. It organises them in three levels: a *session* is an independent workspace that keeps running after we *detach* from it and can be *attached* again later, from another terminal or another SSH connection; a session has *windows*, like tabs; a window is split into *panes*, each a shell.

:::

::: {#fig-multiplexers-and-dotfiles-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\draw[regionA] (0,0) rectangle (9.6,3.2); \node[lab] at (4.8,2.95) {session \texttt{work} (survives detaching)};
\draw[regionB] (0.2,0.2) rectangle (5.8,2.6); \node[tick] at (3,2.4) {window 1};
\draw[box] (0.4,0.4) rectangle (3.0,2.2); \node[tick] at (1.7,1.3) {pane: \texttt{vim}};
\draw[box] (3.2,1.35) rectangle (5.6,2.2); \node[tick] at (4.4,1.78) {pane: \texttt{make}};
\draw[box] (3.2,0.4) rectangle (5.6,1.25); \node[tick] at (4.4,0.83) {pane: shell};
\draw[regionB] (6.0,0.2) rectangle (9.4,2.6); \node[tick] at (7.7,2.4) {window 2};
\draw[box] (6.2,0.4) rectangle (9.2,2.2); \node[tick] at (7.7,1.3) {pane: \texttt{tail -f log}};
\node[hl box] (t) at (12,1.6) {terminal};
\draw[<->, emph] (9.6,1.6) -- node[lab, above] {attach} node[lab, below] {detach} (t);
\end{tikzpicture}
\end{center}
```

A tmux session with two windows and four panes. Detaching closes only the view in the terminal; the shells inside keep running

:::


::: {#cpt-dotfiles .concept name="Dotfiles"}

Many programs read their configuration from plain-text files in the home directory whose names begin with `.`, so that `ls` hides them: *dotfiles*. Examples are `~/.bashrc` (read by every interactive Bash), `~/.bash_profile` (read by a login Bash), `~/.gitconfig`, `~/.vimrc`, `~/.ssh/config` and `~/.tmux.conf`. A change to `~/.bashrc` takes effect in new shells, or in the current one after `source ~/.bashrc` (@cmd-source).

:::

Since this configuration accumulates over a whole career, the course recommends keeping all dotfiles in one directory under version control (@sec-cs-version-control-git-data-model) and linking them into place with a small install script. Then a new machine is set up in a minute, every machine behaves the same, an improvement made anywhere can be synchronised everywhere, and the history records why each setting is there. Other people's published dotfiles are a good source of ideas, but copying them blindly brings in settings nobody understands.

## Commands

::: {#cmd-tmux .command name="tmux"}

`tmux new -s <name>` starts a session. Every key binding starts with the prefix Ctrl-b.

`tmux ls`, `tmux attach -t <name>`
: list sessions; attach to one again

Ctrl-b `d`
: detach, leaving the session running

Ctrl-b `c`, `n`, `p`
: new window; next and previous window

Ctrl-b `"` and `%`
: split the pane top/bottom and left/right

Ctrl-b arrow, Ctrl-b `z`
: move between panes; zoom a pane

:::

::: {#cmd-alias .command name="alias"}

`alias <name>='<text>'` makes the shell replace the first word `name` of a command by `text` before running it. `alias <name>` prints a definition, `unalias <name>` removes it, and `\<name>` runs the original command once.

`alias ll='ls -lh'`
: a shorter name for a command with its flags

`alias mv='mv -i'`
: ask before overwriting

An alias only replaces a prefix of the command: it cannot place its arguments in the middle, which needs a function (@cpt-shell-function).

:::

::: {#cmd-ln .command name="ln"}

`ln -s <target> <link>` creates a symbolic link `link` that points to `target`; `ln -s ~/dotfiles/bashrc ~/.bashrc` links a versioned file into place.

:::

## Walkthrough

::: {#ses-dotfiles-demo .session name="Aliases, functions and a linked dotfile"}

A file `aliases.sh` holds an alias and the function `mcd`; sourcing it defines both in the shell (aliases need `expand_aliases` only because this demo runs without a terminal). A dotfile kept in the directory `dotfiles` is linked into place:

```
$ printf "alias ll='ls -l'\nmcd() { mkdir -p \"\$1\"; cd \"\$1\"; }\n" > aliases.sh
$ cat aliases.sh
alias ll='ls -l'
mcd() { mkdir -p "$1"; cd "$1"; }
$ bash -c "shopt -s expand_aliases; source ./aliases.sh; mcd t; pwd | sed s,^.*/,,; type ll"
t
ll is aliased to `ls -l'
$ mkdir dotfiles; echo "set number" > dotfiles/vimrc; ln -s "$PWD/dotfiles/vimrc" .vimrc; ls -l .vimrc | sed "s/.* \\.vimrc/.vimrc/"
.vimrc -> /tmp/demo/d/dotfiles/vimrc
$ cat .vimrc
set number
```

`type ll` confirms that `ll` is an alias, and `mcd t` created `t` and moved into it. The link `.vimrc` shows where it points, and `cat` reads the real file through it, so editing either changes the one copy that version control tracks.

:::

## Pitfalls

::: {#pit-tmux-nested .pitfall name="tmux inside tmux"}

The outer session receives the prefix first. Press Ctrl-b twice to send it to the inner one, or give the sessions different prefixes.

:::

::: {#pit-bashrc-vs-profile .pitfall name="Settings in the wrong startup file"}

A login shell reads `~/.bash_profile` and ignores `~/.bashrc` unless the first one sources the second.

:::

::: {#pit-copied-dotfiles .pitfall name="Pasting settings nobody understands"}

Copy a line from published dotfiles only when you know what it does; an unknown alias that redefines `rm` is hard to find later.

:::

::: {.callout-note collapse="true" title="Optional: a minimal ~/.tmux.conf"}

`set -g mouse on` enables mouse selection of panes, and `set -g base-index 1` numbers windows from 1. Changes apply to new sessions, or after `tmux source-file ~/.tmux.conf`.

:::
