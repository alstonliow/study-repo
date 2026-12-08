---
title: "The Staging Area and Commits"
sources: [missing26-5, missing20-6]
requires: [cs/version-control/git-data-model]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 5 "Version control", 2020 Lecture 6: the staging area, basic commands, .gitignore); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-staging-area to cpt-staging-area, def-git-basics to cmd-git-log, exm-separate-commits to ses-staging-demo, def-gitignore to cmd-gitignore. -->

A version control tool could simply snapshot the whole directory on request, but the snapshot we want is rarely the directory as it is. We may have made two unrelated changes that belong in two commits, or a bug fix surrounded by debugging prints that should never be committed. Git therefore lets us *compose* the next snapshot before taking it.

## The three versions of a file

::: {#cpt-staging-area .concept name="Working tree, staging area and HEAD"}

Git keeps three versions of every tracked file: the *working tree*, the files on disk, which we edit; the *staging area* (or *index*), the snapshot that the next commit will record; and `HEAD`, the snapshot of the current commit (@cpt-git-reference). `git add f` copies the working version of `f` into the staging area; `git commit` turns the staging area into a new commit whose parent is `HEAD`, and moves the current branch to it.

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


A *revision* `rev` may be a commit id (any unique prefix), a reference such as `main`, or a relative name: `HEAD~1` (or `HEAD^`) is the parent of `HEAD` and `HEAD~3` its great-grandparent. `git help <command>` explains any command.

## Commands

::: {#cmd-git-status .command name="git status"}

`git status` shows changed, staged and untracked files.

`-s`
: short form, two letters per file: the first for the staging area, the second for the working tree (`M` modified, `A` added, `??` untracked)

:::

::: {#cmd-git-add .command name="git add"}

`git add <file>...` copies the working version of the files into the staging area (@cpt-staging-area).

`-p`
: stage chosen pieces (hunks) of the changes, asking about each: `y` stage, `n` skip, `s` split, `q` quit

:::

::: {#cmd-git-commit .command name="git commit"}

`git commit` records the staging area as a new commit whose parent is `HEAD`.

`-m <message>`
: take the message from the command line instead of the editor; repeated, each `-m` is a paragraph (@cpt-commit-message)

`-a`
: stage all changes to tracked files first

`--amend`
: replace the last commit by a new one (@cmd-git-reset)

:::

::: {#cmd-git-diff .command name="git diff"}

`git diff` compares the working tree with the staging area, `git diff --staged` the staging area with `HEAD`, and `git diff <rev> <file>` a file between a commit and the working tree.

:::

::: {#cmd-git-log .command name="git log, git show, git blame"}

`git log` prints the history from `HEAD`, newest first.

`--oneline`, `--graph`, `--all`
: one line per commit; draw the parent edges; start from every reference, not only `HEAD`

`-S <text>`
: only the commits that added or removed `text`

`git show <rev>`
: a commit's message and changes (`--stat`: only the files)

`git blame <file>`
: for each line of the file, the commit that last changed it

:::

::: {#cmd-gitignore .command name=".gitignore"}

A file `.gitignore` lists glob patterns (@cpt-shell-expansions) of files that Git should neither show as untracked nor add: build output, editor and operating-system files, secrets.

`build/`
: a trailing `/` matches only directories

`/todo.txt`
: a leading `/` anchors the pattern to the directory of the `.gitignore` file

`!keep.log`
: re-include a file an earlier pattern excluded

:::

`git config` sets options, globally in `~/.gitconfig` (a dotfile, @cpt-dotfiles) or per repository in `.git/config`: the user name and email recorded in commits, the editor for messages, and *aliases*, short names for longer Git commands; `git config --global core.excludesfile <file>` names a personal ignore file for all repositories.

## Walkthrough

::: {#ses-staging-demo .session name="Two commits from one session of work"}

`parser.py` has twenty lines. We fix line 3, and in another place add a debugging line instead of line 18; `README.md` documents a new option. `git diff` shows two hunks, and `git add -p` is answered `y` for the fix and `n` for the print (@cpt-staging-area):

```
$ git init
Initialized empty Git repository in /private/tmp/demo/s/.git/
$ git add parser.py README.md
$ git commit -m "add parser and README"
[main (root-commit) 540a108] add parser and README
 2 files changed, 21 insertions(+)
 create mode 100644 README.md
 create mode 100644 parser.py
$ git status --short
 M README.md
 M parser.py
$ git diff parser.py
diff --git a/parser.py b/parser.py
index c4352f8..00f93f1 100644
--- a/parser.py
+++ b/parser.py
@@ -1,6 +1,6 @@
 line 1
 line 2
-line 3
+line 3 fixed
 line 4
 line 5
 line 6
@@ -15,6 +15,6 @@ line 14
 line 15
 line 16
 line 17
-line 18
+print("debug")
 line 19
 line 20
$ printf 'y\nn\n' | git add -p parser.py
diff --git a/parser.py b/parser.py
index c4352f8..00f93f1 100644
--- a/parser.py
+++ b/parser.py
@@ -1,6 +1,6 @@
 line 1
 line 2
-line 3
+line 3 fixed
 line 4
 line 5
 line 6
(1/2) Stage this hunk [y,n,q,a,d,k,K,j,J,g,/,e,p,P,?]? @@ -15,6 +15,6 @@ line 14
 line 15
 line 16
 line 17
-line 18
+print("debug")
 line 19
 line 20
(2/2) Stage this hunk [y,n,q,a,d,K,J,g,/,e,p,P,?]? 
$ git status --short
 M README.md
MM parser.py
$ git diff --staged
diff --git a/parser.py b/parser.py
index c4352f8..3363bd4 100644
--- a/parser.py
+++ b/parser.py
@@ -1,6 +1,6 @@
 line 1
 line 2
-line 3
+line 3 fixed
 line 4
 line 5
 line 6
$ git commit -m "fix line 3"
[main 07c8296] fix line 3
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git add README.md
$ git commit -m "document --fast"
[main 89ffc1d] document --fast
 1 file changed, 1 insertion(+)
$ git status --short
 M parser.py
$ git restore parser.py
$ git status --short
$ git status --short
?? .gitignore
$ git log --oneline
89ffc1d document --fast
07c8296 fix line 3
540a108 add parser and README
$ git blame -s parser.py | sed -n 1,4p
^540a108  1) line 1
^540a108  2) line 2
07c82960  3) line 3 fixed
^540a108  4) line 4
$ git show --stat HEAD~1
commit 07c829607fa9b88dc41880bfe4df9e7c99d17f7d
Author: Ada Demo <ada@example.com>
Date:   Thu Jan 1 10:29:00 2026 +0000

    fix line 3

 parser.py | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

The fix and the documentation went into separate commits, each one idea. The debugging line stayed in the working tree and was dropped with `git restore parser.py` once it was no longer needed. Files matching `.gitignore` do not appear in `git status`, and `git blame` names, for each line, the commit that last changed it.

:::

## Pitfalls

::: {#pit-git-add-all .pitfall name="git add . stages everything"}

Build output, secrets and debugging code are staged with it. Add files by name, or review with `git status` and `git diff --staged` before committing.

:::

::: {#pit-gitignore-tracked .pitfall name=".gitignore does not untrack"}

A file already committed stays tracked when it is added to `.gitignore`. Remove it from the index with `git rm --cached <file>`.

:::

::: {#pit-commit-mixed .pitfall name="One commit for everything"}

A commit that mixes a refactoring with a feature hides which change fixed what and slows review. Commit early and in small, coherent units, so that `git bisect` can pin a regression on one small change (@cmd-git-bisect).

:::

::: {.callout-note collapse="true" title="Optional: git add -p and the editor"}

At the hunk prompt `?` lists all answers, and `e` opens the hunk in an editor to stage only some of its lines. A commit started without `-m` opens the editor set by `core.editor` or `$EDITOR`.

:::
