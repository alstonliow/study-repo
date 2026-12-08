---
title: "Undoing Changes and Searching History"
sources: [missing26-5, missing20-6]
requires: [cs/version-control/staging-and-commits]
status: draft
---


<!-- Added 2026-12-08 from MIT Missing Semester (IAP 2026 Lecture 5 "Version control", 2020 Lecture 6: undoing, stash, bisect); in our own wording. Rewritten 2026-12-08 in documentation style (SPEC §5.10): ids renamed: def-git-undo to cmd-git-reset, def-git-stash to cmd-git-stash, def-git-reflog to cmd-git-reflog, def-git-bisect to cmd-git-bisect. The sessions ses-undo-demo and ses-bisect-demo are real output of throwaway repositories (Git 2.55.0, fixed author and dates, run by the owner from git-owner.sh). -->

Mistakes are routine: a typo in the last commit message, a file staged by accident, an experiment that went nowhere, a commit that introduced a bug weeks ago. Since commits are immutable, Git "undoes" by moving references and copying snapshots, and knowing which of the three versions of a file (@cpt-staging-area) each command touches tells us what is safe.

## What each command can destroy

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


::: {#cpt-git-reflog .concept name="Reflog"}

Git records every value that `HEAD` and each branch have had in the *reflog*. A commit "lost" by `reset`, `rebase` or `--amend` is still in the object store for a while (until garbage collection), so it can be brought back by a new branch or a reset to the id found in the reflog.

:::

## Commands

::: {#cmd-git-restore .command name="git restore"}

`git restore <file>` discards unstaged changes: it copies the file from the staging area to the working tree.

`--staged`
: unstage: copy the file from `HEAD` to the staging area, keeping the working file

:::

::: {#cmd-git-reset .command name="git reset"}

`git reset <rev>` moves the current branch to `rev` and resets the staging area to it; the working tree is kept. Commits that are no longer reachable from any branch disappear from the log (@cpt-commit-graph).

`--soft`
: move the branch only

`--hard`
: move the branch and overwrite the staging area and the working tree with `rev`, losing uncommitted work

`git commit --amend`
: replace the last commit by a new one with the current staging area and a new message

:::

::: {#cmd-git-revert .command name="git revert"}

`git revert <rev>` creates a new commit that applies the inverse of commit `rev`'s changes. History only grows, so it is safe on shared branches.

`--no-edit`
: keep the generated message

:::

::: {#cmd-git-stash .command name="git stash"}

`git stash` saves the uncommitted changes (staged and unstaged) as a special commit on a stack and resets the working tree and staging area to `HEAD`; it clears the decks to switch branches or pull without committing half-done work.

`pop`, `list`
: re-apply the most recent stash and drop it; show the stack

:::

::: {#cmd-git-reflog .command name="git reflog"}

`git reflog` lists the values `HEAD` has had, newest first, as `HEAD@{n}` (@cpt-git-reflog). `git reset --hard HEAD@{1}` returns to the previous one.

:::

::: {#cmd-git-bisect .command name="git bisect"}

`git bisect` finds the commit that introduced a bug by binary search: Git checks out a commit halfway between a good and a bad one, we test it and answer, and Git halves the range again. Among $n$ candidate commits this needs about $\lceil \log_2 n \rceil$ tests.

`start`, `bad`, `good <rev>`
: begin; the current commit has the bug; an older commit without it

`run <script>`
: automate the answers with the script's exit status (@cpt-exit-status): 0 is good, 1 to 127 bad

`reset`
: end the search and return to the original branch

:::

With $1000$ commits between a good and a bad version, bisect needs about $10$ tests: $2^{10} = 1024 \geq 1000$. Together with `git blame`, which shows the last commit to touch each line, and `git log -S text`, which lists the commits that added or removed `text` (@cmd-git-log), it answers the question "when, and why, did this change?" that version control exists to answer.

## Walkthrough

::: {#ses-undo-demo .session name="Undoing at each level"}

The repository has two commits. We undo an unstaged change, an accidental `git add`, a misspelled message, a lost commit and a published commit, then set work aside:

```
$ git init
Initialized empty Git repository in /private/tmp/demo/u/.git/
$ echo oops >> a.txt; git status --short
 M a.txt
$ git restore a.txt; git status --short; cat a.txt
v1
v2
$ echo x > b.txt; git add b.txt; git status --short
A  b.txt
$ git restore --staged b.txt; git status --short
?? b.txt
$ git add b.txt; git commit -m "adde b"
[main 61c20db] adde b
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
$ git commit --amend -m "add b"
[main 5957a88] add b
 Date: Thu Jan 1 10:48:00 2026 +0000
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
$ git log --oneline
5957a88 add b
8cce468 second change
eece940 add a
$ git reset --hard HEAD~1
HEAD is now at 8cce468 second change
$ git log --oneline
8cce468 second change
eece940 add a
$ git reflog
8cce468 HEAD@{0}: reset: moving to HEAD~1
5957a88 HEAD@{1}: commit (amend): add b
61c20db HEAD@{2}: commit: adde b
8cce468 HEAD@{3}: commit: second change
eece940 HEAD@{4}: commit (initial): add a
$ git reset --hard HEAD@{1}
HEAD is now at 5957a88 add b
$ git log --oneline
5957a88 add b
8cce468 second change
eece940 add a
$ git revert --no-edit HEAD
[main 0da0de1] Revert "add b"
 Date: Thu Jan 1 10:56:00 2026 +0000
 1 file changed, 1 deletion(-)
 delete mode 100644 b.txt
$ git log --oneline
0da0de1 Revert "add b"
5957a88 add b
8cce468 second change
eece940 add a
$ echo wip >> a.txt; git stash
Saved working directory and index state WIP on main: 0da0de1 Revert "add b"
$ git status --short; git stash list
stash@{0}: WIP on main: 0da0de1 Revert "add b"
$ git stash pop
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   a.txt

no changes added to commit (use "git add" and/or "git commit -a")
Dropped refs/stash@{0} (5819b318dc936a17dce9a47c92fbbf138e04decc)
$ git status --short
 M a.txt
```

`git restore` brought the file back from the staging area; `restore --staged` only unstaged `b.txt`. `--amend` replaced the commit "adde b" by "add b" with a new id. `reset --hard HEAD~1` dropped that commit from the branch, and the reflog still listed it, so `reset --hard HEAD@{1}` returned. `git revert` added a commit that cancels the last one instead of removing it, and `git stash` set the half-done change aside and `pop` brought it back (@fig-undoing-changes-1).

:::

::: {#ses-bisect-demo .session name="Finding the commit that broke a file"}

Eight commits each write `value.txt`; the test script `test.sh` succeeds while the file contains `ok`. From commit 5 on, the file says `broken`. `git bisect run` tests about $\log_2 8 = 3$ commits instead of 8 (@cmd-git-bisect):

```
$ git log --oneline
123dbf0 change 8
ea5cab9 change 7
732d010 change 6
ead7af1 change 5
ebbdf73 change 4
af792c1 change 3
d5177db change 2
42509f6 change 1
$ git bisect start
status: waiting for both 'good' and 'bad' commits
$ git bisect bad
status: waiting for 'good' commit(s), 'bad' commit known
$ git bisect good HEAD~7
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[ebbdf73875dfa2b35e12861ca19b85251dd0f8df] change 4
$ git bisect run ./test.sh
running './test.sh'
Bisecting: 1 revision left to test after this (roughly 1 step)
[732d010ab7f0162d407f6ebc0131a95217015878] change 6
running './test.sh'
Bisecting: 0 revisions left to test after this (roughly 0 steps)
[ead7af18fd3cf333ec439ec5b82df7311fb26cd1] change 5
running './test.sh'
ead7af18fd3cf333ec439ec5b82df7311fb26cd1 is the first 'bad' commit
commit ead7af18fd3cf333ec439ec5b82df7311fb26cd1
Author: Ada Demo <ada@example.com>
Date:   Thu Jan 1 10:02:00 2026 +0000

    change 5

 n.txt     | 2 +-
 value.txt | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
bisect found first 'bad' commit
$ git bisect reset
Previous HEAD position was ead7af1 change 5
Switched to branch 'main'
$ git log -S broken --oneline
ead7af1 change 5
```

Git named the first bad commit, and `git log -S` finds the same commit by the text it introduced.

:::

## Pitfalls

::: {#pit-reset-hard-lost .pitfall name="reset --hard and restore lose uncommitted work"}

Nothing in the repository holds uncommitted changes, so no reflog can bring them back. Commit or stash first when in doubt.

:::

::: {#pit-amend-pushed .pitfall name="Amending or resetting pushed commits"}

Others who fetched the old commits now hold two versions of the history. On a shared branch use `git revert` (@cmd-git-fetch).

:::

::: {#pit-secret-in-history .pitfall name="A secret in history"}

Removing a file from *all* of history, for example a committed password, cannot be done with these commands, since every old commit still contains it; it needs tools that rewrite every commit (`git filter-repo`), a forced push, and changing the leaked secret anyway.

:::

::: {.callout-note collapse="true" title="Optional: finding lost commits"}

`git fsck --lost-found` lists commits that no reference reaches, which helps after the reflog has expired.

:::
