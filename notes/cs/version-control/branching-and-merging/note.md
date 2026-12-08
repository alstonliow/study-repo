---
title: "Branching and Merging"
sources: [missing26-5, missing20-6]
requires: [cs/version-control/staging-and-commits]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026), Lecture 5 "Modeling history" (branches and merge commits) and "Branching and merging" (branch, switch, merge, mergetool, rebase), with the merge-conflict exercise for the conflict markers; in our own wording, examples our own. Rewritten 2026-12-08 as the demo page of documentation-style blocks (owner approval 2026-12-08): def-git-branch, def-git-merge, def-merge-conflict and def-git-rebase became cpt- blocks with the same names; the session is real output of a throwaway repository (git 2.55.0, fixed author and dates), with the line `?? log.txt` left out (the demo wrote its log inside the repository). -->

Two features developed at the same time should not get in each other's way, yet both must end up in the product. Git makes this cheap: a branch is only a name for a commit, and joining two lines of work is one more commit.

## How branches work

::: {#cpt-git-branch .concept name="Branch"}

A *branch* is a reference (@def-git-reference) to a commit, its *tip*. Its history is every commit reachable from the tip along parent edges. `HEAD` names the current branch, and a commit made on it moves only that branch's tip forward.

:::

So creating a branch copies nothing, and switching branches only rewrites the working tree to match another tip. If `HEAD` points at a commit instead of a branch (a *detached HEAD*), new commits belong to no branch.

::: {#cpt-git-merge .concept name="Merge"}

Merging branch `b` into the current branch starts from the *merge base*, the most recent common ancestor of the two tips. If the current tip is the merge base, the current branch just moves forward to `b`'s tip: a *fast-forward*, with no new commit. Otherwise Git combines the changes each side made since the merge base and records a *merge commit* with both tips as parents.

:::

::: {#cpt-merge-conflict .concept name="Merge conflict"}

A *conflict* arises when both sides changed the same lines differently since the merge base. Git stops the merge, marks the file as unmerged, and writes both versions into it between the markers `<<<<<<<`, `=======` and `>>>>>>>`, ours above the middle marker and theirs below.

:::

::: {#cpt-git-rebase .concept name="Rebase"}

Rebasing the current branch onto `b` re-applies its commits that are not on `b`, one by one, on top of `b`'s tip, and moves the branch to the last new commit. The new commits carry the same changes but have new parents, hence new ids.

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

A merge keeps history as it happened; a rebase rewrites it into a straight line that is easier to read.

## Commands

::: {#cmd-git-switch .command name="git switch"}

`git switch [-c] <branch>` makes `<branch>` current: `HEAD` points at it and the working tree is rewritten to its tip.

`-c`
: create the branch at the current commit first

`--detach <commit>`
: point `HEAD` at a commit instead of a branch

:::

`git switch` appeared in Git 2.23; older Git does the same with `git checkout`.

::: {.panel-tabset}

### Git 2.23 and later

```
git switch feat
git switch -c feat
```

### Older Git

```
git checkout feat
git checkout -b feat
```

:::

::: {#cmd-git-merge .command name="git merge"}

`git merge <branch>` merges `<branch>` into the current branch (@cpt-git-merge).

`--abort`
: give up a merge with conflicts and restore the state before it

`--continue`
: finish the merge once the conflicts are resolved and staged

`--no-ff`
: make a merge commit even when a fast-forward is possible

:::

::: {#cmd-git-rebase .command name="git rebase"}

`git rebase <branch>` replays the current branch onto `<branch>` (@cpt-git-rebase).

`-i`
: choose, reorder, squash or reword the commits before replaying them

`--continue`, `--abort`
: go on after resolving a conflict in one replayed commit, or give up

:::

`git branch` lists the branches, `git mergetool` opens a merge tool on the conflicted files, and `git log --graph --oneline --all` draws the shape of the history.

## Walkthrough

::: {#ses-merge-conflict .session name="A merge conflict, start to finish"}

A file `app.conf` with the lines `greeting = "hello"` and `color = "blue"` is committed on `main`. Branch `feat` sets the colour to green while `main` sets it to red, so both sides change the same line (@cpt-merge-conflict).

```
$ git switch -c feat
Switched to a new branch 'feat'
$ sed -i '' 's/blue/green/' app.conf
$ git commit -qam "use green"
$ git switch main
Switched to branch 'main'
$ sed -i '' 's/blue/red/' app.conf
$ git commit -qam "use red"
$ git merge feat
Auto-merging app.conf
CONFLICT (content): Merge conflict in app.conf
Automatic merge failed; fix conflicts and then commit the result.
$ cat app.conf
greeting = "hello"
<<<<<<< HEAD
color = "red"
=======
color = "green"
>>>>>>> feat
$ git status --short
UU app.conf
```

`UU` means unmerged on both sides; the line `greeting`, changed by neither side, merged without asking. We replace the marked region by `color = "teal"`, then stage and commit:

```
$ git add app.conf
$ git commit -q --no-edit
$ git log --graph --oneline --all
*   9443080 Merge branch 'feat'
|\
| * a4045ae use green
* | 3cacaba use red
|/
* 2e8d87c add config
```

A branch `docs` that starts at `main`'s tip merges as a fast-forward, with no new commit:

```
$ git switch -c docs
Switched to a new branch 'docs'
$ git commit -qam "add pointer"
$ git switch main
Switched to branch 'main'
$ git merge docs
Updating 9443080..1d8b702
Fast-forward
 app.conf | 1 +
 1 file changed, 1 insertion(+)
```

:::

## Pitfalls

::: {#pit-rebase-shared-commits .pitfall name="Rebasing commits others already have"}

Teammates who fetched the old commits now hold two versions of the same changes (@sec-cs-version-control-collaboration). Rebase only commits that exist nowhere else; for shared ones, merge.

:::

::: {#pit-detached-head-commits .pitfall name="Committing on a detached HEAD"}

The new commits are on no branch and disappear from view after switching away. Run `git switch -c <name>` first to keep them.

:::

::: {#pit-committed-conflict-markers .pitfall name="Committing the conflict markers"}

`git add` accepts a file that still contains `<<<<<<<`. Search the file for the markers before committing.

:::

::: {#pit-switch-uncommitted .pitfall name="Switching with uncommitted changes"}

Git refuses to switch when the change would be overwritten. Commit it first, or set it aside with `git stash`.

:::

::: {.callout-note collapse="true" title="Optional: interactive rebase"}

`git rebase -i <branch>` opens the list of commits to be replayed, one per line, each with the command `pick`. Changing a command to `reword`, `edit`, `squash` or `drop`, or reordering the lines, rewrites the history accordingly when the list is saved.

:::
