---
title: "Vim's Command Language"
sources: [missing26-3, missing20-3]
requires: [cs/editors/modal-editing]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 3 "Vim's interface is a programming language" (movement, selection, edits, counts, modifiers), with the 2020 Lecture 3 for search and replace and macros; in our own wording, the editing example our own. -->

In Normal mode Vim's keys are not shortcuts to be memorised one by one but words of a small language: keys that name chunks of text (nouns) combine with keys that act on them (verbs). A few dozen keys then give hundreds of precise edits, without the mouse and without the arrow keys.

::: {#def-vim-motions .definition name="Motions (nouns)"}

A *motion* moves the cursor and so names the text between the old and the new position:

| motion | moves to |
|---|---|
| `h` `j` `k` `l` | left, down, up, right |
| `w`, `b`, `e` | next word, beginning of word, end of word |
| `0`, `^`, `$` | start of line, first non-blank, end of line |
| `gg`, `G`, `nG` | first line, last line, line $n$ |
| `%` | the matching bracket |
| `f c`, `t c` | the next character `c` on the line, just before it (`F`, `T` backwards; `;` repeats) |
| `/re`, `n`, `N` | the next match of the regular expression `re`, the next and previous match |

:::

::: {#def-vim-operators .definition name="Operators (verbs)"}

An *operator* acts on the text named by the motion that follows it:

- `d{motion}` deletes it; `dd` deletes the line;
- `c{motion}` changes it: deletes, then enters Insert mode;
- `y{motion}` yanks (copies) it; `p` pastes after the cursor.

Single-key edits complete the set: `x` deletes a character (like `dl`), `o` and `O` open a new line below or above in Insert mode, `a` appends after the cursor, `u` undoes, Ctrl-r redoes, and `.` repeats the last change.

:::

::: {#def-vim-counts-modifiers .definition name="Counts and text objects"}

A *count* repeats a motion or a command: `3w` moves three words, `5j` five lines down, `2dd` deletes two lines. A *text object* `i{c}` ("inner") or `a{c}` ("around") names the text inside a pair of delimiters, without or with them: `ci(` changes everything inside the current parentheses, `da"` deletes a double-quoted string with its quotes, and `iw` is the word under the cursor.

:::

So a Normal-mode command has the shape

$$
[\text{count}]\ \text{operator}\ [\text{count}]\ (\text{motion} \mid \text{text object}),
$$

and every new motion learned works with every operator, and vice versa.

::: {#fig-vim-command-language-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[lab] at (-1.6,0) {\texttt{3dw}};
\node[hl box] at (0,0) {\texttt{3}}; \node[box] at (1.2,0) {\texttt{d}}; \node[box] at (2.4,0) {\texttt{w}};
\node[tick] at (0,-0.6) {count}; \node[tick] at (1.2,-0.6) {delete}; \node[tick] at (2.4,-0.6) {word};
\node[lab] at (4.4,0) {\texttt{ci(}};
\node[box] at (6.0,0) {\texttt{c}}; \node[box] at (7.2,0) {\texttt{i}}; \node[box] at (8.4,0) {\texttt{(}};
\node[tick] at (6.0,-0.6) {change}; \node[tick] at (7.2,-0.6) {inside}; \node[tick] at (8.4,-0.6) {parentheses};
\node[lab] at (-1.6,-1.6) {\texttt{d\$}};
\node[box] at (1.2,-1.6) {\texttt{d}}; \node[box] at (2.4,-1.6) {\texttt{\$}};
\node[tick] at (1.2,-2.2) {delete}; \node[tick] at (2.4,-2.2) {to end of line};
\node[lab] at (4.4,-1.6) {\texttt{yap}};
\node[box] at (6.0,-1.6) {\texttt{y}}; \node[box] at (7.2,-1.6) {\texttt{a}}; \node[box] at (8.4,-1.6) {\texttt{p}};
\node[tick] at (6.0,-2.2) {yank}; \node[tick] at (7.2,-2.2) {around}; \node[tick] at (8.4,-2.2) {paragraph};
\end{tikzpicture}
\end{center}
```

Four commands read as sentences: an operator (verb) followed by a motion or a text object (noun), optionally with a count

:::

::: {#exm-vim-edit .example name="Fixing a range"}

The line `    return sum(range(n))` should sum $1,\dots,n$, that is `sum(range(1, n + 1))`. From Normal mode: `/range` and `<Enter>` jump to `range`; `f(` moves to the opening parenthesis; `a1, ` followed by `<Esc>` appends `1, ` after it; `f)` moves to the first closing parenthesis; `i + 1` and `<Esc>` insert ` + 1` before it. No arrow key or mouse is needed.

:::

::: {#def-vim-substitute .definition name="Search and replace"}

`:s/re/text/` replaces the first match of the regular expression `re` on the current line by `text`; the flag `g` replaces every match on the line, and the range `%` applies the command to every line:

```
:%s/foo/bar/g
```

replaces `foo` by `bar` throughout the file. As in `sed` (@sec-cs-data-wrangling-sed), `\(...\)` in the pattern captures a group and `\1` in the replacement inserts it.

:::

::: {#def-vim-macro .definition name="Macro"}

`q{r}` starts recording every key typed into register `{r}`, and `q` stops. `@{r}` replays the keys, `n@{r}` replays them $n$ times and `@@` repeats the last replay. Replaying stops at the first command that fails, such as a search with no further match, so a large count simply runs a macro "until the end of the file".

:::

A macro turns a repetitive edit that a regular expression cannot express easily, such as reformatting each record of a file, into one recorded example plus a count.
