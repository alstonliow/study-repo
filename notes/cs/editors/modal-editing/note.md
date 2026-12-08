---
title: "Modal Editing"
sources: [missing26-3, missing20-3]
requires: []
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 3 "Development Environment and Tools" (text editing and Vim, modal editing), with the 2020 Lecture 3 "Editors (Vim)" for buffers, windows, the command line and Vim mode in other programs; in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-modal-editor to cpt-modal-editor, def-vim-command-line to cmd-vim-command-line, def-buffers-windows-tabs to cpt-buffers-windows-tabs. The session ses-vim-modes-demo is new and real: the keys are run with `vim -es -c 'normal! ...'`, which executes them exactly as typed in Normal mode (Vim 9.1 on macOS). -->

Programmers spend most of their editing time moving around code, reading it and making small changes, not typing long new passages. Vim is designed for that mix: it keeps typing text and operating on text in separate *modes*, so that in the main mode every key is a command.

## Modes

::: {#cpt-modal-editor .concept name="Modal editor"}

A *modal editor* gives the same key different meanings in different *modes*. Vim's modes are *Normal* (moving around and editing; entered with `<Esc>` from any mode), *Insert* (typing text; entered with `i`, `a`, `o`, ...), *Replace* (overwriting text; `R`), *Visual* (selecting characters, lines or a block; `v`, `V`, Ctrl-v) and *Command-line* (running a command such as `:w`; `:`). Vim starts in Normal mode and shows the current mode at the bottom left.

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


::: {#cpt-buffers-windows-tabs .concept name="Buffers, windows and tabs"}

Vim keeps a set of open files, its *buffers*. A session has *tabs*, a tab has *windows* (split panes), and each window shows one buffer. Windows are only views: one buffer may be shown in several windows at once, for example to see two distant parts of a file side by side, and closing a window does not close its buffer.

:::

This differs from editors where a tab *is* a file. The same layering of session, window and pane appears in terminal multiplexers (@cpt-tmux).

## Commands

::: {#cmd-vim-command-line .command name=":"}

`:<command>` in Normal mode opens a command line at the bottom of the screen; `<Enter>` runs it.

`:w`
: write (save) the file

`:q`, `:q!`
: quit (close the window); discard the changes and quit

`:wq`
: save and quit

`:e <file>`
: open `file` for editing

`:ls`
: list open buffers

`:sp`, `:vsp`
: split the window horizontally, vertically

`:help <topic>`
: open the help, e.g. `:help w` for the motion `w`, `:help :w` for the command

:::

The editor is started with `vim <file>`; `vimtutor` is an interactive lesson of about half an hour. Vim is configured in `~/.vimrc`, a dotfile (@cpt-dotfiles), and `export EDITOR=vim` makes programs that open an editor, such as `git` for commit messages, use it.

## Walkthrough

::: {#ses-vim-modes-demo .session name="Normal-mode keys on a file"}

`vim -es -c 'normal! <keys>'` runs the keys as if they were typed in Normal mode, and `-c wq` saves and quits, so the effect of each key sequence can be shown without a screen. The file starts with two lines:

```
$ cat f.txt
hello world
second line
$ vim -es -c 'normal! ggx' -c wq f.txt; cat f.txt
ello world
second line
$ vim -es -c 'normal! ggA, again' -c wq f.txt; cat f.txt
ello world, again
second line
$ vim -es -c 'normal! ggdd' -c wq f.txt; cat f.txt
second line
$ vim -es -c 'normal! ggihello' -c 'normal! yyp' -c 'wq' f.txt; cat f.txt
hellosecond line
hellosecond line
$ vim -es -c '%s/hello/goodbye/' -c 'wq' f.txt; cat f.txt
goodbyesecond line
goodbyesecond line
```

`x` deleted the character under the cursor (the cursor starts on the first character), `A` entered Insert mode at the end of the line and typed the text, and `dd` deleted the whole line. `ihello` inserted text before the cursor, `yyp` yanked the line and pasted a copy below it, and the Command-line command `:%s/hello/goodbye/` ran on every line. The same keys typed in Insert mode would have been inserted as text.

:::

## Pitfalls

::: {#pit-vim-stuck-insert .pitfall name="Typing commands in Insert mode"}

If keys appear as text, press `<Esc>` first; the mode shows at the bottom left.

:::

::: {#pit-vim-cannot-quit .pitfall name="Cannot leave Vim"}

`:q` refuses while there are unsaved changes: use `:wq` to keep them or `:q!` to drop them.

:::

::: {#pit-vim-swap-file .pitfall name="Swap file warnings"}

Vim keeps a swap file next to the file being edited. A warning on opening usually means the file is open in another Vim or a previous session crashed; recover or delete the `.swp` file deliberately.

:::

::: {.callout-note collapse="true" title="Optional: Vim mode in other programs"}

The ideas of modal editing are not tied to Vim. VS Code has a Vim plugin, Bash accepts `set -o vi`, every program that reads lines through the Readline library accepts `set editing-mode vi` in `~/.inputrc`, and browsers have extensions.

:::
