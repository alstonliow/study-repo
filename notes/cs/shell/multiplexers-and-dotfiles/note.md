---
title: "Terminal Multiplexers, Aliases and Dotfiles"
sources: [missing26-2, missing20-5]
requires: [cs/shell/environment-variables]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 2 "Terminal Multiplexers" and "Customizing the Shell" (dotfiles, aliases, organising dotfiles), with the 2020 Lecture 5 for the same topics; in our own wording, examples our own. -->

We often want several things running side by side, an editor, a program and its logs, and want them to survive a dropped connection to a remote machine. We also spend thousands of hours in the shell, so it pays to make it ours and to carry that setup to every machine.

::: {#def-tmux .definition name="Terminal multiplexer"}

A *terminal multiplexer* such as `tmux` runs many shells inside one terminal and keeps them alive independently of it. `tmux` organises them in three levels:

- a *session* is an independent workspace; it keeps running after we *detach* from it and can be *attached* again later, from another terminal or another SSH connection;
- a session has *windows*, like tabs;
- a window is split into *panes*, each a shell.

Every key binding starts with the prefix Ctrl-b. The essentials: `tmux new -s name` (new session), Ctrl-b `d` (detach), `tmux ls` and `tmux attach -t name`; Ctrl-b `c` (new window), Ctrl-b `n`/`p` (next/previous window); Ctrl-b `"` and `%` (split the pane top/bottom and left/right), Ctrl-b arrow (move between panes), Ctrl-b `z` (zoom a pane).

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

::: {#def-dotfiles .definition name="Dotfiles"}

Many programs read their configuration from plain-text files in the home directory whose names begin with `.`, so that `ls` hides them: *dotfiles*. Examples are `~/.bashrc` (read by every interactive Bash), `~/.bash_profile` (read by a login Bash), `~/.gitconfig`, `~/.vimrc`, `~/.ssh/config` and `~/.tmux.conf`. A change to `~/.bashrc` takes effect in new shells, or in the current one after `source ~/.bashrc`.

:::

::: {#def-alias .definition name="Alias"}

`alias name='text'` makes the shell replace the first word `name` of a command by `text` before running it:

```bash
alias ll='ls -lh'
alias gs='git status'
alias mv='mv -i'        # ask before overwriting
```

`alias name` prints a definition, `unalias name` removes it, and `\name` runs the original command once. An alias only replaces a prefix of the command: it cannot place its arguments in the middle, which needs a function (@def-shell-function).

:::

Typical lines in `~/.bashrc` are aliases, functions, `export PATH=...` (@def-export) and the prompt `PS1`. Since this configuration accumulates over a whole career, the course recommends keeping all dotfiles in one directory under version control (@sec-cs-version-control-git-data-model) and linking them into place with a small install script:

```bash
ln -s ~/dotfiles/bashrc ~/.bashrc
```

Then a new machine is set up in a minute, every machine behaves the same, an improvement made anywhere can be synchronised everywhere, and the history records why each setting is there. Other people's published dotfiles are a good source of ideas, but copying them blindly brings in settings nobody understands.
