---
title: "Branching and Merging"
sources: [missing26-5, missing20-6]
requires: [cs/version-control/staging-and-commits]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 5 "Modeling history" (branches and merge commits) and "Branching and merging" (branch, switch, merge, mergetool, rebase), with the merge-conflict exercise for the conflict markers; in our own wording, examples our own. -->

Two features developed at the same time should not get in each other's way, yet both must end up in the product. In Git's data model this costs almost nothing: a branch is only a name for a commit, and combining two lines of development is a commit with two parents.

::: {#def-git-branch .definition name="Branch"}

A *branch* is a reference (@def-git-reference) to a commit, the branch's *tip*; the commits reachable from the tip through parent edges are the branch's history. `git branch name` creates a branch at the current commit, `git switch name` makes it current (it sets `HEAD` to it and updates the working tree), and `git switch -c name` (or `git checkout -b name`) does both. `git branch` lists the branches.

:::

Committing on the current branch moves only that branch's reference; the others stay where they are. `git switch --detach rev` (or `git checkout rev`) sets `HEAD` to a commit directly instead of to a branch, a *detached HEAD*: commits made there belong to no branch and are easily lost unless a branch is created for them.

::: {#def-git-merge .definition name="Merge"}

`git merge b` combines branch `b` into the current branch. Let the *merge base* be the most recent common ancestor of the two tips.

- If the current tip is itself the merge base, the current branch is simply moved forward to `b`'s tip: a *fast-forward*, with no new commit.
- Otherwise Git combines the changes made on each side since the merge base, file by file, and records the result as a *merge commit* whose two parents are the two tips.

:::

::: {#def-merge-conflict .definition name="Merge conflict"}

When both sides changed the same lines differently, Git cannot choose and reports a *conflict*. It leaves the file with both versions between markers,

```
<<<<<<< HEAD
the current branch's version
=======
the merged branch's version
>>>>>>> b
```

stops the merge, and lists the file as unmerged in `git status`. We edit the file into the intended result, remove the markers, `git add` it and finish with `git commit` (or `git merge --continue`); `git merge --abort` returns to the state before the merge, and `git mergetool` opens a dedicated tool for the resolution.

:::

::: {#def-git-rebase .definition name="Rebase"}

`git rebase b` takes the commits of the current branch that are not on `b` and re-applies them, one at a time, on top of `b`'s tip, then moves the current branch to the last of the new commits. The new commits have the same changes but different parents, hence different ids; the old ones are no longer on any branch.

:::

::: {#fig-branching-and-merging-1}

```{=latex}
\begin{center}
\begin{tikzpicture}[x=1cm,y=1cm]
\node[lab] at (1.2,1.3) {before};
\foreach \n/\x/\y in {a/0/0, b/1.2/0, c/2.4/0, x/2.4/-1} { \node[box] (\n) at (\x,\y) {\texttt{\n}}; }
\draw[->] (b) -- (a); \draw[->] (c) -- (b); \draw[->] (x) -- (b);
\node[tick] at (3.3,0) {\texttt{main}}; \node[tick] at (3.3,-1) {\texttt{feat}};
\node[lab] at (6.3,1.3) {\texttt{git merge feat}};
\foreach \n/\x/\y in {a/5/0, b/6.2/0, c/7.4/0, x/7.4/-1} { \node[box] (m\n) at (\x,\y) {\texttt{\n}}; }
\node[hl box] (mm) at (8.6,0) {\texttt{m}};
\draw[->] (mb) -- (ma); \draw[->] (mc) -- (mb); \draw[->] (mx) -- (mb); \draw[->] (mm) -- (mc); \draw[->] (mm) -- (mx);
\node[tick] at (8.6,0.55) {\texttt{main}};
\node[lab] at (11.4,1.3) {\texttt{git rebase main} (on \texttt{feat})};
\foreach \n/\x/\y in {a/10.2/0, b/11.4/0, c/12.6/0} { \node[box] (r\n) at (\x,\y) {\texttt{\n}}; }
\node[hl box] (rx) at (13.8,0) {\texttt{x'}};
\draw[->] (rb) -- (ra); \draw[->] (rc) -- (rb); \draw[->] (rx) -- (rc);
\node[tick] at (12.6,0.55) {\texttt{main}}; \node[tick] at (13.8,0.55) {\texttt{feat}};
\end{tikzpicture}
\end{center}
```

Combining a branch `feat` (commit `x`) with `main` (commit `c`): a merge adds a commit `m` with two parents; a rebase replays `x` as a new commit `x'` on top of `c`, giving a linear history

:::

Merging preserves history exactly as it happened; rebasing rewrites it into a straight line that is easier to read. Since a rebase replaces commits, it should only be applied to commits nobody else has based work on: rewriting commits that others have fetched forces them to reconcile two versions of the same changes (@sec-cs-version-control-remotes). `git rebase -i` additionally lets us reorder, squash, edit or drop commits while replaying them.
