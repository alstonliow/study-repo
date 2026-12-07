---
title: "The Staging Area and Commits"
sources: [missing26-5, missing20-6]
requires: [cs/version-control/git-data-model]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 5 "Staging area" and "Git command-line interface: Basics", with "Advanced Git" for `add -p`, `blame` and `.gitignore`; in our own wording. -->

A version control tool could simply snapshot the whole directory on request, but the snapshot we want is rarely the directory as it is. We may have made two unrelated changes that belong in two commits, or a bug fix surrounded by debugging prints that should never be committed. Git therefore lets us *compose* the next snapshot before taking it.

::: {#def-staging-area .definition name="Working tree, staging area and HEAD"}

Git keeps three versions of every tracked file:

- the *working tree*: the files on disk, which we edit;
- the *staging area* (or *index*): the snapshot that the next commit will record;
- `HEAD`: the snapshot of the current commit (@def-git-reference).

`git add f` copies the working version of `f` into the staging area; `git commit` turns the staging area into a new commit whose parent is `HEAD`, and moves the current branch to it.

:::

::: {#fig-staging-and-commits-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[box] (w) at (0,0) {working tree};
\node[hl box] (i) at (4.2,0) {staging area};
\node[box] (h) at (8.4,0) {\texttt{HEAD} commit};
\draw[->, emph] (w.north east) to[bend left=20] node[lab, above] {\texttt{git add}} (i.north west);
\draw[->, emph] (i.north east) to[bend left=20] node[lab, above] {\texttt{git commit}} (h.north west);
\draw[->] (i.south west) to[bend left=20] node[lab, below] {\texttt{git restore f}} (w.south east);
\draw[->] (h.south west) to[bend left=20] node[lab, below] {\texttt{git restore -{}-staged f}} (i.south east);
\node[tick] at (2.1,-1.6) {\texttt{git diff}}; \node[tick] at (6.3,-1.6) {\texttt{git diff -{}-staged}};
\end{tikzpicture}
\end{center}
```

The three versions of a file and the commands that copy between them; `git diff` compares the working tree with the staging area, `git diff --staged` the staging area with `HEAD`

:::

::: {#def-git-basics .definition name="Basic commands"}

| command | effect |
|---|---|
| `git init` | create an empty repository in `.git` |
| `git status` | show changed, staged and untracked files |
| `git add f`, `git add -p` | stage a file; stage chosen pieces (hunks) of changes interactively |
| `git commit` | record the staging area as a new commit, asking for a message |
| `git diff`, `git diff --staged` | unstaged changes; staged changes |
| `git diff rev f` | differences in `f` between commit `rev` and the working tree |
| `git log` | the history from `HEAD`, newest first |
| `git log --all --graph --decorate --oneline` | the whole commit graph, one line per commit, with references |
| `git show rev` | a commit's message and changes |
| `git blame f` | for each line of `f`, the commit that last changed it |

:::

`git help cmd` explains any command. A *revision* `rev` may be a commit id (any unique prefix), a reference such as `main`, or a relative name: `HEAD~1` (or `HEAD^`) is the parent of `HEAD` and `HEAD~3` its great-grandparent.

::: {#exm-separate-commits .example name="Two commits from one session of work"}

Suppose `parser.py` now contains a bug fix and, in another place, two debugging `print` calls, and `README.md` documents a new option. `git add -p parser.py` shows each changed hunk; we answer `y` for the fix and `n` for the prints, then `git commit` records "the fix" alone. `git add README.md` and a second `git commit` record the documentation. The prints remain in the working tree only, to be removed with `git restore parser.py` once they are no longer needed.

:::

Commit early and in small, coherent units: one commit per idea makes history readable, review easy, and lets `git bisect` pin a regression on a single small change (@def-git-bisect). What a good message contains is discussed in @sec-cs-version-control-collaboration.

::: {#def-gitignore .definition name=".gitignore"}

A file `.gitignore` lists glob patterns (@def-shell-expansions) of files that Git should neither show as untracked nor add: build output, editor and operating-system files, secrets. A pattern ending in `/` matches only directories, a leading `/` anchors it to the directory of the `.gitignore` file, and `!pat` re-includes files an earlier pattern excluded. `git config --global core.excludesfile f` names a personal ignore file for all repositories.

:::

`git config` sets options, globally in `~/.gitconfig` (a dotfile, @def-dotfiles) or per repository in `.git/config`: the user name and email recorded in commits, the editor for messages, and *aliases*, short names for longer Git commands.
