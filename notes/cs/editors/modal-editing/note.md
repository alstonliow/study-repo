---
title: "Modal Editing"
sources: [missing26-3, missing20-3]
requires: []
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 3 "Development Environment and Tools" (text editing and Vim, modal editing), with the 2020 Lecture 3 "Editors (Vim)" for buffers, windows, the command line and Vim mode in other programs; in our own wording. -->

Programmers spend most of their editing time moving around code, reading it and making small changes, not typing long new passages. Vim is designed for that mix: it keeps typing text and operating on text in separate *modes*, so that in the main mode every key is a command.

::: {#def-modal-editor .definition name="Modal editor"}

A *modal editor* gives the same key different meanings in different *modes*. Vim's modes are

| mode | purpose | entered from Normal mode by |
|---|---|---|
| Normal | moving around and editing | `<Esc>` (from any mode) |
| Insert | typing text | `i` (and `a`, `o`, …) |
| Replace | overwriting text | `R` |
| Visual | selecting characters, lines, a block | `v`, `V`, Ctrl-v |
| Command-line | running a command such as `:w` | `:` |

Vim starts in Normal mode and shows the current mode at the bottom left.

:::

The key `x`, for instance, types the letter "x" in Insert mode, deletes the character under the cursor in Normal mode and deletes the selection in Visual mode. Because so much time is spent in Normal mode and every return to it uses `<Esc>`, the course suggests remapping Caps Lock to Escape. Normal mode, plus `i` and `<Esc>`, is enough to edit any file, though slowly if all editing happens in Insert mode; @sec-cs-editors-vim-command-language describes the commands that make Normal mode fast.

::: {#fig-modal-editing-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[hl box] (n) at (0,0) {Normal};
\node[box] (i) at (-3.2,1.3) {Insert};
\node[box] (r) at (-3.2,-1.3) {Replace};
\node[box] (v) at (3.2,1.3) {Visual};
\node[box] (c) at (3.2,-1.3) {Command-line};
\foreach \m/\k/\p in {i/{\texttt{i}, \texttt{a}, \texttt{o}}/above, r/{\texttt{R}}/below, v/{\texttt{v}, \texttt{V}, Ctrl-v}/above, c/{\texttt{:}}/below} {
  \draw[->, emph] (n) to[bend left=12] node[lab, \p] {\k} (\m);
  \draw[->, faint] (\m) to[bend left=12] (n);
}
\node[tick] at (0,-2.3) {grey arrows: \texttt{<Esc>} (or \texttt{<Enter>} after a command)};
\end{tikzpicture}
\end{center}
```

Vim's modes. Every mode returns to Normal mode with `<Esc>`

:::

::: {#def-vim-command-line .definition name="Command-line commands"}

`:` in Normal mode opens a command line at the bottom of the screen. The basic commands are

| command | effect |
|---|---|
| `:w` | write (save) the file |
| `:q` | quit (close the window); `:q!` discards changes |
| `:wq` | save and quit |
| `:e file` | open `file` for editing |
| `:ls` | list open buffers |
| `:sp`, `:vsp` | split the window horizontally, vertically |
| `:help topic` | open the help, e.g. `:help w` for the motion `w`, `:help :w` for the command |

:::

::: {#def-buffers-windows-tabs .definition name="Buffers, windows and tabs"}

Vim keeps a set of open files, its *buffers*. A session has *tabs*, a tab has *windows* (split panes), and each window shows one buffer. Windows are only views: one buffer may be shown in several windows at once, for example to see two distant parts of a file side by side, and closing a window does not close its buffer.

:::

This differs from editors where a tab *is* a file. The same layering of session, window and pane appears in terminal multiplexers (@def-tmux).

The ideas of modal editing are not tied to Vim itself. Many programs offer a "Vim mode": VS Code through a plugin, Bash with `set -o vi`, every program that reads lines through the Readline library with `set editing-mode vi` in `~/.inputrc`, and browsers through extensions. Setting `export EDITOR=vim` makes programs that open an editor, such as `git` for commit messages, use Vim. Vim itself is configured in `~/.vimrc`, a dotfile (@def-dotfiles).
