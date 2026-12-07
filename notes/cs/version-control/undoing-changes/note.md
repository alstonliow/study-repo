---
title: "Undoing Changes and Searching History"
sources: [missing26-5, missing20-6]
requires: [cs/version-control/staging-and-commits]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 5 "Undo" and "Advanced Git" (amend, reset, restore, revert, stash, bisect, blame), with the 2020 Lecture 6 for `git bisect`; in our own wording. -->

Mistakes are routine: a typo in the last commit message, a file staged by accident, an experiment that went nowhere, a commit that introduced a bug weeks ago. Since commits are immutable, Git "undoes" by moving references and copying snapshots, and knowing which of the three versions of a file (@def-staging-area) each command touches tells us what is safe.

::: {#def-git-undo .definition name="Undo commands"}

| command | effect |
|---|---|
| `git restore f` | discard unstaged changes: copy `f` from the staging area to the working tree |
| `git restore --staged f` | unstage: copy `f` from `HEAD` to the staging area (the working file is kept) |
| `git commit --amend` | replace the last commit by a new one with the current staging area and a new message |
| `git reset rev` | move the current branch to `rev` and reset the staging area to it; the working tree is kept |
| `git reset --soft rev` | move the branch only |
| `git reset --hard rev` | move the branch and overwrite staging area and working tree with `rev` |
| `git revert rev` | create a new commit that applies the inverse of commit `rev`'s changes |

:::

The commands differ in what they can destroy. `git restore f` and `git reset --hard` throw away uncommitted work for good. `git commit --amend` and `git reset` move a branch away from commits, which are then no longer on the branch; if those commits were pushed, use `git revert` instead, which only adds history and is safe on shared branches.

::: {#fig-undoing-changes-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\foreach \n/\x in {a/0, b/1.4, c/2.8} { \node[box] (\n) at (\x,0) {\texttt{\n}}; }
\draw[->] (b) -- (a); \draw[->] (c) -- (b);
\node[lab] (m) at (2.8,1.1) {\texttt{main}}; \draw[->, faint] (m) -- (c);
\draw[->, emph] (m.west) to[bend right=25] node[lab, above] {\texttt{git reset b}} (1.4,0.45);
\node[tick] at (1.4,-0.8) {\texttt{c} unreachable from \texttt{main}};
\foreach \n/\x in {a/6, b/7.4, c/8.8} { \node[box] (v\n) at (\x,0) {\texttt{\n}}; }
\node[hl box] (vr) at (10.2,0) {\texttt{c}$^{-1}$};
\draw[->] (vb) -- (va); \draw[->] (vc) -- (vb); \draw[->] (vr) -- (vc);
\node[lab] (vm) at (10.2,1.1) {\texttt{main}}; \draw[->, faint] (vm) -- (vr);
\node[tick] at (8.8,-0.8) {\texttt{git revert c}: history only grows};
\end{tikzpicture}
\end{center}
```

Two ways to undo commit `c`: `git reset` moves the branch back, dropping `c` from it; `git revert` adds a commit that cancels `c`'s changes

:::

::: {#def-git-stash .definition name="Stash"}

`git stash` saves the uncommitted changes (staged and unstaged) as a special commit on a stack and resets the working tree and staging area to `HEAD`. `git stash pop` re-applies the most recent stash and drops it, `git stash list` shows the stack. It clears the decks to switch branches or pull without committing half-done work.

:::

::: {#def-git-reflog .definition name="Reflog"}

Git records every value that `HEAD` and each branch have had in the *reflog*, shown by `git reflog`. A commit "lost" by `reset`, `rebase` or `--amend` is still in the object store for a while (until garbage collection), so `git reset --hard HEAD@{1}`, or a new branch at the id found in the reflog, brings it back.

:::

::: {#def-git-bisect .definition name="Bisect"}

`git bisect` finds the commit that introduced a bug by binary search. After `git bisect start`, `git bisect bad` (the current commit has the bug) and `git bisect good rev` (an older commit without it), Git checks out a commit halfway between; we test it and answer `good` or `bad`, and Git halves the range again. Among $n$ candidate commits this needs about $\lceil \log_2 n \rceil$ tests, and `git bisect run script` automates the answers with a script's exit status (@def-exit-status).

:::

With $1000$ commits between a good and a bad version, bisect needs about $10$ tests: $2^{10} = 1024 \geq 1000$. Together with `git blame`, which shows the last commit to touch each line, and `git log -S text`, which lists the commits that added or removed `text`, it answers the question "when, and why, did this change?" that version control exists to answer.

Removing a file from *all* of history, for example a committed password, cannot be done with these commands, since every old commit still contains it; it needs tools that rewrite every commit (`git filter-repo`), a forced push, and changing the leaked secret anyway.
